'use client'
import React, { useEffect, useContext, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import toast, { Toaster } from 'react-hot-toast'
import ReactPaginate from 'react-paginate'
import Flatpickr from 'react-flatpickr'
import copy from 'copy-text-to-clipboard';
import 'flatpickr/dist/flatpickr.css'
import moment from 'moment'
import Modal from 'react-bootstrap/Modal'
import { ContextData } from '@/context/authcontext'
import { getAuth, toFloat, dateconvert, dateconverttime, filterdate, formatCurrency, getCookieData, setCookieData } from '@/utils/comman'
import NoDataFound from '@/components/includes/NoDataFound'
import { PAGELIMIT, TWITTER, TELEGRAM, INSTAGRAM, YOUTUBE } from "@/utils/constants"
import InrDepositRequest from '@/components/user/deposit/InrDepositRequest'
import InrWithdrawRequest from '@/components/user/withdraw/InrWithdrawRequest'
import UsdtWithdrawRequest from '@/components/user/withdraw/UsdtWithdrawRequest'
import UsdtDepositRequest from '@/components/user/deposit/UsdtDepositRequest'
import IfvWithdrawRequest from '@/components/user/withdraw/IfvWithdrawRequest'
import IfvDepositRequest from '@/components/user/deposit/IfvDepositRequest'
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
  const [historyTab, setHistoryTab] = useState(1)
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
          limit: PAGELIMIT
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
  const getMarketTradeHis = async () => {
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
      getMarketTradeHis()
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
        setTimeout(() => {
          $('[data-toggle="tooltip"]').tooltip()
        }, [100])
        getWalletData()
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
    if (swapLoader || !swapInfo?.userState || !authData?.bankVerify || authData?.kycStatus != 1) return false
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
  const [withPinSt, setWithPinSt] = useState(false)

  useEffect(() => {
    if (authData?.isSetWithPin) {
      setWithPinSt(authData?.isSetWithPin)
    } else {
      setWithPinSt(false)
    }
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
  const [walletData, setWalletData] = useState()
  const [bankData, setBankData] = useState([])
  const getWalletData = async () => {
    let authTkn = getAuth()
    let response = await fetch(`${process.env.API_URL}get-wallet-data`, {
      method: "POST",
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        a: 1
      })
    })
    if (response.status != 200) {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      } else {
        toast.error(response.message)
      }
    } else {
      response = await response.json()
      setWalletData({
        depositPrimaryAdd: response?.data?.depositPrimaryAdd,
        usdtWithFee: response?.data?.usdtWithFee,
        usdtWithRule: response?.data?.usdtWithRule,
        minIfvWithAmt: response?.data?.minIfvWithAmt,
        ifvWithFee: response?.data?.ifvWithFee,
        ifvUsdtPrice: response?.data?.ifvUsdtPrice,
        ifvWithRule: response?.data?.ifvWithRule
      })
      setBankData(response?.data?.bankData)
      getWhiteListAddress()
    }
  }
  const [whiteAddressList, setWhiteAddressList] = useState([])
  const [isDeposit, setisDeposit] = useState(false)
  const getWhiteListAddress = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-whitelist-address", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        a: 1
      })
    });

    if (response.status == 200) {
      response = await response.json()
      setWhiteAddressList(response.data)
      setisDeposit(response?.data?.findIndex((d => d.isDepositPrimary == 1)) >= 0 ? true : false)
    } else {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      }
    }
  }
  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Dashboard</p>
            </div>
          </div>
          <div className='row'>
            <div className='d-flex col-xl-4 col-sm-6 col-md-6 mb-2'>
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
                  <div className='col-md-5 swap-wallet-btn'>
                    <InrDepositRequest type={1} bankData={bankData} />
                    <InrWithdrawRequest type={1} bankData={bankData} isWithPinSet={withPinSt} />
                  </div>
                </div>
              </div>
            </div>

            <div className='d-flex col-xl-4 col-sm-6 col-md-6 mb-2'>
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
                  <div className='col-md-5  swap-wallet-btn'>
                    <UsdtDepositRequest type={1} walletData={walletData} isDeposit={isDeposit} />
                    <UsdtWithdrawRequest type={1} withFee={walletData?.usdtWithFee} usdtWithRule={walletData?.usdtWithRule} whiteAddressList={whiteAddressList} isWithPinSet={withPinSt} />
                  </div>
                </div>
              </div>
            </div>

            <div className='d-flex col-xl-4 col-sm-6 col-md-6'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7  d-flex align-items-center'>
                    <div className='card-icon-box box-info'>
                      <Image src={'/assets/images/ifv-icon.png'} alt={'ifv-icon'} width={30} height={30} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.IFV} <span>IFV</span></p>
                      <p className='card-balance-label mb-0'>IFV Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 swap-wallet-btn'>
                    <IfvDepositRequest type={1} walletData={walletData} isDeposit={isDeposit} />
                    <IfvWithdrawRequest type={1} withFee={walletData?.ifvWithFee} ifvUsdtPrice={walletData?.ifvUsdtPrice} ifvWithRule={walletData?.ifvWithRule} />

                  </div>
                </div>
              </div>
            </div>

            <div className='d-flex col-xl-4 col-sm-6 col-md-6 mt-4 '>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 d-flex align-items-center'>
                    <div className='card-icon-box box-pink'>
                      <Image src={'/assets/images/gift-icon.png'} alt={'gift-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.PROMOIFV} <span>IFV</span><sup className='cursor-pointer' data-toggle="tooltip" data-placement="top" title="Whitelisting owned crypto wallet addresses is a security practice that verifies your transactions and ownership, after that you are able to deposit assets."><Image src={"/assets/images/wallet-info-icon.png"} alt="wallet ifon icon" width={14} height={14} unoptimized /></sup></p>
                      <p className='card-balance-label mb-0'>Promo Balance</p>
                    </div>
                  </div>

                  {swapData?.referralCode ?
                    <div className='col-md-5 col-6 text-right'>
                      <p className='mb-2 text-white text-18'>Refer and Earn</p>
                      <p className='mb-0 text-14 text-primary' onClick={() => { copy(process.env.BASE_URL + "auth/register?ref=" + swapData.referralCode); toast.success("Referral Link Copied"); }}>Copy Link <i className='fa fa-copy'></i></p>
                    </div>
                    : ''}

                </div>
              </div>
            </div>

            <div className='d-flex col-xl-4 col-md-6 col-sm-6 mt-4'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 col-8  d-flex align-items-center'>
                    <div className='card-icon-box box-orange'>
                      <Image src={'/assets/images/trade-icon.png'} alt={'trade-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.LP} <span>LP</span></p>
                      <p className='card-balance-label mb-0'>LP Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 col-4 text-right'>
                    <p className='mb-1'><span className='text-success font-12'>APR <i className="fa fa-info-circle text-success" data-toggle="tooltip" data-placement="top" title="Annual Percentage Rate(APR) refer to the early interest that is calculated on previous fee & distribution basis"></i></span></p>
                    <p className='mb-0 text-20 text-success'>{swapInfo?.lpApr}%</p>

                  </div>
                </div>
              </div>
            </div>

            <div className='d-flex col-xl-4 col-md-6 col-sm-6 mt-4'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-7 col-8 d-flex align-items-center'>
                    <div className='card-icon-box box-orange'>
                      <Image src={'/assets/images/trade-icon.png'} alt={'trade-icon'} width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{authData?.balance?.VLP} <span>VLP</span></p>
                      <p className='card-balance-label mb-0'>VLP Balance</p>
                    </div>
                  </div>
                  <div className='col-md-5 col-4 text-right'>
                    <p className='mb-1'><span className='text-success font-12'>APR <i className="fa fa-info-circle text-success" data-toggle="tooltip" data-placement="top" title="Annual Percentage Rate(APR) refer to the early interest that is calculated on previous fee & distribution basis"></i></span></p>
                    <p className='mb-0 text-20 text-success'>{swapInfo?.vlpApr}%</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className='row mt-4'>

            <div className='col-xl-8 col-md-7 mb-3'>
              <div className='card'>
                <div className='col-lg-12'>
                  <ul className='nav nav-tabs friendtab  tsm mb-4' role='tablist'>
                    <li className='nav-item'>
                      <a className={'nav-link cursor-pointer ' + (historyTab == 1 ? 'active' : '')} onClick={() => { setHistoryTab(1); getMarketTradeHis() }}>
                        <span>Market Trades History</span>
                      </a>
                    </li>
                    <li className='nav-item'>
                      <a className={'nav-link cursor-pointer ' + (historyTab == 2 ? 'active' : '')} onClick={() => { setHistoryTab(2); getSwapHistory(0) }}>
                        <span>My Trades History</span>
                      </a>
                    </li>
                  </ul>
                  <div className='tab-content'>
                    <div className={'tab-pane ' + (historyTab == 1 ? 'active' : '')}>
                      <div className='table-box-swap table-responsive'>
                        {swapMarketLoader ?
                          <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
                          :
                          <table className='table'>
                            <thead>
                              <tr>
                                <th>Time</th>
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
                          </table>}
                      </div>
                    </div>
                    <div className={'tab-pane ' + (historyTab == 2 ? 'active' : '')}>
                      <div className='table-box-swap table-responsive'>
                        {swapListLoader ?
                          <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
                          :
                          <>
                            <div className="row mt-3 mb-3">
                              <div className="col-xl-4 col-md-4 col-sm-5">
                                <div className="form-group">
                                  <label className="mb-1">Date</label>
                                  <div>
                                    <Flatpickr className="form-control" options={{ mode: "range", dateFormat: "Y-m-d" }} value={dateRange} onClose={(selectedDates) => { if (selectedDates.length === 2) setDateRange(selectedDates) }} />
                                  </div>
                                </div>
                              </div>
                              <div className="col-xl-4 col-md-3 col-sm-4">
                                <div className="form-group">
                                  <label className="mb-1">Type</label>
                                  <select className='form-control' value={type} onChange={(e) => setType(e.target.value)}>
                                    <option value="">All</option>
                                    {swapTypes.map((s, k) => {
                                      return <option key={k} value={s}>{s.toUpperCase()}</option>
                                    })}

                                  </select>
                                </div>
                              </div>
                              <div className="col-xl-3 col-md-3 col-sm-3 mb-3">
                                <button className='btn-dark-orange click-btn ser-btn' disabled={swapHisLoader} onClick={() => searchdata()}><i className={'p-1 ' + (swapHisLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                              </div>
                            </div>
                            <table className='table'>
                              <thead>
                                <tr>
                                  <th>Date</th>
                                  <th><div className='w-maxcontent m-auto'>Order</div></th>
                                  <th><div className='w-maxcontent m-auto'>Amount (USDT)</div></th>
                                  <th><div className='w-maxcontent m-auto'>Price (INR)</div></th>
                                  <th><div className='w-maxcontent m-auto'>Trade Total</div></th>
                                  <th><div className='w-maxcontent ml-auto'>Action</div></th>
                                </tr>
                              </thead>
                              <tbody>
                                {swapList.map((s, k) => {
                                  return (
                                    <tr key={k}>
                                      <td>
                                        <div className='w-maxcontent'>{dateconverttime(s.date)}</div>
                                      </td>
                                      <td>
                                        <div className='w-maxcontent m-auto'><span className={'badge badge-' + (s.buyTicker == 'INR' ? 'danger' : 'success')}>{s.buyTicker == 'INR' ? 'Sell' : 'Buy'}</span></div>
                                      </td>
                                      <td>
                                        <div className='d-flex w-maxcontent m-auto'>
                                          <Image className='table-usdt-icon' src={'/assets/images/USDT-sm.png'} alt={'usdt-icon'} width={20} height={20} /> {s.sellTicker == 'INR' ? s.buyAmount : s.sellAmount}
                                        </div>
                                      </td>
                                      <td>
                                        <div className='d-flex w-maxcontent m-auto'>
                                          <p className='table-rupees-icon mb-0'>₹</p> {s.inrPrice}
                                        </div>
                                      </td>
                                      <td>
                                        <div className='d-flex w-maxcontent m-auto'>
                                          <p className='table-rupees-icon mb-0'>₹</p> {s.totalTrade}
                                        </div>
                                      </td>
                                      <td>
                                        <div className="w-maxcontent ml-auto d-flex">
                                          <button className="btn-outline-secondary" onClick={() => handleOrderModel(true, k)}><i className="fa fa-list me-1"></i> Order Details</button>
                                          <a download={true} href={"/invoices/swap/" + s.invoiceUrl} className="ml-11"><span className="btn-download"><i className="fa fa-download"></i></span></a>
                                        </div>
                                      </td>
                                    </tr>
                                  )
                                })}
                                {swapList.length <= 0 ? (
                                  <tr>
                                    <td colSpan={6} className='text-center'>
                                      <NoDataFound text={'Swap History Not Found'} subText="You don't have any swap history yet." />
                                    </td>
                                  </tr>
                                ) : ''}
                              </tbody>
                            </table>
                            {swapList.length > 0 ?
                              <div className="col-xl-12 page-pagination">
                                <ReactPaginate
                                  breakLabel="..."
                                  nextLabel=">"
                                  onPageChange={handlePageClick}
                                  pageRangeDisplayed={process.env.PAGELIMIT}
                                  pageCount={totalPage}
                                  previousLabel="<"
                                  renderOnZeroPageCount={null}
                                  containerClassName="pagination"
                                  activeClassName="active"
                                />
                              </div> : ''}
                          </>
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-xl-4 col-md-5 mb-3'>
              <div className='card'>
                <div className='mb-25'>
                  <h4>Swap <span className='text-swapinfo'>{swapInfo?.pair}</span></h4>
                </div>
                {swapDataLoader ?
                  <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
                  :
                  <> {!swapInfo?.userState ? (
                    <p className='deposit-warning'>
                      <span>
                        Please fillup your state in profile section. <Link href={'/profile'}><b className='text-warning'>Click Here</b></Link>
                      </span>
                    </p>
                  ) : ''}
                    <div className={!swapInfo?.userState || !authData?.bankVerify || authData?.kycStatus != 1 ? 'position-relative' : ''}>
                      {!swapInfo?.userState || !authData?.bankVerify || authData?.kycStatus != 1 ? <div className='swapover'></div> : ''}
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
                                <Image src="/assets/images/wallet-sm.png" alt="wallet sm" width={16} height={16} />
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
                                <Image src="/assets/images/wallet-success.png" alt="wallet sm" width={16} height={16} />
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
      <Modal show={showMdl} centered onHide={() => handleOrderModel(false)}>
        <Modal.Header closeButton>
          <h5>Order Details</h5>
        </Modal.Header>
        <Modal.Body>
          <div className="col-md-12">
            <table className="table orderdetail">
              <tr className={"orderdetail-pair-" + (orderDetails.sellTicker == 'INR' ? 'success' : 'danger')}>
                <th className="text-white">{orderDetails.pair}</th>
                <td className="text-end text-gray">{orderDetails.sellTicker == 'INR' ? 'Buy' : 'Sell'}</td>
              </tr>
              <tr>
                <th className="text-white">Placed On</th>
                <td className="text-end text-gray">{dateconvert(orderDetails.date)}</td>
              </tr>
              <tr>
                <th className="text-white">Swap Amount</th>
                <td className="text-end text-gray">{orderDetails.sellTicker == 'INR' ? orderDetails.buyAmount : orderDetails.sellAmount} {orderDetails.sellTicker == 'INR' ? orderDetails.buyTicker : orderDetails.sellTicker}</td>
              </tr>
              <tr>
                <th className="text-white">Price</th>
                <td className="text-end text-gray">₹{orderDetails.inrPrice}</td>
              </tr>
              <tr>
                <th className="text-white">Trade Total</th>
                <td className="text-end text-white">₹{orderDetails.sellTicker == 'INR' ? toFloat(orderDetails.totalTrade + orderDetails.fee + orderDetails.gst + orderDetails.tds) : orderDetails.totalTrade}</td>
              </tr>
            </table>
            <hr />
            <table className="table orderdetail mb-0">
              <tr>
                <th className="text-white">Fee</th>
                <td className="text-end text-gray">₹{orderDetails.fee}</td>
              </tr>
              <tr>
                <th className="text-white">GST</th>
                <td className="text-end text-gray">₹{orderDetails.gst}</td>
              </tr>
              {orderDetails.tds ?
                <tr>
                  <th className="text-white">TDS</th>
                  <td className="text-end text-gray">₹{orderDetails.tds}</td>
                </tr> : ''}
            </table>
            <hr />
            <table className="table orderdetail mb-0">
              <tr>
                <th className="text-white">Download</th>
                <td className="text-end">
                  <a download={true} href={"/invoices/swap/" + orderDetails.invoiceUrl} className="text-primary"><i className="fa fa-download"></i></a>
                </td>
              </tr>
            </table>
          </div>

        </Modal.Body>
      </Modal>
      <Modal show={showPromoMdl} size="xl" centered backdrop="static" onHide={() => closeAirdropModel()}>
        <Modal.Header closeButton>
          <div className='modal-gifticon'><Image src="/assets/images/gift-icon.png" width={28} height={28} alt="gift icon" /></div>
          <div className='col'><h5>Get ₹100 worth of IFV token PROMO Airdrop</h5></div>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-xl-3 col-sm-6 mb-4 d-flex">
              <div className={"card card-coin promobox-" + (swapInfo?.promoReward?.kycVerify ? "success" : "secondary")}>
                <div className="card-body pl-1 pr-1 text-center">
                  <p className={'currency-icon mb-3 user-box userbox-' + (swapInfo?.promoReward?.kycVerify ? "success" : "secondary")}><i className="fa fa-check"></i></p>
                  <h6 className="promomodal-title">Get ₹{swapInfo?.promoIfvAmtData?.KYC_PROMO_AMOUNT} worth PROMO IFV</h6>
                  {!swapInfo?.promoReward?.kycVerify ? <Link href="/kyc"><button className="promobtn-bg-success promobtn">Verify KYC</button></Link> : ''}
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 mb-4 d-flex">
              <div className={"card card-coin promobox-" + (swapInfo?.promoReward?.swapSell ? "success" : "secondary")}>
                <div className="card-body pl-1 pr-1 text-center">
                  <p className={'currency-icon mb-3 user-box userbox-' + (swapInfo?.promoReward?.swapSell ? "success" : "secondary")}><i className="fa fa-check"></i></p>
                  <h6 className="promomodal-title">First Sell {swapInfo?.promoIfvAmtData?.SWAP_LIMIT_PROMOBAL} USDT+ & Get ₹{swapInfo?.promoIfvAmtData?.SWAP_PROMO_AMOUNT} worth PROMO IFV</h6>
                  {!swapInfo?.promoReward?.swapSell ?
                    <button className="promobtn-bg-lightred promobtn" onClick={() => setShowPromoMdl(false)}>Sell Now</button>
                    : ''}
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 mb-4 d-flex">
              <div className={"card card-coin promobox-" + (swapInfo?.promoReward?.swapBuy ? "success" : "secondary")}>
                <div className="card-body pl-1 pr-1 text-center">
                  <p className={'currency-icon mb-3 user-box userbox-' + (swapInfo?.promoReward?.swapBuy ? "success" : "secondary")}><i className="fa fa-check"></i></p>
                  <h6 className="promomodal-title">First Buy {swapInfo?.promoIfvAmtData?.SWAP_LIMIT_PROMOBAL} USDT+ & Get ₹{swapInfo?.promoIfvAmtData?.SWAP_PROMO_AMOUNT} worth PROMO IFV</h6>
                  {!swapInfo?.promoReward?.swapBuy ? <button className="promobtn-bg-success promobtn" onClick={() => setShowPromoMdl(false)}>Buy Now</button> : ''}
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 mb-4 d-flex">
              <div className={"card card-coin promobox-" + (swapInfo?.promoReward?.refKycVerify ? "success" : "secondary")}>
                <div className="card-body pl-1 pr-1 text-center">
                  <p className={'currency-icon mb-3 user-box userbox-' + (swapInfo?.promoReward?.refKycVerify ? "success" : "secondary")}><i className="fa fa-check"></i></p>
                  <h6 className="promomodal-title">“{swapInfo?.promoIfvAmtData?.KYC_SP_PROMO_AMOUNT} IFV” token to KYC verified by Referral</h6>
                  <Link href="/referral"><button className="promobtn-bg-blue promobtn">Referr</button></Link>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 mb-4 d-flex">
              <div className={"card card-coin promobox-" + (swapInfo?.promoReward?.followTwitter ? "success" : "secondary")}>
                <div className="card-body pl-1 pr-1 text-center">
                  <p className={'currency-icon mb-3 user-box userbox-' + (swapInfo?.promoReward?.followTwitter ? "success" : "secondary")}><i className="fa fa-check"></i></p>
                  <h6 className="promomodal-title">Follow Twitter & Get ₹{swapInfo?.promoIfvAmtData?.SOCIAL_PROMO_AMOUNT} worth PROMO IFV</h6>
                  {swapInfo?.promoReward?.followTwitter ?
                    <button className="promobtn-bg-lightblue promobtn cursor-not-allowed"><i className="mdi mdi-twitter"></i> Following</button>
                    :
                    <a href={followStatus._t >= "2" ? "#" : TWITTER}><button className="promobtn-bg-lightblue promobtn" onClick={() => fllowSocial(1, "followTwitter")}><i className="mdi mdi-twitter"></i> {followStatus._t >= "2" ? "Get Reward" : "Follow"}</button></a>

                  }

                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 mb-4 d-flex">
              <div className={"card card-coin promobox-" + (swapInfo?.promoReward?.followTelegram ? "success" : "secondary")}>
                <div className="card-body pl-1 pr-1 text-center">
                  <p className={'currency-icon mb-3 user-box userbox-' + (swapInfo?.promoReward?.followTelegram ? "success" : "secondary")}><i className="fa fa-check"></i></p>
                  <h6 className="promomodal-title">Join Telegram & Get ₹{swapInfo?.promoIfvAmtData?.SOCIAL_PROMO_AMOUNT} worth PROMO IFV</h6>
                  {swapInfo?.promoReward?.followTelegram ?
                    <button className="promobtn-bg-braown promobtn cursor-not-allowed"><i className="mdi mdi-telegram"></i> Joined</button>
                    :
                    <a href={followStatus._tg >= "2" ? "#" : TELEGRAM}><button className="promobtn-bg-braown promobtn" onClick={() => fllowSocial(2, "followTelegram")}><i className="mdi mdi-telegram"></i> {followStatus._tg >= "2" ? "Get Reward" : "Join"}</button></a>

                  }

                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 mb-4 d-flex">
              <div className={"card card-coin promobox-" + (swapInfo?.promoReward?.followInstagram ? "success" : "secondary")}>
                <div className="card-body pl-1 pr-1 text-center">
                  <p className={'currency-icon mb-3 user-box userbox-' + (swapInfo?.promoReward?.followInstagram ? "success" : "secondary")}><i className="fa fa-check"></i></p>
                  <h6 className="promomodal-title">Follow Instagram & Get ₹{swapInfo?.promoIfvAmtData?.SOCIAL_PROMO_AMOUNT} worth PROMO IFV</h6>
                  {swapInfo?.promoReward?.followInstagram ?
                    <button className="promobtn-bg-pink promobtn cursor-not-allowed" ><i className="mdi mdi-instagram"></i> Following</button>
                    :
                    <a href={followStatus._i >= "2" ? "#" : INSTAGRAM}><button className="promobtn-bg-pink promobtn" onClick={() => fllowSocial(3, "followInstagram")}><i className="mdi mdi-instagram"></i> {followStatus._i >= "2" ? "Get Reward" : "Follow"}</button></a>

                  }

                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6 mb-4 d-flex">
              <div className={"card card-coin promobox-" + (swapInfo?.promoReward?.followYoutube ? "success" : "secondary")}>
                <div className="card-body pl-1 pr-1 text-center">
                  <p className={'currency-icon mb-3 user-box userbox-' + (swapInfo?.promoReward?.followYoutube ? "success" : "secondary")}><i className="fa fa-check"></i></p>
                  <h6 className="promomodal-title">Subscribe Youtube & Get ₹{swapInfo?.promoIfvAmtData?.SOCIAL_PROMO_AMOUNT} worth PROMO IFV</h6>
                  {swapInfo?.promoReward?.followYoutube ?
                    <button className="promobtn-bg-red promobtn cursor-not-allowed"><i className="mdi mdi-youtube"></i> Subscribed</button>
                    :
                    <a href={followStatus._y >= "2" ? "#" : YOUTUBE}><button className="promobtn-bg-red promobtn" onClick={() => fllowSocial(4, "followYoutube")}><i className="mdi mdi-youtube"></i> {followStatus._y >= "2" ? "Get Reward" : "Subscribe"}</button></a>

                  }

                </div>
              </div>
            </div>
          </div>

        </Modal.Body>
      </Modal>

      <Modal show={stmodel} centered backdrop="static" >
        <Modal.Body className="pb-2">
          <div className="row pb-3 sthead">
            <div className="col-11">
              <h5>Complete mandatory step to continue
              </h5>
            </div>
            <div className="col-1">
              <div className="text-center cursor-pointer" onClick={() => setShowPromoMdl2(false)}><i className="fa fa-times"></i>
              </div>
            </div>
          </div>
          <div className="row m-t25 stborder">
            <div className="col-10">
              <div className="text-info"><Link href="/profile">My State</Link>
              </div>
            </div>
            <div className="col-2">
              <div className="text-center"><i className={"status-task fa fa-check-circle" + (authData?.state ? " status-cmp" : "")}></i>
              </div>
            </div>
          </div>
          <div className="row m-t25 stborder">
            <div className="col-10">
              <div className="text-info"><Link href="/kyc">KYC Verification
              </Link></div>
            </div>
            <div className="col-2">
              <div className="text-center"><i className={"status-task fa fa-check-circle " + (authData?.kycStatus == 1 ? " status-cmp" : "")}></i>
              </div>
            </div>
          </div>
          <div className="row m-t25 stborder">
            <div className="col-10">
              <div className="text-info"><Link href="/profile">Bank A/C Verification</Link>
              </div>
            </div>
            <div className="col-2">
              <div className="text-center"><i className={"status-task fa fa-check-circle" + (authData?.bankVerify ? " status-cmp" : "")}></i>
              </div>
            </div>
          </div>
          <div className="row m-t25 stborder">
            <div className="col-10">
              <div className="text-info"><Link href="/profile">Whitelist Crypto Address</Link>
              </div>
            </div>
            <div className="col-2">
              <div className="text-center"><i className={"status-task fa fa-check-circle " + (authData?.whitelistCrypto ? " status-cmp" : "")}></i>
              </div>
            </div>
          </div>
          <div className="row m-t25 stborder">
            <div className="col-10">
              <div className="text-info"><Link href="/profile">Set Primary Wallet Address</Link>
              </div>
            </div>
            <div className="col-2">
              <div className="text-center"><i className={"status-task fa fa-check-circle " + (authData?.whitePrimaryAdd ? " status-cmp" : "")}></i>
              </div>
            </div>
          </div>
          <div className="row m-t25 align-items-center">
            <div className="col-10">
              <div className="text-info"><Link href="/security">Set a Withdrawal Password</Link>
              </div>
            </div>
            <div className="col-2">
              <div className="text-center"><i className={"status-task fa fa-check-circle " + (authData?.isSetWithPin ? " status-cmp" : "")}></i>
              </div>
            </div>
          </div>

        </Modal.Body>
      </Modal>
    </>
  )
}
