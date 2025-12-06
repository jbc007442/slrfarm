"use client"
import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import {getAuth, toFloat} from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import Modal from 'react-bootstrap/Modal';
import Myfriendlist from "@/components/referral/Myfriendlist";
import Levelfriendlist from "@/components/referral/Levelfriendlist";

import copy from 'copy-text-to-clipboard';
import MyPassiveEarning from "@/components/referral/MyPassiveEarning";
import MyActiveEarning from "@/components/referral/MyActiveEarning";
import SwappingList from "@/components/referral/SwappingList";
import LpLiquidityList from "@/components/referral/LpLiquidityList";
import FarmActivationList from "@/components/referral/FarmActivationList";
import IfvHolding from "@/components/referral/IfvHolding";
import VlpHolding from "@/components/referral/VlpHolding";
import HarvestHis from "@/components/referral/HarvestHis";
import LpFarming from "@/components/referral/LpFarming";
import Link from "next/link";
import Image from "next/image"
export default function Referral() {
        const [tabType, setTabType] = useState(0);  
        const {setPageLoader,setIsLogout,authData,setAuthData } = useContext(ContextData)
        const [teamFarmActiveAmt,setTeamFarmActiveAmt] = useState(0)
        const [referralCode,setReferralCode] = useState('')
        const [fdData,setFdData] = useState({total:0,active:0})
        const [fdType,setFdType] = useState(0)
        const [earningAmt,setEarningAmt] = useState(0)
        const [refLoader,setRefLoader] = useState(true)
        const [earnStatus,setEarnStatus] = useState(true)
        const [activeTimer,setActiveTimer] = useState('')
        const [intVer,setIntVer] = useState()
	    const [showPromoMdl,setShowPromoMdl] = useState(false)

        function updateRemainingTime(endTimeInSeconds) {
            var currentTimeInSeconds = Math.floor(Date.now() / 1000);
            var timeDifferenceInSeconds = endTimeInSeconds - currentTimeInSeconds;
            if (timeDifferenceInSeconds <= 0) {
                if(intVer){
                    clearInterval(intVer);
                }
                setActiveTimer('')
                setEarnStatus(0)
            } else {
                var days = Math.floor(timeDifferenceInSeconds / (3600 * 24));
                var hours = Math.floor((timeDifferenceInSeconds % (3600 * 24)) / 3600);
                var minutes = Math.floor((timeDifferenceInSeconds % 3600) / 60);
                var remainingSeconds = timeDifferenceInSeconds % 60;
                setActiveTimer((days > 9 ? days : '0'+days) + "D : " + (hours > 9 ? hours : '0'+hours) + "H : " + (minutes > 9 ? minutes : '0'+minutes) + "M : " + (remainingSeconds > 9 ? remainingSeconds : '0'+remainingSeconds) + "S");

            }
        }
        const get_referraldata = async() =>{
            setPageLoader(false)
            let authTkn = getAuth()
            let response = await fetch(process.env.API_URL+"get-referral-data", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                a:1
            })
            });
            
            if(response.status == 200){
                response = await response.json()
                setReferralCode(response.data.referralCode)
                setEarnStatus(response?.data?.farmStatus || 0)
                setEarningAmt(response?.data?.earningAmt)
                setTeamFarmActiveAmt(response.data?.teamFarmActiveAmt || 0)
                setFdData({total:response?.data?.getAllFd || 0,active:response?.data?.getTotalActiveFd || 0})
                if(response?.data?.farmStatusExpiredOn > 0){
                    updateRemainingTime(response?.data?.farmStatusExpiredOn)
                    if(intVer){
                        clearInterval(intVer);
                    }
                    let intervalId = setInterval(()=>{
                        updateRemainingTime(response?.data?.farmStatusExpiredOn)
                    },[1000]);
                    setIntVer(intervalId)
                }else{
                    setActiveTimer('')
                }
                setRefLoader(false)
            }else{
                response = await response.json()
                if(response.message == 'Unauthorized'){
                    setIsLogout(true)
                }
            }
        }
        useEffect(()=>{
            setShowPromoMdl(true)
            get_referraldata()
        },[])
        const [getSwaplist,setGetSwaplist] = useState(false)
        const get_swap_history = async() =>{
            setGetSwaplist(true)
            setTimeout(()=>{
                setGetSwaplist(false)
            },[1000])
        }
        const [getVlpEarn,setGetVlpEarn] = useState(false)
        const get_vlpearn_history = async() =>{
            setGetVlpEarn(true)
            setTimeout(()=>{
                setGetVlpEarn(false)
            },[1000])
        }
        const [getEarnInr,setGetEarnInr] = useState(false)
        const get_earninr_history = async() =>{
            setGetEarnInr(true)
            setTimeout(()=>{
                setGetEarnInr(false)
            },[1000])
        }
        const [lpFarming,setLpFarming] = useState(false)
        const get_lpfarming_history = async() =>{
            setLpFarming(true)
            setTimeout(()=>{
                setLpFarming(false)
            },[1000])
        }
        const [getHoldIfv,setGetHoldIfv] = useState(false)
        const get_hold_ifv_reward_history = async(p) =>{
            setGetHoldIfv(true)
            setTimeout(()=>{
                setGetHoldIfv(false)
            },[1000])
        }
        const [getHoldVlp,setGetHoldVlp] = useState(false)
        const get_hold_vlp_reward_history = async(p) =>{
            setGetHoldVlp(true)
            setTimeout(()=>{
                setGetHoldVlp(false)
            },[1000])
        }
        const [harvestTeamRewardLoader,setHarvestTeamRewardLoader] = useState()
        const [harMdl,setHarMdl] = useState(false)
        const [harvestDetail,setHarvestDetail] = useState({totalAmt:0,serviceFee:0,tds:0,remainAmt:0})
        const handleHarMdl = (t) =>{
            if(t == 1 && parseFloat(teamFarmActiveAmt) < parseFloat(process.env.MINIMUM_HARVEST_AMOUNT)){
                toast.error(`You can harvest minimum ₹${process.env.MINIMUM_HARVEST_AMOUNT}`)
                return false
            }
            setHarMdl(t == 1 ? true : false)
            setHarvestTeamRewardLoader(false)
            let service = toFloat((teamFarmActiveAmt * 15) / 100)
            let afterFeeAmt = toFloat(teamFarmActiveAmt - service)
		    let tds = toFloat((afterFeeAmt * 5) / 100)
            let remainAmt = toFloat(afterFeeAmt - tds)
          
            if(t == 1){
            setHarvestDetail({totalAmt:teamFarmActiveAmt,serviceFee:service,tds,remainAmt})
            }else{
                setHarvestDetail({totalAmt:0,serviceFee:0,tds:0,remainAmt:0})
            }
        }
        const harvestTeamrewardAmt = async() =>{
            if(harvestTeamRewardLoader || !teamFarmActiveAmt){
                return false
            }
            if(parseFloat(teamFarmActiveAmt) < parseFloat(process.env.MINIMUM_HARVEST_AMOUNT)){
                toast.error(`You can harvest minimum ₹${process.env.MINIMUM_HARVEST_AMOUNT}`)
                return false
            }
            let authTkn = getAuth()
            setHarvestTeamRewardLoader(true)
            let response = await fetch(process.env.API_URL+"harvest-team-farmactive-reward", {
                method: 'POST',
                headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                body:JSON.stringify({
                    a:1
                })
                });
                if(response.status == 200){
                    response = await response.json()
                    get_referraldata()
                    setHarvestTeamRewardLoader(false)
                    setAuthData({...authData,balance:{...authData.balance,INR:response?.inrBal}})
                    handleHarMdl(0)
                    toast.success(response.message)
                }else{
                    response = await response.json()
                    if(response.message == 'Unauthorized'){
                        setIsLogout(true)
                    }else{
                        setHarvestTeamRewardLoader(false)
                        toast.error(response.message)
                    }
                }
                
        }
        const [getHarList,setGetHarList] = useState(false)
        const get_harvest_history = async() =>{
            setGetHarList(true)
            setTimeout(()=>{
                setGetHarList(false)
            },[1000])
        }
    
    return (
		<>
		<div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Refferral</p>
            </div>
          </div>
            <div className="row">
              <div className="col-md-12 mb-4">
                  <div className="card">
                      <div className="row">
                        <div className="col-md-3 text-center mimage">
                              <img alt="referral" src="/assets/images/referral.png"/>
                          </div>
                          <div className="col-md-9 align-items-center">
                                <div>
                                    <p className="referral-title mb-0"><span className="text-primary">Invite your friends.</span> Earn passive and active income together</p>
                                    <p className="mt-2 mb-0 referral-subtitle">Multi-type referral program Invite your friends & earn an active income of up to 70% as a reward every time with a flexible stake & premium farm</p>
                                    <p className="mt-4 mb-0 d-flex">
                                        {authData?.kycStatus==1 ? <>
                                        <span className="reflinkbox">
                                            <span className="reflink">Referral Link : {process.env.BASE_URL+"auth/register?ref="+referralCode}</span>
                                        </span>
                                        <button className="btn-dark-orange ref-copy-btn" onClick={() => {
                                                                          copy(process.env.BASE_URL+"auth/register?ref="+referralCode);
                                                                          toast.success("Referral Link Copied");
                                                                        }}><i className="fa fa-copy"></i> Copy</button>
                                        </> : <Link href="/kyc" className="text-custom font-14 font-w600"><span className="btn btn-twitter btn-sm">Verify KYC to get your refer link</span></Link>}
                                    </p>
                                </div>
                          </div>
                          <div className="col-md-3 text-center dimage">
                              <Image alt="referral" width={210} height={140} src="/assets/images/referral.png"/>
                          </div>
                      </div>
                  </div>
              </div>
            </div>
            <div className="row">
                <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                    <div className="card">
                        <div className="card-body text-center ai-icon  text-primary">
                        {refLoader ? 
                                <div className="preDataLoader h-100"><i className="fa fa-spin spinner-border"></i></div>
                            :<>
                            <h3 className="d-flex align-items-center justify-content-center"><img className="w-30px mx-1" src={"/assets/user/images/INR.png"}/> {teamFarmActiveAmt} INR</h3>
                            <h4 className="my-2 mt-3 wh4">To Team Farm Activation</h4>
                            <div className="col-md-12 mt-3">
                                <button className="income-harvest-btn py-2 px-5" disabled={harvestTeamRewardLoader || teamFarmActiveAmt == 0} onClick={()=>{!harvestTeamRewardLoader || teamFarmActiveAmt ? handleHarMdl(1) : ''}}>Harvest</button>
                            </div></>}				
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                                <div className="card">
                        <div className="card-body">
                                <div className="mb-4 "><h4 className="wh4">My Referral Friends</h4></div>
                                {refLoader ? 
                                <div className="preDataLoader"><i className="fa fa-spin spinner-border"></i></div>
                            :
                            <div className="row text-center">
                                <div className="col-6">
                                    <div className="bgl-dark rounded p-3">
                                        <h4 className="mb-0"><i className="fa fa-user-friends px-2"></i>{fdData?.total}</h4>
                                        <small>Total</small>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="bgl-success rounded p-3">
                                        <h4 className="mb-0 text-success"><i className="fa fa-user-friends px-2"></i>{fdData?.active}</h4>
                                        <small>Active</small>
                                    </div>
                                </div>
                            </div>}
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                    <div className="widget-stat card">
                        <div className="card-body p-4">
                            <div className="mb-1"><h4 className="wh4">IFV Balance</h4></div>
                            {refLoader ? 
                                <div className="preDataLoader"><i className="fa fa-spin spinner-border"></i></div>
                            :
                            <><div className="ai-icon media border-bottom pb-2 mt-3">
                                <span className="bgl-success infvbal-span me-3 text-success">
                                    <span><i className="fa fa-wallet"></i></span>
                                </span>
                                <div className="media-body">
                                    <p className="mb-1 text-success font-13">MAIN Balance</p>
                                    <h5 className="mb-0">{authData?.balance?.IFV} IFV</h5>
                                </div>
                            </div>
                            <div className="ai-icon media mt-2">
                                <span className="bgl-warning infvbal-span me-3 text-warning">
                                    <span><i className="fa fa-wallet"></i></span>
                                </span>
                                <div className="media-body">
                                    <p className="mb-1 text-warning font-13">PROMO Balance</p>
                                    <h5 className="mb-0">{authData?.balance?.PROMOIFV} IFV</h5>
                                </div>
                            </div>
                            </>}
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                    <div className="widget-stat card">
                        <div className="card-body p-4">
                        <div className="mb-1">
                            <div className="row">
                                    <div className="col-md-5 col-sm-6 col-6">
                                        <h4 className="wh4 mb-0">Earned</h4>
                                    </div>
                                    <div className="col-md-7 col-sm-6 col-6 text-right">
                                    <h5 className={(earnStatus == 1 ? "text-success" : "text-danger")+" mb-0 d-flex align-items-center justify-content-end"}><i className="fa spinner-grow mx-1"></i> {earnStatus == 1 ? "Active" : "Inactive"}</h5>
                                    </div>
                                    {activeTimer ? <div className="col-md-12 text-right"><small className="text-info"><b>{activeTimer}</b></small></div> : ''}

                            </div>
                            
                        </div>
                        {refLoader ? 
                                <div className="preDataLoader"><i className="fa fa-spin spinner-border"></i></div>
                            :
                                <div className="media">
                                    <div className="media-body text-black">
                                        <p className="mb-1 font-13 refthide">Total Earned</p>
                                        <h6 className="text-primary"><img className="w-30px mx-1" src="/assets/user/images/INR.png"/>{earningAmt} INR</h6>
                                        <div className="progress mb-2">
                                        <div className="progress-bar progress-animated bg-success" style={{"width":"50%"}}></div>
                                        </div>
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="card">
                        <MyPassiveEarning getEarned = {()=>get_referraldata()}/>
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="card">
                        <MyActiveEarning/>
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="card">
                        <div className="card-body">
                            <div className="mb-4"><h3>Refer Friends List</h3></div>
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="fribox">
                                        <div className="col-md-12">
                                            <div className="row pb-4">
                                                <div className={"col-5 col-md-3 col-sm-5 col-xl-2 fdboxtab ml-auto "+(fdType== 0 ? 'fdboxtab-active' : '')+" mr-2"} onClick={()=>setFdType(0)}>
                                                    <div><span>My Friends</span></div>
                                                </div>
                                                <div className={"col-5 col-md-3 col-sm-5 col-xl-2 fdboxtab  "+(fdType == 1 ? 'fdboxtab-active' : '')+" mr-auto ml-2"} onClick={()=>setFdType(1)}>
                                                    <div><span>Level Friends</span></div>
                                                </div>
                                            </div>
                                        </div>
                                        {fdType == 0 ? <Myfriendlist /> : <Levelfriendlist/> }
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="card">
                        <div className="card-body">
                            <div className="mb-4"><h3>Earning History</h3></div>
                            <div className="row">
                                <div className="col-lg-12">
                                    <ul className="nav nav-tabs tsm" role="tablist">
                                        <li className="nav-item">
                                            <a className={"nav-link nvsm cursor-pointer "+(tabType == 0 ? 'active' : '')} onClick={()=>{setTabType(0);get_swap_history()}} data-toggle="tab"><span className="text-black">Swapping</span></a>
                                        </li>
                                        <li className="nav-item">
                                            <a className={"nav-link nvsm cursor-pointer "+(tabType == 1 ? 'active' : '')} onClick={()=>{setTabType(1);get_vlpearn_history()}} data-toggle="tab"><span className="text-black">LP Liquidity</span></a>
                                        </li>
                                        
                                        <li className="nav-item">
                                            <a className={"nav-link nvsm cursor-pointer "+(tabType == 3 ? 'active' : '')} onClick={()=>{setTabType(3);get_hold_ifv_reward_history()}} data-toggle="tab"><span className="text-black">IFV Holding</span></a>
                                        </li>
                                        <li className="nav-item">
                                            <a className={"nav-link nvsm cursor-pointer "+(tabType == 4 ? 'active' : '')} onClick={()=>{setTabType(4);get_hold_vlp_reward_history()}} data-toggle="tab"><span className="text-black">VLP Holding</span></a>
                                        </li>
                                        <li className="nav-item">
                                            <a className={"nav-link nvsm cursor-pointer "+(tabType == 2 ? 'active' : '')} onClick={()=>{setTabType(2);get_earninr_history()}} data-toggle="tab"><span className="text-black">Farm Activation</span></a>
                                        </li>
                                        <li className="nav-item">
                                            <a className={"nav-link nvsm cursor-pointer "+(tabType == 6 ? 'active' : '')} onClick={()=>{setTabType(6);get_lpfarming_history()}} data-toggle="tab"><span className="text-black">LP Farming</span></a>
                                        </li>
                                        <li className="nav-item">
                                            <a className={"nav-link nvsm cursor-pointer "+(tabType == 5 ? 'active' : '')} onClick={()=>{setTabType(5);get_harvest_history()}} data-toggle="tab"><span className="text-black">Harvest History</span></a>
                                        </li>
                                    </ul>
                                    <div className="tab-content">
                                        <div className={"container-fluid  mb-4 tab-pane"+(tabType == 0 ? 'active' : '')}>
                                            <SwappingList getSwaplist={getSwaplist}/>
                                        </div>
                                        <div className={"container-fluid mb-4 tab-pane "+(tabType == 1 ? 'active' : '')}>
                                            <LpLiquidityList getVlpEarn={getVlpEarn}/>
                                        </div>
                                        <div className={"container-fluid tab-pane mb-4 "+(tabType == 2 ? 'active' : '')}>
                                            <FarmActivationList getEarnInr={getEarnInr}/>
                                        </div>
                                        <div className={"container-fluid tab-pane mb-4 "+(tabType == 3 ? 'active' : '')}>
                                            <IfvHolding getHoldIfv={getHoldIfv}/>
                                        </div>
                                        <div className={"container-fluid tab-pane mb-4 "+(tabType == 4 ? 'active' : '')}>
                                            <VlpHolding getHoldVlp={getHoldVlp}/>
                                        </div>
                                        <div className={"container-fluid tab-pane mb-4 "+(tabType == 6 ? 'active' : '')}>
                                            <LpFarming lpFarming={lpFarming}/>
                                        </div>
                                        <div className={"container-fluid mb-4 tab-pane "+(tabType == 5 ? 'active' : '')}>
                                            <HarvestHis getHarList={getHarList}/>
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
        <Modal show={harMdl} centered backdrop="static">
			<Modal.Header>
                 <h5>Passive Earnings Harvest</h5>
			</Modal.Header>
			<Modal.Body className="pt-4">
			    <div className="col-md-12 mb-1">
					<div className="col-md-12">	
						 <div>
							<p><label className="w-100"><strong>Harvest Total </strong><span className="float-end">₹{harvestDetail?.totalAmt || 0}</span></label></p>
						</div>
						<div>
						   <p><label className="w-100"><strong>Service Fee </strong><span className="float-end">₹{harvestDetail?.serviceFee || 0}</span></label></p>
						</div>
						<div>
						    <p><label className="w-100"><strong>TDS </strong><span className="float-end">₹{harvestDetail?.tds || 0}</span></label></p>
						</div>
						<hr/>
						<div>
						   <p><label className="w-100"><strong>PAID TOTAL </strong><span className="float-end">₹{harvestDetail?.remainAmt || 0}</span></label></p>
						</div>
					</div>
				</div>
			   <div className="col-md-12 text-center mt-4">
               <button className='btn btn-dark light btn-sm me-1' disabled={harvestTeamRewardLoader} onClick={()=>handleHarMdl(0)}>Cancel</button>
               <button className='btn  btn-sm btn-success' disabled={harvestTeamRewardLoader} onClick={()=>harvestTeamrewardAmt()}><i className={(harvestTeamRewardLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Harvest</button>

				</div>
			</Modal.Body>
        </Modal>
        <Modal show={showPromoMdl} size="sm" centered  backdrop="static" onHide={()=>setShowPromoMdl(false)}>
			<Modal.Header closeButton>
                 <h5>Get PROMO Airdrop</h5>
			</Modal.Header>
			<Modal.Body>
				<div className="row">
					<div className="col-xl-12 col-sm-12">
						<div className="card card-coin promobox-secondary">
							<div className="card-body pl-1 pr-1 text-center">
							<h6 class="font-14 font-w600 mb-2 text-black">Earn by Referral “50 IFV” <br /> <span class="font-12">KYC 25 IFV+ First trade (of $50) 25 IFV</span></h6>
							<button className="btn btn-sm btn-success mt-2 promobtn" onClick={()=>setShowPromoMdl(false)}>Share Refer Link</button>
							</div>
						</div>
					</div>
			   </div>
			   
			</Modal.Body>
        </Modal>
        </>	 
    )
}