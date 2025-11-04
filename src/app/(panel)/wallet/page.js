"use client"
import { useState,useContext, useEffect} from "react"
import { toast,Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import copy from 'copy-text-to-clipboard';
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

import Link from "next/link";
import UsdtWithdrawRequest from "@/components/user/withdraw/UsdtWithdrawRequest";
import IfvWithdrawRequest from "@/components/user/withdraw/IfvWithdrawRequest";

export default function Wallet() {
    const {setPageLoader,setIsLogout,authData,setAuthData} = useContext(ContextData)
    const [showMdl,setShowMdl] = useState(false)
    const [tabType,setTabType] = useState(0)
    const [fdType,setFdType] = useState(0)
    const [depCoin,setDepCoin] = useState()
    const [walletData,setWalletData] = useState()
    const [whiteAddressList,setWhiteAddressList] = useState([])
    const [bankData,setBankData] = useState([])
    const [marketPrice,setMarketPrice] = useState({usdt:0,ifv:0})
    const [userData,setUserData] =useState()
    const [addWltMdl,setAddWltMdl] = useState(false)
    
    const getWalletData = async() =>{
        let authTkn = getAuth()
        let response = await fetch(`${process.env.API_URL}get-wallet-data`,{
            method:"POST",
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body: JSON.stringify({
                a:1
            })
          })
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                toast.error(response.message)
            }
        }else{
            
            setPageLoader(false)
            response = await response.json()
            console.log({authData})
            setUserData({username:authData?.username, mobile:response?.data?.userMobile})
            setWalletData({depositPrimaryAdd:response?.data?.depositPrimaryAdd,
                usdtWithFee:response?.data?.usdtWithFee,
                usdtWithRule:response?.data?.usdtWithRule,
                minIfvWithAmt:response?.data?.minIfvWithAmt,
                ifvWithFee:response?.data?.ifvWithFee,
                ifvUsdtPrice:response?.data?.ifvUsdtPrice,
                ifvWithRule:response?.data?.ifvWithRule
            })
            setBankData(response?.data?.bankData)
            setMarketPrice({usdt:response?.data?.askpriceInr,ifv:response?.data?.ifvInrPrice})
            
        }
    }
    useEffect(()=>{
        getWalletData()
        get_inr_with_history()
    },[authData?.username])
    const [isDeposit,setisDeposit] = useState(false)
    const getWhiteListAddress = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-whitelist-address", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			a:1
		  })
		});
	   
		if(response.status == 200){
		    response = await response.json()
		    setWhiteAddressList(response.data)
            setisDeposit(response?.data?.findIndex((d=>d.isDepositPrimary == 1)) >= 0 ? true : false)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	}
    useEffect(()=>{
        getWhiteListAddress()
    },[])
    const copyAddress = () =>{
        copy(process.env.MOTHER_WALLET)
        toast.success("Address copied")
    }
    const [getInrDeplist,setGetInrDeplist] = useState(false)
    const get_inr_dep_history = async() =>{
        setGetInrDeplist(true)
        setTimeout(()=>{
            setGetInrDeplist(false)
        },1000)
    }
    const [getUsdtDeplist,setGetUsdtDeplist] = useState(false)
    const get_usdt_dep_history = async() =>{
        setGetUsdtDeplist(true)
        setTimeout(()=>{
            setGetUsdtDeplist(false)
        },1000)
    }
    const [getIfvDeplist,setGetIfvDeplist] = useState(false)
    const get_ifv_dep_history = async() =>{
        setGetIfvDeplist(true)
        setTimeout(()=>{
            setGetIfvDeplist(false)
        },1000)
    }
    const [getIfvWithlist,setGetIfvWithlist] = useState(false)
    const get_ifv_with_history = async() =>{
        setGetIfvWithlist(true)
        setTimeout(()=>{
            setGetIfvWithlist(false)
        },1000)
    }
    const [getUsdtWithlist,setGetUsdtWithlist] = useState(false)
    const get_usdt_with_history = async() =>{
        setGetUsdtWithlist(true)
        setTimeout(()=>{
            setGetUsdtWithlist(false)
        },1000)
    }
    const [getInrWithlist,setGetInrWithlist] = useState(false)
    const get_inr_with_history = async() =>{
        setGetInrWithlist(true)
        setTimeout(()=>{
            setGetInrWithlist(false)
        },1000)
    }
    const [withPinSt,setWithPinSt] = useState(false)
    useEffect(()=>{
        if(authData?.isSetWithPin){
            setWithPinSt(authData?.isSetWithPin)
        }else{
            setWithPinSt(false)
        }
    },[authData])
    useEffect(()=>{
        setTimeout(()=>{
            $('[data-toggle="tooltip"]').tooltip()
        },[100])
    },[])
    const [balInter,setBalInter] = useState()
    const [newBal,setNewBal] = useState()
    useEffect(()=>{
       if(newBal){
        //console.log(newBal)
        //console.log("a--.",authData)
        setAuthData({...authData,balance:newBal})
       }
    },[newBal])
    const getNewBal = async() =>{
        let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-user-bal", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			a:1
		  })
		});
	   
		if(response.status == 200){
		    response = await response.json()
            if(response?.data?.balance){
                setNewBal(response?.data?.balance)
            }
            
		}else{
            //console.log("balInter",balInter)
		   if(balInter){
             clearInterval(balInter)
           }
		}
    }
    useEffect(()=>{
        if(authData){
        let b = setInterval(()=>{
           
            getNewBal()
        },15000)
        setBalInter(b)
        return () => {(b) ? clearInterval(balInter) : '' }
        }
    },[authData])
    return (
		<>
		 
        <div className='mainPage wow fadeIn' data-wow-duration="1s">
			<div className="container">
			    <div className="form-head mb-3 d-flex flex-wrap align-items-center wow fadeInDown" data-wow-delay="0.2s">
					<h3 className="font-w600 title mb-2 me-auto">Wallet Balances</h3>
				</div>
				<div className="row">
                    <div className="col-md-6 mb-3 col-xl-4 wow fadeInUp" data-wow-delay="0.3s">
						<div className="card h-100">
                            <div className="card-body">
                                <div className="row">
                                    <h5 className="mb-4 wh4"><span className="text-grediant">Total Portfolio Value</span> <i className="ml-11 fa fa-info-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="This is the current value of your total portfolio, e.i. The value of your crypto holding plus the INR balance in your wallet."></i></h5>
                                    <h5 className="wow pulse" data-wow-iteration="infinite" data-wow-duration="3s" data-wow-delay="0.5s">₹{formatCurrency(authData?.balance.portfolio)}</h5>
                                </div>
                            </div>
						</div>
					</div>
                    <div className="col-md-6 mb-3 col-xl-4 wow fadeInUp" data-wow-delay="0.4s">
						<div className="card h-100">
                            <div className="card-body d-flex flex-column">
                                <div className="row">
                                    <h5 className="mb-3 wh4"><span className="text-grediant">Whitelist Crypto Address</span> <i className="ml-11 fa fa-info-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Whitelisting owned crypto wallet addresses is a security practice that verifies your transactions and ownership, after that you are able to deposit assets."></i></h5>                                    
                                </div>
                                <div className="mt-auto wow fadeInUp" data-wow-delay="0.6s">
                                    <button 
                                        className="btn-primary-grediant btn-sm wow bounceIn" 
                                        data-wow-delay="1s"
                                        data-wow-iteration="1"
                                        onClick={()=>{setAddWltMdl(true)}}
                                    >
                                        <i className="fa fa-plus-circle me-2"></i>Add Wallet Address
                                    </button>
                                </div>
                            </div>
						</div>
					</div>
                    <div className="col-md-6 mb-3 col-xl-4 wow fadeInUp" data-wow-delay="0.5s">
						<div className="card">
                            <div className="card-body">
                                <div className="row">
                                    <h5 className="mb-4 wh4"><span className="text-grediant">Market Price</span></h5>                                    
                                </div>
                                <div className="row">
                                    <div className="col-6 border-right-warning wow fadeInLeft" data-wow-delay="0.6s">
                                        <p className="mb-0 text-right">
                                            <span className="font-17 font-w600 text-white">USDT: </span>
                                            <span className="font-17 font-w600 text-info">₹{marketPrice?.usdt || 0}</span>
                                        </p>
                                    </div>
                                    <div className="col-6 wow fadeInRight" data-wow-delay="0.6s">
                                        <p className="mb-0 text-left">
                                            <span className="font-17 font-w600 text-white">IFV: </span>
                                            <span className="font-17 font-w600 text-info">₹{marketPrice?.ifv || 0}</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
						</div>
					</div>
				</div>
                <div className="row">
                    <div className="col-xl-4 mb-3 col-md-6 wow fadeInUp" data-wow-delay="0.4s">
						<div className="card">
                            <div className="card-body">
                                <div className="row">
                                    <h5 className="mb-3 wh4"><i className="fa fa-wallet mr-2"></i><span className="text-purple-light">INR Balance</span> <span className="float-end">₹{formatCurrency(authData?.balance.INR)}</span></h5>
                                </div>
                                <div className="col-md-12  text-center">
                                    <InrWithdrawRequest bankData={bankData} isWithPinSet={withPinSt} refreshWithHis = {()=>get_inr_with_history()}/>
                                    <InrDepositRequest bankData={bankData} getInrdepData={()=>get_inr_dep_history()}/>
                                </div>
                            </div>
						</div>
					</div>
                    <div className="col-xl-4 mb-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
						<div className="card">
                            <div className="card-body">
                                <div className="row">
                                    <h5 className="mb-3 wh4"><i className="fa fa-wallet mr-2"></i><span className="text-purple-light">USDT Balance</span> <span className="float-end">{formatCurrency(authData?.balance.USDT)} USDT</span></h5>
                                </div>
                                <div className="col-md-12  text-center">
                                    <UsdtWithdrawRequest withFee = {walletData?.usdtWithFee} usdtWithRule = {walletData?.usdtWithRule} whiteAddressList={whiteAddressList} isWithPinSet={withPinSt} refreshWithHis = {()=>get_usdt_with_history()}/>
                                    <button className="btn-sm btn-blue ml-11" disabled={!isDeposit} onClick={()=>{setDepCoin('USDT');setShowMdl(isDeposit ? true : false)}}>Deposit USDT</button>
                                </div>
                            </div>
						</div>
					</div>
                    <div className="col-xl-4 mb-3 col-md-6 wow fadeInUp" data-wow-delay="0.6s">
						<div className="card">
                            <div className="card-body">
                                <div className="row">
                                    <h5 className="mb-3 wh4"><i className="fa fa-wallet mr-2"></i><span className="text-purple-light">IFV Balance</span> <span className="float-end">{formatCurrency(authData?.balance.IFV)} IFV</span></h5>
                                </div>
                                <div className="col-md-12  text-center">
                                <IfvWithdrawRequest withFee = {walletData?.ifvWithFee} ifvUsdtPrice={walletData?.ifvUsdtPrice} ifvWithRule={walletData?.ifvWithRule} whiteAddressList={whiteAddressList} isWithPinSet={withPinSt} refreshWithHis = {()=>get_ifv_with_history()}/>
                                    <button className="btn-sm btn-blue ml-11" disabled={!isDeposit} onClick={()=>{setDepCoin('IFV');setShowMdl(isDeposit ? true : false)}}>Deposit IFV</button>
                                </div>
                            </div>
						</div>
					</div>
                </div>
                <div className="col-md-12 wow fadeInUp" data-wow-delay="0.7s">
                    <div className="card">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="col-md-12">
                                        <div className="row pb-4">
                                            <div className={"col-5 col-md-4 col-sm-5 fdboxtab ml-auto "+(fdType== 0 ? 'fdboxtab-active' : '')+" mr-2"} onClick={()=>{setFdType(0);setTabType(0);get_inr_with_history()}}>
                                                <div><span className="text-grediant">Withdraw History</span></div>
                                            </div>
                                            <div className={"col-5 col-md-4 col-sm-5 fdboxtab  "+(fdType == 1 ? 'fdboxtab-active' : '')+" mr-auto ml-2"} onClick={()=>{setFdType(1);setTabType(0);get_inr_dep_history()}}>
                                                <div><span className="text-grediant">Deposit History</span></div>
                                            </div>
                                        </div>
                                    </div>
                                    {fdType == 0 ?
                                        <div className="col-lg-12">
                                            <ul className="nav nav-tabs tsm mb-4 m-auto align-content-center justify-content-center" role="tablist">
                                                <li className="nav-item">
                                                    <a className={"nav-link cursor-pointer "+(tabType == 0 ? 'active' : '')} onClick={()=>{setTabType(0);get_inr_with_history()}} data-toggle="tab"><span>INR Withdraw History</span></a>
                                                </li>
                                                <li className="nav-item">
                                                    <a className={"nav-link cursor-pointer "+(tabType == 1 ? 'active' : '')} onClick={()=>{setTabType(1);get_usdt_with_history()}} data-toggle="tab"><span>USDT Withdraw History</span></a>
                                                </li>
                                                <li className="nav-item">
                                                    <a className={"nav-link cursor-pointer "+(tabType == 2 ? 'active' : '')} onClick={()=>{setTabType(2);get_ifv_with_history()}} data-toggle="tab"><span>IFV Withdraw History</span></a>
                                                </li>
                                            </ul>
                                            <div className="tab-content">
                                            <div className={"container-fluid  tab-pane"+(tabType == 0 ? 'active' : '')}>
                                                    <InrWithdrawHistory getInrWithlist={getInrWithlist}/>
                                                </div>
                                                <div className={"container-fluid   tab-pane"+(tabType == 1 ? 'active' : '')}>
                                                    <UsdtWithdrawHistory getUsdtWithlist={getUsdtWithlist}/>
                                                </div>
                                                <div className={"container-fluid   tab-pane"+(tabType == 2 ? 'active' : '')}>
                                                    <IfvWithdrawHistory getIfvWithlist={getIfvWithlist}/>
                                                </div>
                                            </div>
                                        </div>
                                    : 
                                        <div className="col-lg-12 wow fadeInUp" data-wow-delay="0.3s">
                                            <ul className="nav nav-tabs tsm mb-4 m-auto align-content-center justify-content-center wow fadeIn" data-wow-delay="0.4s" role="tablist">
                                                <li className="nav-item wow fadeInUp" data-wow-delay="0.3s">
                                                    <a className={"nav-link cursor-pointer "+(tabType == 0 ? 'active animated pulse' : '')} onClick={()=>{setTabType(0);get_inr_dep_history()}} data-toggle="tab">
                                                        <span className="d-inline-block">INR Deposit History</span>
                                                    </a>
                                                </li>
                                                <li className="nav-item wow fadeInUp" data-wow-delay="0.4s">
                                                    <a className={"nav-link cursor-pointer "+(tabType == 1 ? 'active animated pulse' : '')} onClick={()=>{setTabType(1);get_usdt_dep_history()}} data-toggle="tab">
                                                        <span className="d-inline-block">USDT Deposit History</span>
                                                    </a>
                                                </li>
                                                <li className="nav-item wow fadeInUp" data-wow-delay="0.5s">
                                                    <a className={"nav-link cursor-pointer "+(tabType == 2 ? 'active animated pulse' : '')} onClick={()=>{setTabType(2);get_ifv_dep_history()}} data-toggle="tab">
                                                        <span className="d-inline-block">IFV Deposit History</span>
                                                    </a>
                                                </li>
                                            </ul>
                                            <div className="tab-content">
                                                <div className={"container-fluid mb-4 tab-pane wow fadeIn"+(tabType == 0 ? ' active animated fadeIn' : '')} data-wow-delay="0.6s">
                                                    <InrDepositHistory getInrDeplist={getInrDeplist}/>
                                                </div>
                                                <div className={"container-fluid mb-4 tab-pane wow fadeIn"+(tabType == 1 ? ' active animated fadeIn' : '')} data-wow-delay="0.7s">
                                                    <UsdtDepositHistory getUsdtDeplist={getUsdtDeplist}/>
                                                </div>
                                                <div className={"container-fluid mb-4 tab-pane wow fadeIn"+(tabType == 2 ? ' active animated fadeIn' : '')} data-wow-delay="0.8s">
                                                    <IfvDepositHistory getIfvDeplist={getIfvDeplist}/>
                                                </div>
                                            </div>
                                        </div>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
			</div>
		</div>
        <Modal show={showMdl} className="cusmdl wow zoomIn" centered backdrop="static" onHide={()=>setShowMdl(false)}>
			<Modal.Header>
			    <div className="text-center">
                    <h6 className="mb-0  -50">{authData?.kycStatus!=1 ? <span className="text-warning"><i className="fa fa-info-circle"></i> Complete Your KYC first <a href="/kyc"><b className="text-warning">Click Here</b></a></span> : "BEP20"}</h6>

			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
               <div className={"col-md-12 "}>
                    {authData?.kycStatus!=1 ? 
                        <div className="withoverlay"></div>
                    : ''}
                    <div className={"row "+(authData?.kycStatus!=1 ? "withopecity" : "")}>
                        <div className="col-md-12">
                            <p className="mb-1 deposit-warning">
                                <span className="text-warning">
                                    {walletData?.depositPrimaryAdd!='' ? <>Please ensure to select Binance Smart Chain (BEP20) network at your whitelisted <span className="text-green">{walletData?.depositPrimaryAdd?.substr(0,8)+'.....'+walletData?.depositPrimaryAdd?.substr(-6)}</span> deposit wallet address.</> : <>Please select your Primary wallet address <Link href="/profile"><b className="text-warning">Click Here</b></Link></>}
                                </span>
                            </p>
                        </div>
                        <div className="col-md-12 mt-2">
                            <label className="mb-1">DESTINATION ADDRESS</label>
                            <span className="form-control d-flex w-100 align-items-center"><span className="dep-padd text-success">{process.env.MOTHER_WALLET}</span><span className="dep-cpy"><i className="fa fa-copy cursor-pointer text-success" onClick={()=>copyAddress()}></i></span></span>
                        </div>
                        <div className="col-md-12 mt-2">
                            <label className="mb-1">CONFIRMATION</label>
                            <p className="mb-0">1 network confirmation(s)</p>
                        </div>
                        <div className="col-md-12 mt-3">
                            <h6 className="text-danger"><i className="fa fa-info-circle"></i> Disclaimer </h6>
                            <ul>
                                <li className="mb-1">{walletData?.depositPrimaryAdd!='' ? <>Please ensure to select <b>Binance Smart Chain (BEP20)</b> network at your whitelisted <b>{walletData?.depositPrimaryAdd ? walletData?.depositPrimaryAdd?.substr(0,8)+'.....'+walletData?.depositPrimaryAdd?.substr(-6) : ''}</b> deposit wallet address </> : <>Please select your Primary wallet address <Link href="/profile"><b className="text-warning">Click Here</b></Link></>}</li>
                                <li className="mb-1">If you don&apos;t <b>Deposit from</b> the whitelisted address to <b>{process.env.MOTHER_WALLET?.substr(0,8)+'.....'+process.env.MOTHER_WALLET?.substr(-6)}</b>, the deposit may not be recognized.</li>
                                <li className="mb-1">Send only using the  <b>Binance Smart Chain (BEP20)</b> network. Using any other network will result in loss of funds.</li>
                                <li className="mb-1">Deposit only <b>{depCoin}</b> to this deposit address. Depositing any other asset will result in a loss of funds.</li>
                            </ul>
                        </div>
				    </div>
                </div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
				<button className="btn-blue" onClick={()=>setShowMdl(false)}>
                    Close
				</button>
			</Modal.Footer>
        </Modal>

        <AddWhitelistAddress showMdl={addWltMdl} setShowMdl={setAddWltMdl} userData={userData}  />
       
        </>	 
    )
}