'use client'
import React, { useEffect, useContext, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import toast, { Toaster } from 'react-hot-toast'
import ReactPaginate from 'react-paginate'
import Flatpickr from 'react-flatpickr'
import 'flatpickr/dist/flatpickr.css'
import moment from 'moment'
import Modal from 'react-bootstrap/Modal'
import { ContextData } from '@/context/authcontext'
import { getAuth, toFloat, dateconvert, dateconverttime, filterdate, formatCurrency, getCookieData, setCookieData } from '@/utils/comman'
import NoDataFound from '@/components/includes/NoDataFound'

export default function Swap() {
  const { setPageLoader, setIsLogout, authData, setAuthData } = useContext(ContextData)
  const swapTypes = ['INR-USDT', 'USDT-INR']
  const [swapData, setSwapData] = useState({ pair: swapTypes[0], fromAmount: '', toAmount: '', buyFee: 0, sellFee: 0, totalGet: 0, totalPay: 0 })
  const [swapLoader, setSwapLoader] = useState(false)
  const [swapInfo, setSwapInfo] = useState(null)
  const [pairLoader, setPairLoader] = useState(false)
  const [swapDataLoader, setSwapDataLoader] = useState(true)
  const [swapMarketLoader, setSwapMarketLoader] = useState(true)
  const [swapListLoader, setSwapListLoader] = useState(true)
  const [showMdl, setShowMdl] = useState(false)
  const [orderDetails, setOrderDetails] = useState({})
  const [stmodel, setStmodel] = useState(false)
  const [showPromoMdl, setShowPromoMdl] = useState(false)
  const [followStatus, setFollowStatus] = useState({ _t: 0, _tg: 0, _i: 0, _y: 0 })
  const [rloader, setRloader] = useState(false)
  const feeAmt = 0.005
  const gstAmt = 0.0009

  const calAmount = (type, rawAmount, iType = 'T') => {
    // "T" = typing , "M" = max
    let amount = Number(rawAmount) || 0
    let pairArr = (swapData.pair || '').split('-')
    if (!swapInfo) return
    if (type == 1) {
      let sellFee = 0
      if (pairArr[0] == 'INR' && amount > 0) {
        sellFee = toFloat(amount * feeAmt)
        sellFee += toFloat(amount * gstAmt)
      } else {
        sellFee = 0
      }
      let amt = amount > 0 ? toFloat(amount * swapInfo.marketPrice) : 0
      let buyFee = 0
      if (pairArr[0] != 'INR' && amt > 0) {
        buyFee = toFloat(amt * feeAmt)
        buyFee += toFloat(amt * gstAmt)
        buyFee += toFloat(toFloat(amt - buyFee) * 0.01)
      } else {
        buyFee = 0
      }
      let totalPay = toFloat(amount + sellFee)
      let totalGet = toFloat(amt - buyFee)
      setSwapData(prev => ({ ...prev, fromAmount: (iType == 'M' ? toFloat(amount - toFloat(sellFee)) : rawAmount), toAmount: amt, sellFee: toFloat(sellFee), buyFee: toFloat(buyFee), totalGet: totalGet, totalPay: totalPay }))
    } else {
      let buyFee = 0
      if (pairArr[0] != 'INR' && amount > 0) {
        buyFee = toFloat(amount * feeAmt)
        buyFee += toFloat(amount * gstAmt)
        buyFee += toFloat(toFloat(amount - buyFee) * 0.01)
      } else {
        buyFee = 0
      }
      let amt = amount > 0 ? toFloat(amount / swapInfo.marketPrice) : 0
      let sellFee = 0
      if (pairArr[0] == 'INR' && amt > 0) {
        sellFee = toFloat(amt * feeAmt)
        sellFee += toFloat(amt * gstAmt)
      } else {
        sellFee = 0
      }
      let totalPay = toFloat(amt + sellFee)
      let totalGet = toFloat(amount - buyFee)
      setSwapData(prev => ({ ...prev, toAmount: rawAmount, fromAmount: amt, sellFee: toFloat(sellFee), buyFee: toFloat(buyFee), totalGet: totalGet, totalPay: totalPay }))
    }
  }

  // Swap history
  const [swapList, setSwapList] = useState([])
  const [swapHisLoader, setSwapHisLoader] = useState(false)
  const [totalPage, setTotalPage] = useState(0)
  const [type, setType] = useState('')
  let sdate = new Date(moment().subtract(1, 'year'))
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate, edate])

  const getSwapHistory = async (page) => {
    setSwapListLoader(true)
    let authTkn = getAuth()
    try {
      let response = await fetch(process.env.API_URL + 'get-swaplist', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
        body: JSON.stringify({
          page,
          type,
          sdate: filterdate(dateRange[0], 0),
          edate: filterdate(dateRange[1], 1),
          limit: process.env.NEXT_PUBLIC_PAGELIMIT
        })
      })
      if (response.status == 200) {
        const data = await response.json()
        setSwapHisLoader(false)
        setSwapList(data.data.swapData)
        setTotalPage(data.data.totalPage)
        setSwapListLoader(false)
      } else {
        const data = await response.json()
        if (data.message == 'Unauthorized') setIsLogout(true)
      }
    } catch (err) {
      setSwapListLoader(false)
      console.error(err)
    }
  }

  const handlePageClick = (event) => {
    getSwapHistory(event.selected)
  }
  const searchdata = () => {
    setSwapHisLoader(true)
    getSwapHistory(0)
  }

  // market trade history
  const [marketTradeList, setMarketTradeList] = useState([])
  const getMarketTradeHis = async (t = 0) => {
    let authTkn = getAuth()
    try {
      let response = await fetch(process.env.API_URL + 'get-markettrade-history', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
        body: JSON.stringify({ limit: 10 })
      })
      if (response.status == 200) {
        const data = await response.json()
        setMarketTradeList(data.data.tradeData)
        setSwapMarketLoader(false)
        if (t == 0) getSwapHistory(0)
      } else {
        const data = await response.json()
        if (data.message == 'Unauthorized') setIsLogout(true)
      }
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    getMarketTradeHis()
    const inter = setInterval(() => {
      getMarketTradeHis(1)
    }, 5000)
    return () => clearInterval(inter)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [promoFlag, setPromoFlag] = useState(0)
  const getSwapdata = async () => {
    if (pairLoader) return false
    setPairLoader(true)
    let authTkn = getAuth()
    try {
      let response = await fetch(process.env.API_URL + 'get-swapdata', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
        body: JSON.stringify({ pair: swapData.pair })
      })
      if (response.status == 200) {
        setPairLoader(false)
        const data = await response.json()
        let sinfo = data.data
        let calslt = toFloat(sinfo?.sellTicker == 'INR' ? sinfo?.maxBuyUsdt / sinfo?.marketPrice : sinfo?.maxBuyInr / sinfo?.marketPrice)
        let limitBal = toFloat(sinfo?.sellTicker == 'INR' ? sinfo?.inrBalance : sinfo?.usdtBalance)
        let sl = toFloat(limitBal < calslt ? limitBal : calslt)
        let buyLmt = toFloat(sl * sinfo?.marketPrice)
        setSwapInfo({ ...sinfo, sellLimit: sl, buyLimit: buyLmt })
        setSwapData({ ...swapData, fromAmount: '', toAmount: '', buyFee: 0, sellFee: 0, totalGet: 0, totalPay: 0 })
        setPageLoader(false)
        setSwapDataLoader(false)
        if (promoFlag == 0) {
          setPromoFlag(1)
          let getCnt = localStorage.getItem('sctpreiinfstliwchneivw')
          getCnt = getCnt ? JSON.parse(getCnt) : {}
          setFollowStatus({ _t: (getCnt?._t || 0), _tg: (getCnt?._tg || 0), _i: (getCnt?._i || 0), _y: (getCnt?._y || 0) })
        }
      } else {
        const data = await response.json()
        if (data.message == 'Unauthorized') setIsLogout(true)
        else setPairLoader(false)
      }
    } catch (err) {
      setPairLoader(false)
      console.error(err)
    }
  }

  useEffect(() => {
    getSwapdata()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swapData.pair])

  const swapCoin = async () => {
    if (swapLoader || !swapInfo?.userState) return false
    if (!swapData.fromAmount || swapData.fromAmount === '') {
      toast.error('Enter ' + swapInfo.sellTicker + ' amount')
      return false
    }
    if (parseFloat(swapData.fromAmount) < parseFloat(swapInfo.sellTicker == 'USDT' ? swapInfo.minSell : swapInfo.minBuy)) {
      toast.error('You must be ' + (swapInfo.sellTicker == 'INR' ? 'buy' : 'sell') + ' minimum ' + parseFloat(swapInfo.sellTicker == 'USDT' ? swapInfo.minSell : swapInfo.minBuy) + ' ' + swapInfo.sellTicker)
      return false
    }
    if (parseFloat(swapData.fromAmount) > parseFloat(swapInfo.sellLimit)) {
      toast.error('You must be sell maximum ' + swapInfo.sellLimit + ' ' + swapInfo.sellTicker)
      return false
    }
    if (parseFloat(swapData.toAmount) > parseFloat(swapInfo.buyLimit)) {
      toast.error('You must be buy maximum ' + swapInfo.buyLimit + ' ' + swapInfo.buyTicker)
      return false
    }
    if (parseFloat(swapData.fromAmount) > parseFloat(swapInfo.sellCoinBalance)) {
      toast.error(swapInfo.sellTicker + ' balance is insufficient')
      return false
    }
    let totalAmt = toFloat(parseFloat(swapData.fromAmount) + parseFloat(swapData.sellFee ? swapData.sellFee : 0))
    if (totalAmt > parseFloat(swapInfo.sellCoinBalance)) {
      toast.error(swapInfo.sellTicker + ' fee balance is insufficient')
      return false
    }
    let authTkn = getAuth()
    setSwapLoader(true)
    try {
      let response = await fetch(process.env.API_URL + 'create-swap', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
        body: JSON.stringify({ pair: swapData.pair, fromAmount: parseFloat(swapData.fromAmount), tmpTtoAmount: parseFloat(swapData.toAmount) })
      })
      if (response.status == 200) {
        const data = await response.json()
        setAuthData({ ...authData, balance: { ...authData.balance, INR: (swapInfo.sellTicker == 'INR' ? data?.remainFromBal : data?.remainToBal), USDT: (swapInfo.sellTicker == 'USDT' ? data?.remainFromBal : data?.remainToBal) } })
        getSwapdata()
        getSwapHistory(0)
        setSwapData({ ...swapData, fromAmount: 0, toAmount: 0, buyFee: 0, sellFee: 0, totalGet: 0, totalPay: 0 })
        setSwapLoader(false)
        toast.success(data.message)
      } else {
        const data = await response.json()
        if (data.message == 'Unauthorized') setIsLogout(true)
        else {
          setSwapLoader(false)
          toast.error(data.message)
        }
      }
    } catch (err) {
      setSwapLoader(false)
      console.error(err)
      toast.error('Something went wrong')
    }
  }

  const handleOrderModel = (t, k = -1) => {
    setOrderDetails(t && k != -1 ? swapList[k] : {})
    setShowMdl(t)
  }

  useEffect(() => {
    if (authData?.email && swapInfo) {
      if (authData?.email && authData?.amlData?.status == 1 && (authData?.kycStatus != 1 || !authData?.state || !authData?.bankVerify || !authData?.whitelistCrypto || !authData?.whitePrimaryAdd || !authData?.isSetWithPin)) {
        setStmodel(true)
      }
      if (authData?.amlData?.status == 1 && getCookieData('openAirdropPopup') != 'true' && Object.values(swapInfo?.promoReward || {}).includes(0)) {
        setShowPromoMdl(true)
      }
    }
  }, [authData, swapInfo?.promoReward])

  const fllowSocial = async (t, swapvar) => {
    let getCnt = localStorage.getItem('sctpreiinfstliwchneivw')
    getCnt = getCnt ? JSON.parse(getCnt) : {}
    let _v = t == 1 ? '_t' : (t == 2 ? '_tg' : (t == 3 ? '_i' : '_y'))
    if (parseInt(getCnt[_v]) >= 2) {
      if (rloader) return false
      setRloader(true)
      let authTkn = getAuth()
      try {
        let response = await fetch(process.env.API_URL + 'follow-social-channel', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
          body: JSON.stringify({ type: parseInt(t) })
        })
        if (response.status == 200) {
          setRloader(false)
          getCnt[_v] = '-1'
          followStatus[_v] = '-1'
          setFollowStatus({ ...followStatus })
          setSwapInfo({ ...swapInfo, promoReward: { ...swapInfo.promoReward, [swapvar]: true } })
          const data = await response.json()
          toast.success(data.message)
        } else {
          setRloader(false)
          const data = await response.json()
          if (data.message == 'Unauthorized') setIsLogout(true)
          else toast.error(data.message)
        }
      } catch (err) {
        setRloader(false)
        console.error(err)
      }
    } else if (parseInt(getCnt[_v]) != -1) {
      getCnt[_v] = (getCnt[_v] ? parseInt(getCnt[_v]) : 0) + 1
    }
    localStorage.setItem('sctpreiinfstliwchneivw', JSON.stringify(getCnt))
  }

  const setShowPromoMdl2 = (t) => {
    setStmodel(t)
  }
  const closeAirdropModel = () => {
    setShowPromoMdl(false)
    setCookieData('openAirdropPopup', 'true')
  }

  return (
    <>
      <Toaster />
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Dashboard</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-4'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 d-flex align-items-center'>
                    <div className='card-icon-box box-primary'>
                      <Image src={'/assets/images/rupees-icon.png'} alt={'rupees-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.INR} <span>INR</span></p>
                      <p className='card-balance-label mb-0'>INR Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 text-right'>
                    <button className='btn-green mb-2'>Deposit</button>
                    <button className='btn-red'>Withdrawal</button>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-4'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 d-flex align-items-center'>
                    <div className='card-icon-box box-success'>
                      <Image src={'/assets/images/doller-icon.png'} alt={'doller-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.USDT} <span>USDT</span></p>
                      <p className='card-balance-label mb-0'>USDT Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 text-right'>
                    <button className='btn-green mb-2'>Deposit</button>
                    <button className='btn-red'>Withdrawal</button>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-4'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 d-flex align-items-center'>
                    <div className='card-icon-box box-info'>
                      <Image src={'/assets/images/ifv-icon.png'} alt={'ifv-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.IFV} <span>IFV</span></p>
                      <p className='card-balance-label mb-0'>IFV Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 text-right'>
                    <button className='btn-green mb-2'>Deposit</button>
                    <button className='btn-red'>Withdrawal</button>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-4 mt-4'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 d-flex align-items-center'>
                    <div className='card-icon-box box-pink'>
                      <Image src={'/assets/images/gift-icon.png'} alt={'gift-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.PROMOIFV} <span>IFV</span></p>
                      <p className='card-balance-label mb-0'>Promo Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 text-right'>
                    <p className='mb-2 text-white text-18'>Refer and Earn</p>
                    <p className='mb-0 text-14 text-primary'>Copy Link <i className='fa fa-copy'></i></p>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-4 mt-4'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 d-flex align-items-center'>
                    <div className='card-icon-box box-orange'>
                      <Image src={'/assets/images/trade-icon.png'} alt={'trade-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.LP} <span>LP</span></p>
                      <p className='card-balance-label mb-0'>LP Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 text-right'>
                    <p className='mb-0 text-20 text-success'>34.15%</p>
                    <p className='mb-1'><span className='text-white font-12'>APR <i className='fa fa-info-circle'></i></span></p>

                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-4 mt-4'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 d-flex align-items-center'>
                    <div className='card-icon-box box-orange'>
                      <Image src={'/assets/images/trade-icon.png'} alt={'trade-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.VLP} <span>VLP</span></p>
                      <p className='card-balance-label mb-0'>VLP Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 text-right'>
                    <p className='mb-0 text-20 text-success'>34.15%</p>
                    <p className='mb-1'><span className='text-white font-12'>APR <i className='fa fa-info-circle'></i></span></p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className='row mt-4'>
            <div className='col-md-8'>
              <div className='card'>
                <div className='col-lg-12'>
                  <ul className='nav nav-tabs tsm mb-4' role='tablist'>
                    <li className='nav-item'>
                      <a className={'nav-link cursor-pointer active'}>
                        <span>Market Trades History</span>
                      </a>
                    </li>
                    <li className='nav-item'>
                      <a className={'nav-link cursor-pointer'}>
                        <span>My Trades History</span>
                      </a>
                    </li>
                  </ul>
                  <div className='tab-content'>
                    <div className={'tab-pane active'}>
                      <div className='table-box-swap'>
                        <table className='table'>
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Price</th>
                              <th>Volume</th>
                              <th>Order</th>
                              <th>State</th>
                            </tr>
                          </thead>
                          <tbody>
                            {marketTradeList.map((s, k) => {
                              return (
                                <tr key={k}>
                                  <td>
                                    <div className='w-maxcontent'>{dateconverttime(s.date)}</div>
                                  </td>
                                  <td>
                                    <div className='d-flex w-maxcontent'>
                                      <p className='table-rupees-icon mb-0'>₹</p> {s.inrPrice}
                                    </div>
                                  </td>
                                  <td>
                                    <div className='d-flex w-maxcontent'>
                                      <Image className='table-usdt-icon' src={'/assets/images/USDT-sm.png'} alt={'usdt-icon'} width={20} height={20} unoptimized /> {s.sellTicker == 'INR' ? s.buyAmount : s.sellAmount}
                                    </div>
                                  </td>
                                  <td>
                                    <div className='w-maxcontent'><span className={'badge badge-' + (s.buyTicker == 'INR' ? 'danger' : 'success')}>{s.buyTicker == 'INR' ? 'Sell' : 'Buy'}</span></div>
                                  </td>
                                  <td>
                                    <div className='w-maxcontent'><span>{s.state}</span></div>
                                  </td>
                                </tr>
                              )
                            })}
                            {marketTradeList.length <= 0 ? (
                              <tr>
                                <td colSpan={5} className='text-center bg-white'>
                                  <NoDataFound text={'History Not Found'} />
                                </td>
                              </tr>
                            ) : ''}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-4'>
              <div className='card'>
                  <div className='mb-25'>
										<h4>Swap <span className='text-swapinfo'>{swapInfo?.pair}</span></h4>
									</div>
									{swapDataLoader ? 
									  <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
									  : 
                     <> {!swapInfo?.userState ? (
                        <p className='deposit-warning'>
                          <span className='text-warning'>
                            <i className='fa fa-info-circle'></i> Please fillup your state in profile section. <Link href={'/profile'}><b className='text-warning'>Click Here</b></Link>
                          </span>
                        </p>
                      ) : ''}
                      <div className={!swapInfo?.userState ? 'position-relative' : ''}>
                        {!swapInfo?.userState ? <div className='swapover'></div> : ''}
                        <div className='row'>
                          <div className='col-md-12 mb-2 text-center swapbal d-flex'>
                            <span className='swap-buy mr-2'>
                              BUY USDT: ₹{formatCurrency(swapInfo?.buyPrice)}
                            </span>
                            <span className='swap-sell'>
                              SELL USDT: ₹{formatCurrency(swapInfo?.sellPrice)}
                            </span>
                          </div>
                        </div>

                        <div className='row'>
                          <div className='swap-subbox col-md-12 mt-4'>
                            <div className='p-4 p-sm-5 p-md-6'>
                              <div className='d-flex align-items-center gap-3 justify-content-between mb-3'>
                                <h5 className='swap-text'>From</h5>
                                <div className='d-flex align-items-center gap-1 swap-sm-text'>
                                  <Image src="/assets/images/wallet-sm.png" alt="wallet sm" width={16} height={16}/>
                                  <span>Limit : {formatCurrency(swapInfo?.sellLimit)} {swapInfo?.sellTicker}
                                  </span>
                                </div>
                              </div>

                              <div className='d-flex align-items-center justify-content-between gap-3'>
                                <div className='form-group w-100'>
                                  <div className='cursor-pointer swap-max text-end' onClick={() => calAmount(1, swapInfo?.sellLimit || 0, 'M')}>Max</div>
                                  <div className='input-icon'>
                                    <div className='text-end d-flex'>
                                      <p className="swap-from-icon mb-0">{swapInfo?.sellTicker == "INR" ? "₹" : "$"}</p>
                                      <p className='shidetext'> {swapInfo?.sellTicker}</p>
                                    </div>
                                    <input type='text' className='form-control swap-input text-end' value={swapData.fromAmount ?? ''} onChange={(e) => calAmount(1, e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} placeholder='0' />
                                  </div>
                                  {swapData?.sellFee > 0 ? <div className='mt-1 text-black text-end'><span className='mkp swap-fee'>Swap fee: {formatCurrency(swapData?.sellFee)} {swapInfo?.sellTicker}</span></div> : ''}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className='swap-icon'>
                            <div className='px-2 py-3'>
                              <span className='p-2 swapinner' onClick={() => setSwapData(prev => ({ ...prev, pair: (prev.pair == 'INR-USDT' ? 'USDT-INR' : 'INR-USDT') }))}>
                                {pairLoader ? <i className='fa fa-spin spinner-border'></i> : <Image src={'/assets/images/swap.png'} alt={'swap'} width={20} height={20} unoptimized />}
                              </span>
                            </div>
                          </div>
                          <div className='swap-subbox col-md-12'>
                            <div className='p-4 p-sm-5 p-md-6'>
                              <div className='d-flex align-items-center gap-1 justify-content-between mb-3'>
                                <h5 className='swap-text'>To</h5>
                                <div className='d-flex align-items-center gap-1'>
                                  <Image src="/assets/images/wallet-success.png" alt="wallet sm" width={16} height={16}/>
                                  <span className='swap-sm-text text-success2'>Buy Limit : {formatCurrency(swapInfo?.buyLimit)} {swapInfo?.buyTicker}
                                  </span>
                                </div>
                              </div>

                              <div className='d-flex  justify-content-between gap-3'>
                                <div className='form-group w-100'>
                                  <div className='input-icon'>
                                    <div className='text-end d-flex'>
                                      <p className="swap-to-icon mb-0">{swapInfo?.buyTicker ? (swapInfo.buyTicker == "INR" ? '₹' : '$') : '$'}</p>
                                      <p className='shidetext'> {swapInfo?.buyTicker}</p>
                                    </div>
                                    <input type='text' className='text-end form-control' value={swapData.toAmount ?? ''} onChange={(e) => calAmount(2, e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} placeholder='0' />
                                  </div>
                                  {swapData?.buyFee > 0 ? <div className='mt-1 text-black text-end'><span className='mkp swap-fee'>Swap fee : {swapData?.buyFee} {swapInfo?.buyTicker}</span></div> : ''}
                                </div>
                              </div>
                              {/* <div className='row'>
                                <div className='col-md-12 text-right tswap'>
                                  <p className='swap-fee mkp mb-0'>Swap fee : 0.5%+GST</p>
                                </div>
                              </div> */}
                            </div>
                          </div>
                          <div className='swap-market-box col-md-12 mt-4'>
                            <div>
                              <div className='row'>
                                <div className='col-md-6 col-6'>
                                  <span className='text-market-price mkp'>Market Price</span>
                                </div>
                                <div className='col-md-6 col-6 text-end'>
                                  <span className='text-market-price text-white mkp'>{swapInfo?.sellTicker == 'INR' ? '₹' : '$'}1 = {swapInfo?.sellTicker == 'INR' ? '$' : '₹'}{toFloat(swapInfo?.marketPrice)}</span>
                                </div>
                              </div>
                              {swapData.fromAmount > 0 && swapData.toAmount > 0 ? (
                                <div className='col-md-12 mt-3'>
                                  {swapInfo?.sellTicker == 'INR' ? (
                                    <p className='text-market-text swapfeefont mb-0'>You will get <b>{swapData.toAmount} {swapInfo?.buyTicker}</b> by swapping <b>{swapData.fromAmount} {swapInfo?.sellTicker}</b> in which fee & tax additionally</p>
                                  ) : (
                                    <p className='text-market-text swapfeefont mb-0'>Here you will get <b>{toFloat(swapData.toAmount - swapData.buyFee)} {swapInfo?.buyTicker}</b> by swapping <b>{swapData.fromAmount} {swapInfo?.sellTicker}</b> after fees & taxation</p>
                                  )}
                                </div>
                              ) : ''}
                              </div>
                          </div>
                        </div>
                        <div className='col-md-12 text-center mt-4'>
                          <button className='btn-theme' disabled={swapLoader} onClick={() => swapCoin()}><i className={(swapLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Swap</button>
                        </div>
                      </div>
                      </>
                  }
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
