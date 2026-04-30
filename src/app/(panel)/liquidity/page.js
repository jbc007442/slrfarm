'use client';
import { useEffect, useContext, useState, useMemo } from 'react';
import { ContextData } from '@/context/authcontext';
import { dateconvert, filterdate, formatCurrency, getAuth, setAuth, toFloat } from '@/utils/comman';
import toast, { Toaster } from 'react-hot-toast';
import ReactPaginate from 'react-paginate';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import moment from 'moment';
import Modal from 'react-bootstrap/Modal';
import Image from 'next/image';
import NoDataFound from '@/components/includes/NoDataFound';
import { PAGELIMIT } from '@/utils/constants';
import Link from 'next/link';
import CustomTooltip from '@/components/ui/CustomTooltip';
export default function Liquidity() {
  const { setPageLoader, setIsLogout, authData, setAuthData } = useContext(ContextData);
  const LiqType = ['INR-USDT'];
  const [liqData, setLiqData] = useState({
    pair: LiqType[0],
    amount: '',
    liqAmount: 0,
    lpAmount: 0,
  });
  const [LiqLoader, setLiqLoader] = useState(false);
  const [liqInfo, setLiqInfo] = useState();
  const [liqTerms, setLiqTerms] = useState(false);
  const [liquidityHis, setLiquidityHis] = useState([]);
  const [liqHisLoader, setLiqHisLoader] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [type, setType] = useState('');
  const [removeLiqRate, setRemoveLiqRate] = useState(0);
  const [LpToInr, setLpToInr] = useState(0);

  const [removeLiqLoader, setRemoveLiqLoader] = useState(false);
  // Centralized filter state with stable default dates (stored as formatted strings)
  const defaultStartDate = useMemo(() => moment().subtract(1, 'year').format('DD/MM/YYYY'), []);
  const defaultEndDate = useMemo(() => moment().format('DD/MM/YYYY'), []);

  const [startDate, setStartDate] = useState(defaultStartDate);
  const [endDate, setEndDate] = useState(defaultEndDate);

  // Memoize Flatpickr options
  const startOptions = useMemo(() => ({ dateFormat: 'd/m/Y' }), []);
  const endOptions = useMemo(() => ({ dateFormat: 'd/m/Y' }), []);

  //100% usdt and inr liquidity pairs, so no need to set pair type, if in future we have more pairs then we can set pair type and use it in api request
  const [liqDropdown, setLiqDropdown] = useState(false);
  const [liqType, setLiqType] = useState('50_50');

  const liqOptions = [
    { value: '50_50', label: '50% INR + 50% USDT', pair: 'INR-USDT' },
    { value: 'USDT', label: '100% USDT', pair: 'INR-USDT' },
  ];

  const selectedLiq = liqOptions.find((o) => o.value === liqType);

  const handleStartDateChange = useMemo(
    () => (dates) => {
      if (dates[0]) {
        setStartDate(moment(dates[0]).format('DD/MM/YYYY'));
        setPage(0);
      }
    },
    []
  );

  const handleEndDateChange = useMemo(
    () => (dates) => {
      if (dates[0]) {
        setEndDate(moment(dates[0]).format('DD/MM/YYYY'));
        setPage(0);
      }
    },
    []
  );
  const [showMdl, setShowMdl] = useState(false);
  const [removelpMdl, setRemovelpMdll] = useState(false);
  const [lqLoader, setLqLoader] = useState(true);

  const getLiquidityHistory = async () => {
    let authTkn = getAuth();
    let response = await fetch(process.env.API_URL + 'get-liquidity-history', {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authentication: 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        type,
        sdate: filterdate(moment(startDate, 'DD/MM/YYYY').toDate(), 0),
        edate: filterdate(moment(endDate, 'DD/MM/YYYY').toDate(), 1),
        limit: PAGELIMIT,
      }),
    });

    setPageLoader(false);
    if (response.status == 200) {
      response = await response.json();
      setLiqHisLoader(false);
      setLiquidityHis(response.data.liquiHisData);
      setTotalPage(response.data.totalPage);
    } else {
      response = await response.json();
      if (response.message == 'Unauthorized') {
        setIsLogout(true);
      }
    }
  };

  const getLiqData = async () => {
    setLqLoader(true);
    let authTkn = getAuth();
    let response = await fetch(process.env.API_URL + 'get-lpData', {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authentication: 'Bearer ' + authTkn },
      body: JSON.stringify({
        pair: liqData.pair,
      }),
    });
    if (response.status == 200) {
      setLqLoader(false);
      response = await response.json();
      setLiqInfo(response.data);
      setRemoveLiqRate(response?.data?.removeLiqRate || 0);
      setLpToInr(response?.data?.lpToinrRate || 0);
      setLiqData({ ...liqData, amount: '', liqAmount: 0, lpAmount: 0 });
      setPageLoader(false);
    } else {
      response = await response.json();
      if (response.message == 'Unauthorized') {
        setIsLogout(true);
      }
    }
  };
  useEffect(() => {
    getLiqData();
  }, [liqData.pair]);
  useEffect(() => {
    setPageLoader(false);
  }, []);
  //   const calAmount = (amount) => {
  //     let amt = amount > 0 && amount != '' ? toFloat((amount / 2) * liqInfo.addLiqRate) : 0;
  //     let lpAmt = amount > 0 && amount != '' ? toFloat(amount * liqInfo.LpMarketPrice, 2) : 0;
  //     setLiqData({ ...liqData, amount: amount, liqAmount: amt, lpAmount: lpAmt });
  //   };

  const calAmount = (amount) => {
    let lpAmt = amount > 0 ? toFloat(amount * liqInfo.LpMarketPrice, 2) : 0;

    let liqAmt = 0;

    if (liqType === 'USDT') {
      liqAmt = toFloat(amount * liqInfo.addLiqRate);
    } else {
      liqAmt = toFloat((amount / 2) * liqInfo.addLiqRate);
    }

    setLiqData({
      ...liqData,
      amount,
      liqAmount: liqAmt,
      lpAmount: lpAmt,
    });
  };
  const addCoinLiq = async () => {
    if (LiqLoader) {
      setShowMdl(false);
      return false;
    }
    if (!liqData.amount || liqData.amount == '') {
      toast.error('Enter ' + liqInfo.ticker + ' amount');
      setShowMdl(false);
      return false;
    }
    if (((liqData.amount - 10000) / 100) % 1 != 0) {
      toast.error('You can set liquidity like 10,000, 10,100, 10,200 and so on');
      setShowMdl(false);
      return false;
    }
    if (parseFloat(liqInfo?.minLiquidityAmount) > parseFloat(liqData.amount)) {
      toast.error(
        'You must be provide minimum ' + liqInfo?.minLiquidityAmount + ' ' + liqInfo?.ticker
      );
      setShowMdl(false);
      return false;
    }
    if (liqType === '50_50') {
      if (parseFloat(liqData.amount / 2) > parseFloat(liqInfo.coinBalance)) {
        toast.error(liqInfo.ticker + ' balance is insufficient');
        return false;
      }

      if (parseFloat(liqData.liqAmount) > parseFloat(liqInfo.LiqCoinBalance)) {
        toast.error(liqInfo.LiqCoinTicker + ' balance is insufficient');
        return false;
      }
    } else {
      // 🔥 100% USDT
      if (parseFloat(liqData.liqAmount) > parseFloat(liqInfo.LiqCoinBalance)) {
        toast.error(liqInfo.LiqCoinTicker + ' balance is insufficient');
        return false;
      }
    }
    if (parseFloat(liqData.liqAmount) > parseFloat(liqInfo.LiqCoinBalance)) {
      toast.error(liqInfo.LiqCoinTicker + ' balance is insufficient');
      setShowMdl(false);
      return false;
    }
    if (!liqTerms) {
      toast.error('Please accept liquidity principal');
      return false;
    }
    let authTkn = getAuth();
    setLiqLoader(true);
    let response = await fetch(process.env.API_URL + 'provide-liquidity', {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authentication: 'Bearer ' + authTkn },
      body: JSON.stringify({
        pair: liqData.pair,
        amount: parseFloat(liqData.amount),
        type: liqType, //
      }),
    });
    if (response.status == 200) {
      response = await response.json();
      getLiqData();
      if (page > 0) {
        setPage(0);
      } else {
        getLiquidityHistory();
      }
      setAuthData({
        ...authData,
        balance: {
          ...authData.balance,
          INR: response?.inrBal,
          USDT: response?.usdtBal,
          LP: response?.lpBal,
          VLP: response?.vlpBal,
        },
      });

      setLiqData({ ...liqData, amount: '', toAmount: 0 });
      setLiqTerms(false);
      setLiqLoader(false);
      setShowMdl(false);
      toast.success(response.message);
    } else {
      response = await response.json();
      if (response.message == 'Unauthorized') {
        setIsLogout(true);
      } else {
        setLiqLoader(false);

        toast.error(response.message);
      }
    }
  };

  // Liquidity List

  useEffect(() => {
    getLiquidityHistory();
  }, [page, type, startDate, endDate]);

  const handlePageClick = (event) => {
    setPage(event.selected);
  };
  const searchdata = () => {
    setLiqHisLoader(true);
    if (page > 0) {
      setPage(0);
    } else {
      getLiquidityHistory();
    }
  };
  const removelp = async () => {
    if (removeLiqLoader || liqInfo?.LPBalance <= 0) {
      return false;
    }
    if (!removeLpData?.isEnough) {
      toast.error('system wallet balance is insufficient');
      return false;
    }
    if (!removeLpAmt || removeLpAmt == '') {
      toast.error('Enter LP Amount');
      return false;
    }
    if (liqInfo?.LPBalance < parseFloat(removeLpAmt)) {
      toast.error('Your LP balance is insufficient');
      return false;
    }
    if (parseFloat(removeLpAmt) < 0.1) {
      toast.error('You can redeem minimum 0.1 LP');
      return false;
    }
    let authTkn = getAuth();
    setRemoveLiqLoader(true);
    let response = await fetch(process.env.API_URL + 'remove-liquidity', {
      method: 'POST',
      headers: { 'content-type': 'application/json', Authentication: 'Bearer ' + authTkn },
      body: JSON.stringify({
        amt: removeLpAmt,
        isBalType: removeLpData.isBalType,
      }),
    });
    if (response.status == 200) {
      response = await response.json();
      getLiqData();
      if (page > 0) {
        setPage(0);
      } else {
        getLiquidityHistory();
      }
      setAuthData({
        ...authData,
        balance: {
          ...authData.balance,
          INR: response?.inrBal,
          USDT: response?.usdtBal,
          LP: response?.lpBal,
          VLP: response?.vlpBal,
        },
      });
      setRemoveLiqLoader(false);
      openRemoveLpCfmModal(0);
      toast.success(response.message);
    } else {
      response = await response.json();
      if (response.message == 'Unauthorized') {
        setIsLogout(true);
      } else {
        setRemoveLiqLoader(false);
        toast.error(response.message);
      }
    }
  };
  const openCfmModal = (t) => {
    if (t == 1) {
      if (LiqLoader) {
        return false;
      }
      if (!liqData.amount || liqData.amount == '') {
        toast.error('Enter ' + liqInfo.ticker + ' amount');
        return false;
      }
      if (((liqData.amount - 10000) / 100) % 1 != 0) {
        toast.error('You can set liquidity like 10,000, 10,100, 10,200 and so on');
        return false;
      }
      if (parseFloat(liqInfo?.minLiquidityAmount) > parseFloat(liqData.amount)) {
        toast.error(
          'You must be provide minimum ' + liqInfo?.minLiquidityAmount + ' ' + liqInfo?.ticker
        );
        return false;
      }
      if (parseFloat(liqData.amount / 2) > parseFloat(liqInfo.coinBalance)) {
        toast.error(liqInfo.ticker + ' balance is insufficient');
        return false;
      }
      if (parseFloat(liqData.liqAmount) > parseFloat(liqInfo.LiqCoinBalance)) {
        toast.error(liqInfo.LiqCoinTicker + ' balance is insufficient');
        return false;
      }
      setShowMdl(true);
    } else {
      if (t == 0 && LiqLoader) {
        return false;
      }
      setShowMdl(false);
      setLiqLoader(false);
    }
  };
  const [removeLpAmt, setRemoveLpAmt] = useState('');
  const openRemoveLpCfmModal = (t) => {
    if (parseFloat(liqInfo?.sysInrWallet) <= 0 && parseFloat(liqInfo?.sysUsdtWallet) <= 0) {
      toast.error('system wallet balance is insufficient');
      return false;
    }
    setRemoveLpData({ INR: 0, USDT: 0, isEnough: false, isBalType: 0 });
    if (t == 1) {
      if (removeLiqLoader) {
        return false;
      }
      setRemovelpMdll(true);
    } else {
      if (t == 0 && LiqLoader) {
        return false;
      }
      setRemovelpMdll(false);
      setRemoveLiqLoader(false);
    }
    setRemoveLpAmt('');
  };
  const [removeLpData, setRemoveLpData] = useState({
    INR: 0,
    USDT: 0,
    isEnough: false,
    isBalType: 0,
  });

  const countRemoveLpAmt = (amt) => {
    if (amt > 0) {
      let totalInr = toFloat(amt * LpToInr);

      let getInr = 0;
      let getUsdt = 0;

      // 🔥 FIX: handle based on liquidity type
      if (liqType === 'USDT') {
        // ✅ 100% USDT LP
        getInr = 0;
        getUsdt = toFloat(totalInr * removeLiqRate);
      } else {
        // ✅ 50/50 LP
        getInr = toFloat(totalInr / 2);
        getUsdt = toFloat(getInr * removeLiqRate);
      }

      let isEnough = true;
      let isBalType = 0;

      // 🔥 INR not enough → try full USDT
      if (parseFloat(liqInfo?.sysInrWallet) < getInr) {
        if (parseFloat(liqInfo?.sysUsdtWallet) >= toFloat(totalInr * removeLiqRate)) {
          getUsdt = toFloat(totalInr * removeLiqRate);
          getInr = 0;
          isBalType = 1;
        } else {
          getUsdt = 0;
          getInr = 0;
          isEnough = false;
        }
      }

      // 🔥 USDT not enough → fallback INR
      if (parseFloat(liqInfo?.sysUsdtWallet) < getUsdt) {
        if (parseFloat(liqInfo?.sysInrWallet) >= toFloat(totalInr)) {
          getInr = toFloat(totalInr);
          getUsdt = 0;
          isBalType = 2;
        } else {
          getUsdt = 0;
          getInr = 0;
          isEnough = false;
        }
      }

      setRemoveLpData({
        INR: getInr,
        USDT: getUsdt,
        isEnough,
        isBalType,
      });

      if (!isEnough) {
        toast.error('system wallet balance is insufficient');
        return false;
      }
    } else {
      setRemoveLpData({
        INR: 0,
        USDT: 0,
        isEnough: false,
        isBalType: 0,
      });
    }

    // 🔥 keep LP input 2 decimal max
    let dAmt = amt.split('.');
    let nAmt = dAmt[1] && dAmt[1].length > 2 ? dAmt[0] + '.' + dAmt[1].substr(0, 2) : amt;

    setRemoveLpAmt(nAmt);
  };

  return (
    <>
      <div className="inner-section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <p className="page-title">Liquiditys</p>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-12">
              <div className="row">
                <div className="col-xl-8 col-md-12">
                  <div className="row">
                    <div className="col-xl-6 col-sm-6 col-6 mb-4">
                      <div className="card">
                        {lqLoader ? (
                          <div className="preDataLoader h-100">
                            <i className="fa fa-spin spinner-border"></i>
                          </div>
                        ) : (
                          <div className="row">
                            <div className="col-md-2">
                              <div className="card-icon-box box-light-info">
                                <Image
                                  src={'/assets/images/USDT.png'}
                                  alt={'USDT'}
                                  width={32}
                                  height={32}
                                  unoptimized
                                />
                              </div>
                            </div>
                            <div className="col-md-10">
                              <p className="text-14 text-gray mb-0">PRICE</p>
                              <p className="text-20 text-white font-w400 mb-0">
                                {liqInfo?.removeLiqINRprice} INR
                              </p>
                              <div className="progress bg-light-info mb-2">
                                <div
                                  className="progress-bar progress-animated bg-info"
                                  style={{ width: '50%' }}
                                ></div>
                              </div>
                              <p className="text-12 text-gray mb-0">USDT/INR</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="col-xl-6 col-sm-6 col-6 mb-4">
                      <div className="card">
                        {lqLoader ? (
                          <div className="preDataLoader h-100">
                            <i className="fa fa-spin spinner-border"></i>
                          </div>
                        ) : (
                          <div className="row">
                            <div className="col-md-2">
                              <div className="card-icon-box box-primary text-20 font-w400 text-white">
                                LP
                              </div>
                            </div>
                            <div className="col-md-10">
                              <p className="text-14 text-gray mb-0">PRICE</p>
                              <p className="text-20 text-white font-w400 mb-0">
                                {liqInfo?.lpToinrRate} INR
                              </p>
                              <div className="progress bg-light-primary mb-2">
                                <div
                                  className="progress-bar progress-animated bg-primary"
                                  style={{ width: '70%' }}
                                ></div>
                              </div>
                              <p className="text-12 text-gray mb-0">LP/{liqInfo?.ticker}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row mb-4">
                    <div className="col-md-12">
                      <div className="card">
                        <div className="row">
                          <div className="col-md-12">
                            <p className="mb-2 text-white text-20 font-w600">Pool Status</p>
                          </div>
                          <div className="col-xl-6 col-sm-6 mb-2">
                            <div className="card">
                              {lqLoader ? (
                                <div className="preDataLoader h-100 mt-5 mb-5">
                                  <i className="fa fa-spin spinner-border"></i>
                                </div>
                              ) : (
                                <div className="row">
                                  <div className="col-md-12 d-flex align-items-center">
                                    <div className="card-icon-box box-primary">
                                      <Image
                                        src={
                                          '/assets/images/' +
                                          (liqInfo?.ticker == 'INR'
                                            ? 'rupees-icon.png'
                                            : 'doller-icon.png')
                                        }
                                        alt="icon"
                                        width={24}
                                        height={24}
                                        unoptimized
                                      />
                                    </div>
                                    <div>
                                      <p className="card-balance-label mb-0">
                                        {liqInfo?.ticker} Balance
                                      </p>
                                      <p className="card-balance mb-0">
                                        {formatCurrency(liqInfo?.coinBalance)}{' '}
                                        <span>
                                          <sub className="font-12">{liqInfo?.ticker}</sub>
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="col-xl-6 col-sm-6 mb-2">
                            <div className="widget-stat card liqblcard">
                              {lqLoader ? (
                                <div className="preDataLoader h-100 mt-5 mb-5">
                                  <i className="fa fa-spin spinner-border"></i>
                                </div>
                              ) : (
                                <div className="row">
                                  <div className="col-md-12 d-flex align-items-center">
                                    <div className="card-icon-box box-success">
                                      <Image
                                        src={
                                          '/assets/images/' +
                                          (liqInfo?.LiqCoinTicker == 'INR'
                                            ? 'rupees-icon.png'
                                            : 'doller-icon.png')
                                        }
                                        alt="icon"
                                        width={24}
                                        height={24}
                                        unoptimized
                                      />
                                    </div>
                                    <div>
                                      <p className="card-balance-label mb-0">
                                        {liqInfo?.LiqCoinTicker} Balance
                                      </p>
                                      <p className="card-balance mb-0">
                                        {formatCurrency(liqInfo?.LiqCoinBalance)}{' '}
                                        <span>
                                          <sub className="font-12">{liqInfo?.LiqCoinTicker}</sub>
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-md-12">
                      <div className="card ">
                        <div className="row">
                          <div className="col-md-12">
                            <p className="mb-2 text-white text-20 font-w600">Open LP</p>
                          </div>
                          {lqLoader ? (
                            <div className="preDataLoader mb-3 mt-3 h-100">
                              <i className="fa fa-spin spinner-border"></i>
                            </div>
                          ) : (
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-6 col-sm-6 mb-2">
                                  <div className="card subcard-bg">
                                    <div className="row">
                                      <div className="col-md-12 d-flex align-items-center">
                                        <div className="card-icon-box box-purple">
                                          <Image
                                            src={'/assets/images/trade-icon.png'}
                                            alt="icon"
                                            width={20}
                                            height={20}
                                            unoptimized
                                          />
                                        </div>
                                        <div>
                                          <p className="text-14 text-gray mb-0">Total LPs</p>
                                        </div>
                                      </div>
                                      <div className="col-md-12 mt-2">
                                        <p className="text-lpbalance mb-0">
                                          {liqInfo?.LPBalance} LP
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-md-6 col-sm-6 mb-2">
                                  <div className="card subcard-bg">
                                    <div className="row">
                                      <div className="col-md-12 d-flex align-items-center">
                                        <div className="card-icon-box box-primary box-primary-40px">
                                          <Image
                                            src={'/assets/images/rupees-icon.png'}
                                            alt="icon"
                                            width={20}
                                            height={20}
                                            unoptimized
                                          />
                                        </div>
                                        <div>
                                          <p className="text-14 text-gray mb-0">Value (INR)</p>
                                        </div>
                                      </div>
                                      <div className="col-md-12 mt-2">
                                        <p className="text-lpbalance mb-0">
                                          {liqInfo?.LPBalance > 0
                                            ? toFloat(liqInfo?.LPBalance * LpToInr)
                                            : 0}{' '}
                                          INR
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-md-6 col-sm-6 mt-3">
                                  <div>
                                    <button
                                      className="btn-outline-secondary w-100"
                                      disabled={liqInfo?.LPBalance == 0}
                                      onClick={() => {
                                        liqInfo?.LPBalance > 0 ? openRemoveLpCfmModal(1) : '';
                                      }}
                                    >
                                      <i
                                        className={
                                          removeLiqLoader
                                            ? 'fa fa-spin spinner-border mx-2'
                                            : 'fa fa-times mx-2'
                                        }
                                      ></i>
                                      Remove
                                    </button>
                                  </div>
                                </div>
                                <div className="col-md-6 col-sm-6 mt-3">
                                  <div>
                                    <Link href="/farming">
                                      <button
                                        className="btn-dark-orange w-100"
                                        disabled={removeLiqLoader}
                                      >
                                        <Image
                                          className="mx-2"
                                          src={'/assets/images/trade-icon.png'}
                                          alt="icon"
                                          width={18}
                                          height={18}
                                          unoptimized
                                        />
                                        Farming
                                      </button>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-md-12">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="row">
                        <div className="col-md-6 col-sm-6 col-6 mb-4">
                          <div className="card pb-2 px-2">
                            {lqLoader ? (
                              <div className="preDataLoader h-100 mt-5 mb-5">
                                <i className="fa fa-spin spinner-border"></i>
                              </div>
                            ) : (
                              <div>
                                <div className="liquidity-lp-box m-auto mb-2">
                                  <Image
                                    alt="wallet"
                                    src="/assets/images/liq-wallet.png"
                                    width={20}
                                    height={20}
                                  />
                                </div>
                                <div className="text-12 text-gray text-center mb-1">LP</div>
                                <div className="text-liq-success text-20 mb-0 text-center">
                                  {liqInfo?.lpApr || 0}%
                                </div>
                                <div>
                                  <p className="mb-0 text-12 text-liq-success">
                                    APR{' '}
                                    <CustomTooltip
                                      text="Annual Percentage Rate(APR) refer to the early interest that is calculated on previous fee & distribution basis"
                                      placement="top"
                                    >
                                      <i className="fa fa-info-circle"></i>
                                    </CustomTooltip>
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="col-md-6 col-sm-6 col-6 mb-4">
                          <div className="card  pb-2 px-2">
                            {lqLoader ? (
                              <div className="preDataLoader h-100 mt-5 mb-5">
                                <i className="fa fa-spin spinner-border"></i>
                              </div>
                            ) : (
                              <div className="align-item-center">
                                <div className="liquidity-vlp-box m-auto mb-2">
                                  <Image
                                    alt="wallet"
                                    src="/assets/images/liq-wallet.png"
                                    width={20}
                                    height={20}
                                  />
                                </div>
                                <div className="text-12 text-gray text-center mb-1">VLP</div>
                                <div className="text-liq-success text-20 mb-0 text-center">
                                  {liqInfo?.vlpApr || 0}%
                                </div>
                                <div>
                                  <p className="mb-0 text-12 text-liq-success">
                                    APR{' '}
                                    <CustomTooltip
                                      text="Annual Percentage Rate(APR) refer to the early interest that is calculated on previous fee & distribution basis"
                                      placement="top"
                                    >
                                      <i className="fa fa-info-circle"></i>
                                    </CustomTooltip>
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="card h-auto">
                        <div className="row">
                          <div className="col-md-5 col-5">
                            <p className="mb-2 text-white text-20 font-w600">Liquidity</p>
                          </div>
                          {/* <div className="col-md-7 col-7 text-end">
                            <button className="btn p-0">
                              <div className="header-info">
                                <div className="align-items-center d-flex">
                                  <div className="liq-inrtype">
                                    <Image
                                      width={15}
                                      height={15}
                                      src={
                                        '/assets/images/' +
                                        (liqData?.pair.split('-')[0] == 'INR'
                                          ? 'rupees-icon'
                                          : 'USDT-sm') +
                                        '.png'
                                      }
                                      alt="Icons"
                                    />
                                  </div>
                                  <div className="quisel">
                                    <Image
                                      width={32}
                                      height={32}
                                      src={
                                        '/assets/images/' +
                                        (liqData?.pair.split('-')[1] == 'INR'
                                          ? 'rupees-icon'
                                          : 'USDT-sm') +
                                        '.png'
                                      }
                                      alt="Icons"
                                    />
                                  </div>
                                  <p className="text-14 text-white mb-0 pl-3">{liqData?.pair}</p>
                                </div>
                              </div>
                            </button>
                          </div> */}

                          <div className="col-md-7 col-7 text-end position-relative">
                            <button
                              className="btn p-0 w-100"
                              onClick={() => setLiqDropdown(!liqDropdown)}
                            >
                              <div className="header-info d-flex align-items-center justify-content-end">
                                {/* ICONS */}
                                <div className="d-flex align-items-center">
                                  {selectedLiq?.pair.split('-').map((token, index) => (
                                    <Image
                                      key={index}
                                      width={28}
                                      height={28}
                                      src={`/assets/images/${token === 'INR' ? 'rupees-icon' : 'USDT-sm'}.png`}
                                      alt="icon"
                                      style={{ marginLeft: index !== 0 ? '-8px' : '0px' }}
                                    />
                                  ))}
                                </div>

                                {/* TEXT */}
                                <p className="text-14 text-white mb-0 pl-2">{selectedLiq?.label}</p>

                                {/* ARROW */}
                                <i
                                  className={`fa ms-2 ${liqDropdown ? 'fa-chevron-up' : 'fa-chevron-down'}`}
                                ></i>
                              </div>
                            </button>

                            {/* DROPDOWN */}
                            {liqDropdown && (
                              <div className="dropdown-menu show w-100 mt-2 p-2">
                                {liqOptions.map((opt) => (
                                  <div
                                    key={opt.value}
                                    className="dropdown-item d-flex align-items-center"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => {
                                      setLiqType(opt.value);

                                      // 🔥 IMPORTANT (this is key)
                                      setLiqData({
                                        ...liqData,
                                        pair: opt.pair,
                                        amount: '',
                                        liqAmount: 0,
                                        lpAmount: 0,
                                      });

                                      setLiqDropdown(false);
                                    }}
                                  >
                                    <span className="px-2">{opt.label}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="col-md-12 mt-2 mb-2">
                            {liqInfo?.isOffer ? (
                              <p className="mb-0 fs-12">
                                <span className="badge badge-success offeranimation">
                                  <span className="">Enjoy {liqInfo?.offerPerc}% VLP Offer</span>
                                </span>
                              </p>
                            ) : (
                              ''
                            )}
                          </div>
                        </div>
                        <div className="card subcard-bg pb-2">
                          <div className="row">
                            <div className="col-md-12">
                              <p className="mb-0 text-primary text-12">
                                LP Balance : {liqInfo?.LPBalance} LP
                              </p>
                            </div>
                          </div>
                          <div className="row mt-2">
                            <div className="col-md-12">
                              <div className="liq-text">
                                {/* <span>Value of INR-USDT</span> */}

                                <span>
                                  {liqType === 'USDT' ? 'Value in USDT' : 'Value of INR-USDT'}
                                </span>
                              </div>
                              <input
                                type="text"
                                onChange={(e) =>
                                  calAmount(
                                    e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')
                                  )
                                }
                                className="liq-input"
                                value={liqData.amount}
                                placeholder="Enter Amount"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="liq-info-box mt-3">
                          <div className="d-flex align-content-center justify-content-between">
                            <p className="mb-0 text-12 text-gray align-items-center justify-content-center d-flex">
                              <Image
                                alt="icon"
                                src="/assets/images/info-icon.png"
                                width={16}
                                height={18}
                              />{' '}
                              <span className="pl-3">Minimum Liquidity Value</span>
                            </p>
                            <p className="mb-0 text-14 text-white">
                              {liqInfo?.minLiquidityAmount} {liqInfo?.ticker}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3">
                          <button className="btn-dark-orange w-100" onClick={() => openCfmModal(1)}>
                            Confirm
                          </button>
                        </div>
                      </div>
                      <div className="liq-info-box mt-3">
                        <div className="row">
                          <div className="col-auto pr-0">
                            <div className="liq-info-subbox">
                              <Image
                                alt="icon"
                                src="/assets/images/info-icon.png"
                                width={16}
                                height={18}
                              />
                            </div>
                          </div>
                          <div className="col pl-0">
                            <p className="mb-2 text-14 text-white">How Liquidity Works</p>
                            <p className="mb-0 text-12 text-gray">
                              Add equal values of INR and USDT to the pool. You'll receive LP tokens
                              representing your share and earn trading fees.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row mt-4">
                <div className="col-md-12">
                  <div className="card">
                    <div className="row">
                      <div className="col-xl-4 col-lg-5 mb-3 align-items-center d-flex">
                        <h5 className="text-white text-20 font-w600">Liquidity History</h5>
                      </div>
                      <div className="col-xl-8 col-lg-7 mb-3">
                        <div className="d-flex align-items-center filter-box gap-3 flex-wrap">
                          <div className="form-group mb-0" style={{ maxWidth: '150px' }}>
                            <select
                              value={type}
                              onChange={(e) => {
                                setType(e.target.value);
                                setPage(0);
                              }}
                              className="form-control"
                              style={{ height: '42px' }}
                            >
                              <option value="">All</option>
                              <option value="1">Add</option>
                              <option value="2">Remove</option>
                            </select>
                          </div>
                          <div className="date-range-picker mb-0">
                            <div className="date-input-wrapper">
                              <Flatpickr
                                className="date-input"
                                value={startDate}
                                options={startOptions}
                                onChange={handleStartDateChange}
                                placeholder="DD/MM/YYYY"
                              />
                              <span className="calendar-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                  <line x1="16" y1="2" x2="16" y2="6"></line>
                                  <line x1="8" y1="2" x2="8" y2="6"></line>
                                  <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                              </span>
                            </div>
                            <span className="date-separator">to</span>
                            <div className="date-input-wrapper">
                              <Flatpickr
                                className="date-input"
                                value={endDate}
                                options={endOptions}
                                onChange={handleEndDateChange}
                                placeholder="DD/MM/YYYY"
                              />
                              <span className="calendar-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                  <line x1="16" y1="2" x2="16" y2="6"></line>
                                  <line x1="8" y1="2" x2="8" y2="6"></line>
                                  <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row mt-2">
                      <div className="col-md-12">
                        <div className="table-box table-responsive">
                          <table className="table">
                            <thead>
                              <tr>
                                <th className="w-maxcontent">Date</th>
                                <th>
                                  <div className="w-maxcontent m-auto">Mode</div>
                                </th>
                                <th>
                                  <div className="w-maxcontent m-auto">Pair</div>
                                </th>
                                <th>
                                  <div className="w-maxcontent m-auto">Volume(LPs)</div>
                                </th>
                                <th>
                                  <div className="w-maxcontent m-auto">Amount(INR)</div>
                                </th>
                                <th>
                                  <div className="w-maxcontent m-auto">Amount(USDT)</div>
                                </th>
                                <th>
                                  <div className="w-maxcontent ml-auto">Total (INR)</div>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {liquidityHis.map((s, k) => {
                                return (
                                  <tr key={k}>
                                    <td>
                                      <div className="w-maxcontent">{dateconvert(s.date)}</div>
                                    </td>
                                    <td>
                                      <div className="w-maxcontent m-auto">
                                        <span
                                          className={
                                            'badge badge-' + (s.mode == 2 ? 'danger' : 'success')
                                          }
                                        >
                                          {s.mode == 2 ? 'Remove' : 'Add'}
                                        </span>
                                      </div>
                                    </td>
                                    <td>
                                      <div className="w-maxcontent m-auto">{s.pair}</div>
                                    </td>
                                    <td>
                                      <div className="w-maxcontent m-auto">{s.lpToken} LP</div>
                                    </td>
                                    <td>
                                      <div className="w-maxcontent m-auto d-flex">
                                        {s.pair != 'USDT-USDT' ? (
                                          <>
                                            <p className="table-rupees-icon mb-0">₹</p>{' '}
                                            <span>
                                              {s.pair == 'INR-INR'
                                                ? s.totalAmount
                                                : s.ticker == 'INR'
                                                  ? s.amount1
                                                  : s.amount2}{' '}
                                              INR
                                            </span>
                                          </>
                                        ) : (
                                          '-'
                                        )}
                                      </div>
                                    </td>
                                    <td>
                                      <div className="d-flex w-maxcontent m-auto">
                                        {s.pair != 'INR-INR' ? (
                                          <>
                                            <Image
                                              className="table-usdt-icon"
                                              src={'/assets/images/USDT-sm.png'}
                                              alt={'usdt-icon'}
                                              width={20}
                                              height={20}
                                              unoptimized
                                            />
                                            {s.pair == 'USDT-USDT'
                                              ? toFloat(s.amount1 + s.amount2)
                                              : s.ticker == 'USDT'
                                                ? s.amount1
                                                : s.amount2}{' '}
                                            USDT{' '}
                                            <small className="font-12">(₹{s.inrPrice} Each)</small>
                                          </>
                                        ) : (
                                          '-'
                                        )}
                                      </div>
                                    </td>
                                    <td>
                                      <div className="d-flex w-maxcontent ml-auto">
                                        <p className="table-rupees-icon mb-0">₹</p>
                                        {toFloat(s.lpToken * 10000)} INR
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                              {liquidityHis.length <= 0 ? (
                                <tr>
                                  <td colSpan={7} className="col-md-12 text-center">
                                    <NoDataFound
                                      text="Liquidity History Not Found"
                                      subText="You don't have any liquidity transactions yet. Start adding liquidity to see your history here."
                                    />
                                  </td>
                                </tr>
                              ) : (
                                ''
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      {liquidityHis.length > 0 && totalPage > 1 ? (
                        <div className="col-xl-12 page-pagination">
                          <ReactPaginate
                            breakLabel="..."
                            nextLabel=">"
                            onPageChange={handlePageClick}
                            pageRangeDisplayed={PAGELIMIT}
                            pageCount={totalPage}
                            previousLabel="<"
                            renderOnZeroPageCount={null}
                            containerClassName="pagination"
                            activeClassName="active"
                          />
                        </div>
                      ) : (
                        ''
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal show={showMdl} centered onHide={() => openCfmModal(0)} className="liq-mdl">
        <Modal.Header closeButton>
          <p className="liq-text mb-0">Liquidity Confirmation Details</p>
        </Modal.Header>
        <Modal.Body>
          <div className="col-md-12 mb-1">
            <div className="row mt-3">
              {liqData?.liqAmount ? (
                <div className="col-auto liq-border mb-2">
                  <div className="col-md-12 d-flex align-items-center">
                    <div className="card-icon-box box-primary box-primary-40px">
                      <Image
                        src={
                          '/assets/images/' +
                          (liqInfo?.ticker == 'INR' ? 'rupees-icon' : 'doller-icon') +
                          '.png'
                        }
                        alt="icon"
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <div>
                      <p className="text-12 text-gray mb-0">Pay {liqInfo?.ticker}</p>
                      <p className="text-20 text-white font-w400 mb-0">
                        {liqType === 'USDT' ? 0 : toFloat(liqData?.amount / 2, 0)}
                        <span className="text-12 text-gray">{liqInfo?.ticker}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                ''
              )}
              {liqData?.liqAmount ? (
                <div className="col-auto liq-border  mb-2">
                  <div className="col-md-12 d-flex align-items-center">
                    <div className="card-icon-box box-success box-success-40px">
                      <Image
                        src={
                          '/assets/images/' +
                          (liqInfo?.LiqCoinTicker == 'INR' ? 'rupees-icon' : 'doller-icon') +
                          '.png'
                        }
                        alt="icon"
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <div>
                      <p className="text-12 text-gray mb-0">Pay Liquidity Coin</p>
                      <p className="text-20 text-white font-w400 mb-0">
                        {liqData?.liqAmount}{' '}
                        <span className="text-12 text-gray"> {liqInfo?.LiqCoinTicker}</span>
                      </p>
                      {liqInfo?.LiqCoinTicker == 'USDT' ? (
                        <p className="text-12 text-white font-w400 mb-0">
                          <small>
                            Value : ₹{toFloat(liqData?.liqAmount / liqInfo?.addLiqRate)}
                          </small>
                        </p>
                      ) : (
                        ''
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                ''
              )}
              {liqData?.amount ? (
                <div className="col-auto mb-2">
                  <div className="col-md-12 d-flex align-items-center">
                    <div className="card-icon-box box-primary box-primary-40px">
                      <Image
                        src={'/assets/images/rupees-icon.png'}
                        alt="icon"
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <div>
                      <p className="text-12 text-gray mb-0">Total Value</p>
                      <p className="text-20 text-white font-w400 mb-0">
                        {liqData?.amount} <span className="text-12 text-gray">INR</span>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                ''
              )}
            </div>
            {liqData?.lpAmount ? (
              <>
                <div className="row mt-4">
                  <div className="col-md-12">
                    <div className="card subcard-bg">
                      {liqInfo?.isOffer && (
                        <div className="col-md-12 text-center mb-3">
                          <p className="mb-1 text-16 text-gray font-w400">
                            You will Get {liqInfo?.offerPerc}% VLP Offer
                          </p>
                          <p className="liq-text mb-0">
                            {parseFloat((liqData?.lpAmount * liqInfo?.offerPerc) / 100, 4)} VLP
                          </p>
                        </div>
                      )}
                      <div className="col-md-12 text-center">
                        <p className="mb-1 text-16 text-gray font-w400">You will Get</p>
                        <p className="liq-text mb-0">
                          <b>
                            {liqData?.lpAmount} LP{' '}
                            {liqInfo?.isOffer && liqInfo?.offerPerc > 0
                              ? '| ' +
                                toFloat(liqData?.lpAmount * (liqInfo?.offerPerc / 100)) +
                                ' VLP'
                              : ''}
                          </b>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              ''
            )}
            <div className="row">
              <div className="col-md-12">
                <div className="form-group">
                  <div className="custom-checkbox mt-3 checkbox-info">
                    <input
                      type="checkbox"
                      checked={liqTerms ? true : false}
                      onChange={(e) => setLiqTerms(e.target.checked)}
                      className="form-check-input"
                      id="customCheckBox3"
                      required
                    />
                    <label className="form-check-label cursor-pointer" htmlFor="customCheckBox3">
                      I understand impermanent loss and no guaranteed APR.
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-12 mt-3">
            <button
              className="btn-dark-orange w-100"
              disabled={LiqLoader}
              onClick={() => addCoinLiq()}
            >
              <i className={LiqLoader ? 'p-1 fa fa-spin spinner-border' : ''}></i> ADD LIQUIDITY
            </button>
          </div>
        </Modal.Body>
      </Modal>
      <Modal show={removelpMdl} centered onHide={() => openRemoveLpCfmModal(0)} className="liqmdl">
        <Modal.Header closeButton>
          <p className="liq-text mb-0">Remove Liquidity LPs</p>
        </Modal.Header>
        <Modal.Body>
          <div className="col-md-12 mb-1">
            <div className="row mt-3">
              {removeLpData?.INR > 0 ? (
                <div className="col-auto liq-border mb-2">
                  <div className="col-md-12 d-flex align-items-center">
                    <div className="card-icon-box box-primary box-primary-40px">
                      <Image
                        src={'/assets/images/rupees-icon.png'}
                        alt="icon"
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <div>
                      <p className="text-12 text-gray mb-0">Recieve INR</p>
                      <p className="text-20 text-white font-w400 mb-0">
                        {toFloat(removeLpData?.INR)} <span className="text-12 text-gray">INR</span>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                ''
              )}
              {removeLpData?.USDT > 0 ? (
                <div className="col-auto liq-border  mb-2">
                  <div className="col-md-12 d-flex align-items-center">
                    <div className="card-icon-box box-success box-success-40px">
                      <Image
                        src={'/assets/images/doller-icon.png'}
                        alt="icon"
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <div>
                      <p className="text-12 text-gray mb-0">Recieve USDT</p>
                      <p className="text-20 text-white font-w400 mb-0">
                        {removeLpData?.USDT} <span className="text-12 text-gray">USDT</span>
                      </p>
                      <p className="text-12 text-white font-w400 mb-0">
                        <small>Value : ₹{toFloat(removeLpData?.USDT / removeLiqRate)}</small>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                ''
              )}
              {removeLpData?.USDT > 0 || removeLpData?.INR > 0 ? (
                <div className="col-auto mb-2">
                  <div className="col-md-12 d-flex align-items-center">
                    <div className="card-icon-box box-primary box-primary-40px">
                      <Image
                        src={'/assets/images/rupees-icon.png'}
                        alt="icon"
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </div>
                    <div>
                      <p className="text-12 text-gray mb-0">Net ₹Value</p>
                      <p className="text-20 text-white font-w400 mb-0">
                        ₹{removeLpAmt > 0 ? toFloat(removeLpAmt * LpToInr) : 0}{' '}
                        <span className="text-12 text-gray">INR</span>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                ''
              )}
            </div>
            <div className="col-md-12">
              <div className="form-group">
                <label className="mb-1">Available Lp : {liqInfo?.LPBalance} LP</label>
                <input
                  onChange={(e) =>
                    countRemoveLpAmt(
                      e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')
                    )
                  }
                  type="text"
                  placeholder="0"
                  value={removeLpAmt}
                  className="form-control"
                />
              </div>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-md-6 col-sm-6 col-6 mb-2">
              <button
                className="btn-outline-secondary w-100"
                disabled={removeLiqLoader}
                onClick={() => openRemoveLpCfmModal(0)}
              >
                Cancel
              </button>
            </div>
            <div className="col-md-6 col-sm-6 col-6 mb-2">
              <button
                className="btn-dark-orange w-100"
                disabled={removeLiqLoader}
                onClick={() => removelp()}
              >
                <i className={removeLiqLoader ? 'p-1 fa fa-spin spinner-border' : ''}></i> Remove
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

























