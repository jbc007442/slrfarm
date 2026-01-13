"use client"
import Image from 'next/image';
import { useState, useContext, useEffect } from "react"
import { toast } from 'react-hot-toast';
import { ContextData } from "@/context/authcontext"
import UsdtDepositHistory from "@/components/user/deposit/UsdtDepositHistory";
import IfvDepositHistory from "@/components/user/deposit/IfvDepositHistory";
import IfvWithdrawHistory from "@/components/user/withdraw/IfvWithdrawHistory";
import UsdtWithdrawHistory from "@/components/user/withdraw/UsdtWithdrawHistory";
import InrDepositHistory from "@/components/user/deposit/InrDepositHistory";
import InrWithdrawHistory from "@/components/user/withdraw/InrWithdrawHistory";
import InrWithdrawRequest from "@/components/user/withdraw/InrWithdrawRequest";
import { getAuth, formatCurrency } from "@/utils/comman";
import InrDepositRequest from "@/components/user/deposit/InrDepositRequest";
import AddWhitelistAddress from "@/components/user/profile/AddWhitelistAddress";

import UsdtWithdrawRequest from "@/components/user/withdraw/UsdtWithdrawRequest";
import IfvWithdrawRequest from "@/components/user/withdraw/IfvWithdrawRequest";
import UsdtDepositRequest from '@/components/user/deposit/UsdtDepositRequest';
import IfvDepositRequest from '@/components/user/deposit/IfvDepositRequest';

export default function Wallet() {
  const { setPageLoader, setIsLogout, authData, setAuthData } = useContext(ContextData)

  const [tabType, setTabType] = useState(0)
  const [fdType, setFdType] = useState(0)
  const [walletData, setWalletData] = useState()
  const [whiteAddressList, setWhiteAddressList] = useState([])
  const [bankData, setBankData] = useState([])
  const [userData, setUserData] = useState()
  const [addWltMdl, setAddWltMdl] = useState(false)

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
      setPageLoader(false)
      response = await response.json()
      setUserData({ username: authData?.username, mobile: response?.data?.userMobile })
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
    }
  }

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

  useEffect(() => {
    getWhiteListAddress()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])



  const [getInrDeplist, setGetInrDeplist] = useState(false)
  const get_inr_dep_history = async () => {
    setGetInrDeplist(true)
    setTimeout(() => {
      setGetInrDeplist(false)
    }, 1000)
  }
  const [getUsdtDeplist, setGetUsdtDeplist] = useState(false)
  const get_usdt_dep_history = async () => {
    setGetUsdtDeplist(true)
    setTimeout(() => {
      setGetUsdtDeplist(false)
    }, 1000)
  }
  const [getIfvDeplist, setGetIfvDeplist] = useState(false)
  const get_ifv_dep_history = async () => {
    setGetIfvDeplist(true)
    setTimeout(() => {
      setGetIfvDeplist(false)
    }, 1000)
  }
  const [getIfvWithlist, setGetIfvWithlist] = useState(false)
  const get_ifv_with_history = async () => {
    setGetIfvWithlist(true)
    setTimeout(() => {
      setGetIfvWithlist(false)
    }, 1000)
  }
  const [getUsdtWithlist, setGetUsdtWithlist] = useState(false)
  const get_usdt_with_history = async () => {
    setGetUsdtWithlist(true)
    setTimeout(() => {
      setGetUsdtWithlist(false)
    }, 1000)
  }
  const [getInrWithlist, setGetInrWithlist] = useState(false)
  const get_inr_with_history = async () => {
    setGetInrWithlist(true)
    setTimeout(() => {
      setGetInrWithlist(false)
    }, 1000)
  }

  useEffect(() => {
    getWalletData()
    get_inr_with_history()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authData?.username])

  const [withPinSt, setWithPinSt] = useState(false)
  useEffect(() => {
    if (authData?.isSetWithPin) {
      setWithPinSt(authData?.isSetWithPin)
    } else {
      setWithPinSt(false)
    }
  }, [authData])

  useEffect(() => {
    // init bootstrap tooltip safely in client
    setTimeout(() => {
      $('[data-toggle="tooltip"]').tooltip()
    }, [100])
  }, [])

  const [balInter, setBalInter] = useState()
  const [newBal, setNewBal] = useState()
  useEffect(() => {
    if (newBal) {
      setAuthData({ ...authData, balance: newBal })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newBal])

  const getNewBal = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-user-bal", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        a: 1
      })
    });

    if (response.status == 200) {
      response = await response.json()
      if (response?.data?.balance) {
        setNewBal(response?.data?.balance)
      }

    } else {
      if (balInter) {
        clearInterval(balInter)
      }
    }
  }

  useEffect(() => {
    if (authData) {
      let b = setInterval(() => {
        getNewBal()
      }, 15000)
      setBalInter(b)
      return () => {
        if (b) clearInterval(b)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authData])

  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Wallet Balances</p>
            </div>
          </div>

          <div className='row'>
            <div className='col-md-6 col-xl-4 col-sm-6 mb-4 d-flex'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-12 d-flex align-items-center'>
                    <div className='card-icon-box box-primary'>
                      <Image src="/assets/images/rupees-icon.png" alt="rupees-icon" width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{formatCurrency(authData?.balance.INR)} <span><sub className='font-12'>INR</sub></span></p>
                      <p className='card-balance-label mb-0'>INR Balance</p>
                    </div>
                  </div>
                </div>
                <div className='row mt-3'>
                  <div className='col-md-6 col-6 d-flex pr-0'><InrWithdrawRequest bankData={bankData} isWithPinSet={withPinSt} refreshWithHis={() => get_inr_with_history()} /></div>
                  <div className='col-md-6 col-6 d-flex'><InrDepositRequest bankData={bankData} getInrdepData={() => get_inr_dep_history()} /></div>
                </div>
              </div>
            </div>

            <div className='col-md-6 col-xl-4 col-sm-6 mb-4 d-flex'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-12 d-flex align-items-center'>
                    <div className='card-icon-box box-success'>
                      <Image src="/assets/images/doller-icon.png" alt="doller" width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{formatCurrency(authData?.balance.USDT)} <span><sub className='font-12'>USDT</sub></span></p>
                      <p className='card-balance-label mb-0'>USDT Balance</p>
                    </div>
                  </div>
                </div>
                <div className='row mt-3'>
                  <div className='col-md-6 col-6 d-flex pr-0'><UsdtWithdrawRequest withFee={walletData?.usdtWithFee} usdtWithRule={walletData?.usdtWithRule} whiteAddressList={whiteAddressList} isWithPinSet={withPinSt} refreshWithHis={() => get_usdt_with_history()} /></div>
                  <div className='col-md-6 col-6 d-flex'><UsdtDepositRequest walletData={walletData} isDeposit={isDeposit} />
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-6 col-xl-4 col-sm-6 mb-4 d-flex'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-12 d-flex align-items-center'>
                    <div className='card-icon-box box-wallet-purple'>
                      <Image src="/assets/images/trade-icon.png" alt='trade icon' width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>{formatCurrency(authData?.balance.IFV)} <span><sub className='font-12'>IFV</sub></span></p>
                      <p className='card-balance-label mb-0'>IFV Balance</p>
                    </div>
                  </div>
                </div>
                <div className='row mt-3'>
                  <div className='col-md-6 col-6 d-flex pr-0'>
                    <IfvWithdrawRequest withFee={walletData?.ifvWithFee} ifvUsdtPrice={walletData?.ifvUsdtPrice} ifvWithRule={walletData?.ifvWithRule} refreshWithHis={() => get_ifv_with_history()} />
                  </div>
                  <div className='col-md-6 col-6 d-flex'>
                    <IfvDepositRequest walletData={walletData} isDeposit={isDeposit} />
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-6 col-xl-4 col-sm-6 mb-4 d-flex'>
              <div className='card justify-content-center'>
                <div className='row'>
                  <div className='col-md-12 d-flex align-items-center'>
                    <div className='card-icon-box box-primary'>
                      <Image src="/assets/images/rupees-icon.png" alt="rupees icon" width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>1712.32<sup className='pl-3' data-toggle="tooltip" data-placement="top" title="This is the current value of your total portfolio, e.i. The value of your crypto holding plus the INR balance in your wallet."><Image src={"/assets/images/wallet-info-icon.png"} alt="wallet ifon icon" width={14} height={14} unoptimized /></sup></p>
                      <p className='card-balance-label mb-0'>Total Portfolio Value</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-6 col-xl-4 col-sm-6 mb-4 d-flex'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-12 d-flex align-items-center'>
                    <div className='card-icon-box box-success'>
                      <Image src="/assets/images/doller-icon.png" alt="doller icon" width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>Whitelist Crypto Address<sup className='pl-3' data-toggle="tooltip" data-placement="top" title="Whitelisting owned crypto wallet addresses is a security practice that verifies your transactions and ownership, after that you are able to deposit assets."><Image src={"/assets/images/wallet-info-icon.png"} alt="wallet icon" width={14} height={14} unoptimized /></sup></p>
                      <p className='card-balance-label mb-0'>Add wallet address</p>
                    </div>
                  </div>
                </div>
                <div className='row mt-3'>
                  <div className='col-md-12'><button className='btn-dark-orange w-100' onClick={() => setAddWltMdl(true)}>Add Wallet Address</button></div>
                </div>
              </div>
            </div>

            <div className='col-md-6 col-xl-4 col-sm-6 mb-4 d-flex'>
              <div className='card'>
                <div className='row'>
                  <div className='col-md-12 d-flex align-items-center'>
                    <div className='card-icon-box box-wallet-purple'>
                      <Image src="/assets/images/trade-icon.png" alt="trade icon" width={24} height={24} unoptimized />
                    </div>
                    <div>
                      <p className='card-balance mb-0'>Market Price</p>
                    </div>
                  </div>
                </div>
                <div className='row mt-3'>
                  <div className='col-md-6 col-6 d-flex pr-0'><button className='btn-outline-secondary w-100'>USDT: <span className='text-success'>₹94.09</span></button></div>
                  <div className='col-md-6 col-6 d-flex'><button className='btn-outline-secondary  w-100'>IFV: <span className='text-success'>₹0.3579</span></button></div>
                </div>
              </div>
            </div>
          </div>

          <div className='row'>
            <div className='col-md-12'>
              <div className='card'>
                <div className="col-lg-12">
                  <ul className="nav nav-tabs tsm friendtab  mb-4" role="tablist">
                    <li className="nav-item">
                      <a className={"nav-link cursor-pointer " + (fdType == 0 ? "active" : "")} data-bs-toggle="tab" onClick={() => { setFdType(0); setTabType(0); get_inr_with_history() }}><span>Withdraw History</span></a>
                    </li>
                    <li className="nav-item">
                      <a className={"nav-link cursor-pointer " + (fdType == 1 ? "active" : "")} data-bs-toggle="tab" onClick={() => { setFdType(1); setTabType(0); get_inr_dep_history() }}><span>Deposit History</span></a>
                    </li>
                  </ul>
                  <div className="tab-content">
                    <div className={"tab-pane " + (fdType == 0 ? "active" : "")}>
                      <div className='row'>
                        <div className='col-md-7'>
                          <ul className="nav nav-tabs wallet-tab tsm mb-4" role="tablist">
                            <li className="nav-item">
                              <a className={"nav-link cursor-pointer " + (tabType == 0 ? 'active' : '')} data-bs-toggle="tab" onClick={() => { setTabType(0); get_inr_with_history() }}><span>INR Withdraw History</span></a>
                            </li>
                            <li className="nav-item">
                              <a className={"nav-link cursor-pointer " + (tabType == 1 ? 'active' : '')} data-bs-toggle="tab" onClick={() => { setTabType(1); get_usdt_with_history() }}><span>USDT Withdraw History</span></a>
                            </li>
                            <li className="nav-item">
                              <a className={"nav-link cursor-pointer " + (tabType == 2 ? 'active' : '')} data-bs-toggle="tab" onClick={() => { setTabType(2); get_ifv_with_history() }}><span>IFV Withdraw History</span></a>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="tab-content">
                        <div className={"tab-pane " + (tabType == 0 ? 'active' : '')}>
                          <InrWithdrawHistory getInrWithlist={getInrWithlist} />
                        </div>
                        <div className={"tab-pane " + (tabType == 1 ? 'active' : '')}>
                          <UsdtWithdrawHistory getUsdtWithlist={getUsdtWithlist} />
                        </div>
                        <div className={"tab-pane " + (tabType == 2 ? 'active' : '')}>
                          <IfvWithdrawHistory getIfvWithlist={getIfvWithlist} />
                        </div>
                      </div>
                    </div>
                    <div className={"tab-pane " + (fdType == 1 ? "active" : "")}>
                      <div className='row'>
                        <div className='col-md-7'>
                          <ul className="nav nav-tabs wallet-tab tsm mb-4" role="tablist">
                            <li className="nav-item">
                              <a className={"nav-link cursor-pointer " + (tabType == 0 ? 'active' : '')} data-bs-toggle="tab" onClick={() => { setTabType(0); get_inr_dep_history() }}><span>INR Deposit History</span></a>
                            </li>
                            <li className="nav-item">
                              <a className={"nav-link cursor-pointer " + (tabType == 1 ? 'active' : '')} data-bs-toggle="tab" onClick={() => { setTabType(1); get_usdt_dep_history() }}><span>USDT Deposit History</span></a>
                            </li>
                            <li className="nav-item">
                              <a className={"nav-link cursor-pointer " + (tabType == 2 ? 'active' : '')} data-bs-toggle="tab" onClick={() => { setTabType(2); get_ifv_dep_history() }}><span>IFV Deposit History</span></a>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="tab-content">
                        <div className={"tab-pane " + (tabType == 0 ? 'active' : '')}>
                          <InrDepositHistory getInrDeplist={getInrDeplist} />
                        </div>
                        <div className={"tab-pane " + (tabType == 1 ? 'active' : '')}>
                          <UsdtDepositHistory getUsdtDeplist={getUsdtDeplist} />
                        </div>
                        <div className={"tab-pane " + (tabType == 2 ? 'active' : '')}>
                          <IfvDepositHistory getIfvDeplist={getIfvDeplist} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <AddWhitelistAddress showMdl={addWltMdl} setShowMdl={setAddWltMdl} userData={userData} />

    </>
  );
}
