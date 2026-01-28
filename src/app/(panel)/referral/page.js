"use client"
import { useEffect, useContext, useState, useMemo } from "react"
import { ContextData } from "@/context/authcontext"
import { getAuth, toFloat, filterdate } from "@/utils/comman"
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
import CountdownTimer from "@/components/referral/CountdownTimer";
import Link from "next/link";
import Image from "next/image"
import { MINIMUM_HARVEST_AMOUNT } from "@/utils/constants"
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';

export default function Referral() {
    const [tabType, setTabType] = useState(0);
    const { setPageLoader, setIsLogout, authData, setAuthData } = useContext(ContextData)
    const [teamFarmActiveAmt, setTeamFarmActiveAmt] = useState(0)
    const [referralCode, setReferralCode] = useState('')
    const [fdData, setFdData] = useState({ total: 0, active: 0 })
    const [fdType, setFdType] = useState(0)
    const [earningAmt, setEarningAmt] = useState(0)
    const [refLoader, setRefLoader] = useState(true)
    const [earnStatus, setEarnStatus] = useState(true)
    const [farmExpiredOn, setFarmExpiredOn] = useState(0)
    const [showPromoMdl, setShowPromoMdl] = useState(false)
    const [ifvInrPrice, setIfvInrPrice] = useState()

    // Centralized filter state (Lifted from children)
    const defaultStartDate = useMemo(() => moment().subtract(1, 'year').format('DD/MM/YYYY'), [])
    const defaultEndDate = useMemo(() => moment().format('DD/MM/YYYY'), [])

    const [startDate, setStartDate] = useState(defaultStartDate)
    const [endDate, setEndDate] = useState(defaultEndDate)
    const [filterUsername, setFilterUsername] = useState('')
    const [filterLevel, setFilterLevel] = useState('')

    // Memoize Flatpickr options
    const startOptions = useMemo(() => ({ dateFormat: "d/m/Y" }), [])
    const endOptions = useMemo(() => ({ dateFormat: "d/m/Y" }), [])

    const handleStartDateChange = useMemo(() => (dates) => {
        if (dates[0]) {
            setStartDate(moment(dates[0]).format('DD/MM/YYYY'))
        }
    }, [])

    const handleEndDateChange = useMemo(() => (dates) => {
        if (dates[0]) {
            setEndDate(moment(dates[0]).format('DD/MM/YYYY'))
        }
    }, [])

    // Reset filters when tab changes
    const handleTabChange = (type) => {
        setFdType(type)
        setFilterUsername('')
        setFilterLevel('')
        setStartDate(defaultStartDate)
        setEndDate(defaultEndDate)
    }


    const get_referraldata = async () => {
        setPageLoader(false)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "get-referral-data", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                a: 1
            })
        });

        if (response.status == 200) {
            response = await response.json()
            setIfvInrPrice(response.data.IFV_INR)
            setReferralCode(response.data.referralCode)
            setEarnStatus(response?.data?.farmStatus || 0)
            setEarningAmt(response?.data?.earningAmt)
            setTeamFarmActiveAmt(response.data?.teamFarmActiveAmt || 0)
            setFdData({ total: response?.data?.getAllFd || 0, active: response?.data?.getTotalActiveFd || 0 })
            if (response?.data?.farmStatusExpiredOn > 0) {
                setFarmExpiredOn(response?.data?.farmStatusExpiredOn)
            } else {
                setFarmExpiredOn(0)
            }
            setRefLoader(false)
        } else {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            }
        }
    }
    useEffect(() => {
        setShowPromoMdl(true)
        get_referraldata()
    }, [])
    const [getSwaplist, setGetSwaplist] = useState(false)
    const get_swap_history = async () => {
        setGetSwaplist(true)
        setTimeout(() => {
            setGetSwaplist(false)
        }, [1000])
    }
    const [getVlpEarn, setGetVlpEarn] = useState(false)
    const get_vlpearn_history = async () => {
        setGetVlpEarn(true)
        setTimeout(() => {
            setGetVlpEarn(false)
        }, [1000])
    }
    const [getEarnInr, setGetEarnInr] = useState(false)
    const get_earninr_history = async () => {
        setGetEarnInr(true)
        setTimeout(() => {
            setGetEarnInr(false)
        }, [1000])
    }
    const [lpFarming, setLpFarming] = useState(false)
    const get_lpfarming_history = async () => {
        setLpFarming(true)
        setTimeout(() => {
            setLpFarming(false)
        }, [1000])
    }
    const [getHoldIfv, setGetHoldIfv] = useState(false)
    const get_hold_ifv_reward_history = async (p) => {
        setGetHoldIfv(true)
        setTimeout(() => {
            setGetHoldIfv(false)
        }, [1000])
    }
    const [getHoldVlp, setGetHoldVlp] = useState(false)
    const get_hold_vlp_reward_history = async (p) => {
        setGetHoldVlp(true)
        setTimeout(() => {
            setGetHoldVlp(false)
        }, [1000])
    }
    const [harvestTeamRewardLoader, setHarvestTeamRewardLoader] = useState()
    const [harMdl, setHarMdl] = useState(false)
    const [harvestDetail, setHarvestDetail] = useState({ totalAmt: 0, serviceFee: 0, tds: 0, remainAmt: 0 })
    const handleHarMdl = (t) => {
        if (t == 1 && parseFloat(teamFarmActiveAmt) < parseFloat(MINIMUM_HARVEST_AMOUNT)) {
            toast.error(`You can harvest minimum ₹${MINIMUM_HARVEST_AMOUNT}`)
            return false
        }
        setHarMdl(t == 1 ? true : false)
        setHarvestTeamRewardLoader(false)
        let service = toFloat((teamFarmActiveAmt * 15) / 100)
        let afterFeeAmt = toFloat(teamFarmActiveAmt - service)
        let tds = toFloat((afterFeeAmt * 5) / 100)
        let remainAmt = toFloat(afterFeeAmt - tds)

        if (t == 1) {
            setHarvestDetail({ totalAmt: teamFarmActiveAmt, serviceFee: service, tds, remainAmt })
        } else {
            setHarvestDetail({ totalAmt: 0, serviceFee: 0, tds: 0, remainAmt: 0 })
        }
    }
    const harvestTeamrewardAmt = async () => {
        if (harvestTeamRewardLoader || !teamFarmActiveAmt) {
            return false
        }
        if (parseFloat(teamFarmActiveAmt) < parseFloat(MINIMUM_HARVEST_AMOUNT)) {
            toast.error(`You can harvest minimum ₹${MINIMUM_HARVEST_AMOUNT}`)
            return false
        }
        let authTkn = getAuth()
        setHarvestTeamRewardLoader(true)
        let response = await fetch(process.env.API_URL + "harvest-team-farmactive-reward", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                a: 1
            })
        });
        if (response.status == 200) {
            response = await response.json()
            get_referraldata()
            setHarvestTeamRewardLoader(false)
            setAuthData({ ...authData, balance: { ...authData.balance, INR: response?.inrBal } })
            handleHarMdl(0)
            toast.success(response.message)
        } else {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            } else {
                setHarvestTeamRewardLoader(false)
                toast.error(response.message)
            }
        }

    }
    const [getHarList, setGetHarList] = useState(false)
    const get_harvest_history = async () => {
        setGetHarList(true)
        setTimeout(() => {
            setGetHarList(false)
        }, [1000])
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
                    <div className="row  mb-4">
                        <div className="col-md-12">
                            <div className="card">
                                <div className="row">
                                    <div className="col-md-3 text-center mimage">
                                        <img alt="referral" src="/assets/images/referral.png" />
                                    </div>
                                    <div className="col-md-9 align-items-center">
                                        <div>
                                            <p className="referral-title mb-0"><span className="text-primary">Invite your friends.</span> Earn passive and active income together</p>
                                            <p className="mt-2 mb-0 referral-subtitle">Multi-type referral program Invite your friends & earn an active income of up to 70% as a reward every time with a flexible stake & premium farm</p>
                                            <p className="mt-4 mb-0 d-flex">
                                                {authData?.kycStatus == 1 ? <>
                                                    <span className="reflinkbox">
                                                        <span className="reflink">Referral Link : {process.env.BASE_URL + "auth/register?ref=" + referralCode}</span>
                                                    </span>
                                                    <button className="btn-dark-orange ref-copy-btn" onClick={() => {
                                                        copy(process.env.BASE_URL + "auth/register?ref=" + referralCode);
                                                        toast.success("Referral Link Copied");
                                                    }}><i className="fa fa-copy"></i> <span className="btn-cpy">Copy</span></button>
                                                </> : <Link href="/kyc" className="text-custom font-14 font-w600"><span className="btn-dark-orange">Verify KYC to get your refer link</span></Link>}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-md-3 text-center dimage">
                                        <Image alt="referral" width={210} height={140} src="/assets/images/referral.png" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mb-4">
                        <div className="col-xl-3 col-md-6 col-sm-6 col-12 d-flex mb-2">
                            <div className="card">
                                {refLoader ?
                                    <div className="preDataLoader h-100"><i className="fa fa-spin spinner-border"></i></div>
                                    : <>
                                        <div className="d-flex align-items-center"><p className="refreicons mb-0"><Image src="/assets/images/wallet-refer.png" width={20} height={20} alt="wallet" /></p> <p className="text-14 text-gray mb-0">To Team Farm Activation</p></div>
                                        <div className="col-md-12 mt-4"><p className="mb-0 referal-amount">₹{teamFarmActiveAmt} INR</p></div>
                                        <div className="col-md-12 mt-3">
                                            <button className="btn-dark-orange w-100" disabled={harvestTeamRewardLoader || teamFarmActiveAmt == 0} onClick={() => { !harvestTeamRewardLoader || teamFarmActiveAmt ? handleHarMdl(1) : '' }}>Harvest</button>
                                        </div></>}
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6 col-sm-6 col-12 d-flex mb-2">
                            <div className="card">
                                {refLoader ?
                                    <div className="preDataLoader h-100"><i className="fa fa-spin spinner-border"></i></div>
                                    :
                                    <>
                                        <div className="d-flex align-items-center"><p className="refreicons mb-0"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M13.3346 17.5V15.8333C13.3346 14.9493 12.9834 14.1014 12.3583 13.4763C11.7331 12.8512 10.8853 12.5 10.0013 12.5H5.83464C4.95058 12.5 4.10274 12.8512 3.47762 13.4763C2.8525 14.1014 2.5013 14.9493 2.5013 15.8333V17.5" stroke="rgba(224, 104, 14, 1)" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M13.332 2.60666C14.0468 2.79197 14.6799 3.20938 15.1318 3.80016C15.5837 4.39094 15.8274 5.12245 15.8274 5.875C15.8274 6.62755 15.5837 7.35906 15.1318 7.94984C14.6799 8.54062 14.0468 8.95803 13.332 9.14334" stroke="rgba(224, 104, 14, 1)" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M18.332 17.5V15.8333C18.3315 15.0948 18.0857 14.3773 17.6324 13.7998C17.1792 13.2224 16.5439 12.8157 15.8313 12.6433" stroke="rgba(224, 104, 14, 1)" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M7.5013 9.16667C9.34225 9.16667 10.8346 7.67428 10.8346 5.83333C10.8346 3.99238 9.34225 2.5 7.5013 2.5C5.66035 2.5 4.16797 3.99238 4.16797 5.83333C4.16797 7.67428 5.66035 9.16667 7.5013 9.16667Z" stroke="rgba(224, 104, 14, 1)" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        </p> <p className="text-14 text-gray mb-0">My Referral Friends</p></div>
                                        <div className="row text-center mt-4">
                                            <div className="col-6">
                                                <div className="myfriend-box">
                                                    <p className="mb-0 text-14 text-gray">Total</p>
                                                    <p className="mb-0 text-20 text-white">{fdData?.total}</p>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="myfriend-active-box">
                                                    <p className="mb-0 text-14 text-success">Active</p>
                                                    <p className="mb-0 text-20 text-success">{fdData?.active}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                }
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6 col-sm-6 col-12 d-flex mb-2">
                            <div className="card">
                                {refLoader ?
                                    <div className="preDataLoader h-100"><i className="fa fa-spin spinner-border"></i></div>
                                    :
                                    <>
                                        <div className="d-flex align-items-center"><p className="refreicons mb-0"><Image src="/assets/images/coin-bag.png" width={20} height={20} alt="wallet" /></p> <p className="text-14 text-gray mb-0">IFV Balance</p></div>
                                        <div className="row text-center mt-4">
                                            <div className="col-6 d-flex">
                                                <div className="myfriend-active-box">
                                                    <p className="mb-0 text-12 text-success">Main Balance</p>
                                                    <p className="mb-0 text-18 text-success">{authData?.balance?.IFV}</p>
                                                    <p className="mb-0 text-12 text-success">₹{toFloat(authData?.balance?.IFV * ifvInrPrice, 2)}</p>
                                                </div>
                                            </div>
                                            <div className="col-6 d-flex">
                                                <div className="myfriend-primary-box">
                                                    <p className="mb-0 text-12">Promo Balance</p>
                                                    <p className="mb-0 text-18">{authData?.balance?.PROMOIFV}</p>
                                                    <p className="mb-0 text-12">₹{toFloat(authData?.balance?.PROMOIFV * ifvInrPrice, 2)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </>}
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6 col-sm-6 col-12 d-flex mb-2">
                            <div className="card">
                                {refLoader ?
                                    <div className="preDataLoader h-100"><i className="fa fa-spin spinner-border"></i></div>
                                    :
                                    <>
                                        <div className="d-flex align-items-center">
                                            <p className="refreicons mb-0">
                                                <Image src="/assets/images/coins.svg" width={20} height={20} alt="wallet" />
                                            </p>
                                            <p className="text-14 text-gray mb-0">Earned</p>
                                            <p className={(earnStatus == 1 ? "active-box" : "inactive-box") + " text-12 mb-0 ml-auto d-flex align-items-center "}> {earnStatus == 1 ? "Active" : "Inactive"}</p>
                                        </div>
                                        {farmExpiredOn > 0 ? <div className="col-md-12 text-right mt-2"><CountdownTimer endTimeInSeconds={farmExpiredOn} onExpire={() => setEarnStatus(0)} /></div> : ''}

                                        <div className="mt-4">
                                            <div className="col-md-12"><p className="text-14 text-gray mb-0">Total Earned</p></div>
                                            <div className="col-md-12 mt-3 mb-2"><p className="text-14 text-white d-flex mb-0"><span className='table-rupees-icon mb-0'>₹</span>{earningAmt} INR</p></div>
                                            <div className="progress">
                                                <div className="progress-bar progress-animated bg-primary" style={{ "width": "50%" }}></div>
                                            </div>
                                        </div>
                                    </>

                                }
                            </div>
                        </div>
                    </div>
                    <div className="row mb-4">
                        <div className="col-md-12">
                            <div className="card">
                                <MyPassiveEarning getEarned={() => get_referraldata()} />
                            </div>
                        </div>
                    </div>
                    <div className="row mb-4">
                        <div className="col-md-12">
                            <div className="card">
                                <MyActiveEarning />
                            </div>
                        </div>
                    </div>
                    <div className="row mb-4">
                        <div className="col-md-12">
                            <div className="card">
                                <div className="mb-4"><p className="ref-title">Refer Friends List</p></div>
                                <div className="row">
                                    <div className="col-lg-12">

                                        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                                            <ul className="nav nav-tabs friendtab tsm" role="tablist">
                                                <li className="nav-item">
                                                    <a className={"nav-link cursor-pointer " + (fdType == 0 ? "active" : "")} data-bs-toggle="tab" onClick={() => handleTabChange(0)}><span>My Friends</span></a>
                                                </li>
                                                <li className="nav-item">
                                                    <a className={"nav-link cursor-pointer " + (fdType == 1 ? "active" : "")} data-bs-toggle="tab" onClick={() => handleTabChange(1)}><span>Level Friends</span></a>
                                                </li>
                                            </ul>

                                            <div className="d-flex align-items-center filter-box gap-3 flex-wrap justify-content-end">
                                                <div className="form-group mb-0" style={{ maxWidth: '200px' }}>
                                                    <input value={filterUsername} onChange={(e) => setFilterUsername(e.target.value)} className="form-control" placeholder="Enter Username" style={{ height: '42px' }} />
                                                </div>
                                                {fdType == 1 && (
                                                    <div className="form-group mb-0" style={{ maxWidth: '150px' }}>
                                                        <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)} className="form-control" style={{ height: '42px' }}>
                                                            <option value="">All Levels</option>
                                                            {[...Array(20).keys()].map(i => i + 1).map((i) => {
                                                                return <option value={i + 1} key={i}>Level {i + 1}</option>
                                                            })}
                                                        </select>
                                                    </div>
                                                )}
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
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                                        <div className="fribox">
                                            <div className="tab-content">
                                                {fdType == 0 && (
                                                    <div className="tab-pane active">
                                                        <Myfriendlist filterUsername={filterUsername} filterStartDate={startDate} filterEndDate={endDate} />
                                                    </div>
                                                )}
                                                {fdType == 1 && (
                                                    <div className="tab-pane active">
                                                        <Levelfriendlist filterUsername={filterUsername} filterLevel={filterLevel} filterStartDate={startDate} filterEndDate={endDate} />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mb-4">
                        <div className="col-md-12">
                            <div className="card">
                                <div className="card-body">
                                    <div className="mb-4"><p className="ref-title">Earning History</p></div>
                                    <div className="row">
                                        <div className="col-lg-12">
                                            <ul className="nav nav-tabs friendtab tsm" role="tablist">
                                                <li className="nav-item">
                                                    <a className={"nav-link nvsm cursor-pointer " + (tabType == 0 ? 'active' : '')} onClick={() => { setTabType(0); get_swap_history() }} data-toggle="tab"><span className="text-black">Swapping</span></a>
                                                </li>
                                                <li className="nav-item">
                                                    <a className={"nav-link nvsm cursor-pointer " + (tabType == 1 ? 'active' : '')} onClick={() => { setTabType(1); get_vlpearn_history() }} data-toggle="tab"><span className="text-black">LP Liquidity</span></a>
                                                </li>
                                                <li className="nav-item">
                                                    <a className={"nav-link nvsm cursor-pointer " + (tabType == 2 ? 'active' : '')} onClick={() => { setTabType(2); get_earninr_history() }} data-toggle="tab"><span className="text-black">Farm Activation</span></a>
                                                </li>
                                                <li className="nav-item">
                                                    <a className={"nav-link nvsm cursor-pointer " + (tabType == 3 ? 'active' : '')} onClick={() => { setTabType(3); get_hold_ifv_reward_history() }} data-toggle="tab"><span className="text-black">IFV Holding</span></a>
                                                </li>
                                                <li className="nav-item">
                                                    <a className={"nav-link nvsm cursor-pointer " + (tabType == 4 ? 'active' : '')} onClick={() => { setTabType(4); get_hold_vlp_reward_history() }} data-toggle="tab"><span className="text-black">VLP Holding</span></a>
                                                </li>

                                                <li className="nav-item">
                                                    <a className={"nav-link nvsm cursor-pointer " + (tabType == 6 ? 'active' : '')} onClick={() => { setTabType(6); get_lpfarming_history() }} data-toggle="tab"><span className="text-black">LP Farming</span></a>
                                                </li>
                                                <li className="nav-item">
                                                    <a className={"nav-link nvsm cursor-pointer " + (tabType == 5 ? 'active' : '')} onClick={() => { setTabType(5); get_harvest_history() }} data-toggle="tab"><span className="text-black">Harvest History</span></a>
                                                </li>
                                            </ul>
                                            <div className="tab-content">
                                                <div className={"tab-pane " + (tabType == 0 ? 'active' : '')}>
                                                    <SwappingList getSwaplist={getSwaplist} />
                                                </div>
                                                <div className={"tab-pane " + (tabType == 1 ? 'active' : '')}>
                                                    <LpLiquidityList getVlpEarn={getVlpEarn} />
                                                </div>
                                                <div className={"tab-pane " + (tabType == 2 ? 'active' : '')}>
                                                    <FarmActivationList getEarnInr={getEarnInr} />
                                                </div>
                                                <div className={"tab-pane " + (tabType == 3 ? 'active' : '')}>
                                                    <IfvHolding getHoldIfv={getHoldIfv} />
                                                </div>
                                                <div className={"tab-pane " + (tabType == 4 ? 'active' : '')}>
                                                    <VlpHolding getHoldVlp={getHoldVlp} />
                                                </div>
                                                <div className={"tab-pane " + (tabType == 6 ? 'active' : '')}>
                                                    <LpFarming lpFarming={lpFarming} />
                                                </div>
                                                <div className={"tab-pane " + (tabType == 5 ? 'active' : '')}>
                                                    <HarvestHis getHarList={getHarList} />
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
                <Modal.Body>
                    <div className="row mb-1">
                        <div className="col-md-12">
                            <div>
                                <p className="mb-3"><label className="w-100"><b className="text-14 text-white">Harvest Total </b><span className="float-end text-14 text-gray">₹{harvestDetail?.totalAmt || 0}</span></label></p>
                            </div>
                            <div>
                                <p className="mb-3"><label className="w-100"><b className="text-14 text-white">Service Fee </b><span className="float-end text-14 text-gray">₹{harvestDetail?.serviceFee || 0}</span></label></p>
                            </div>
                            <div>
                                <p className="mb-3"><label className="w-100"><b className="text-14 text-white">TDS </b><span className="float-end text-14 text-gray">₹{harvestDetail?.tds || 0}</span></label></p>
                            </div>
                            <hr />
                            <div>
                                <p className="mb-3"><label className="w-100"><b className="text-14 text-white">PAID TOTAL </b><span className="float-end text-14 text-gray">₹{harvestDetail?.remainAmt || 0}</span></label></p>
                            </div>
                        </div>
                    </div>
                    <div className="row text-center mt-4">
                        <div className="col-md-6"><button className='btn-dark-orange' disabled={harvestTeamRewardLoader} onClick={() => harvestTeamrewardAmt()}><i className={(harvestTeamRewardLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Harvest</button></div>
                        <div className="col-md-6"><button className='btn-outline-secondary' disabled={harvestTeamRewardLoader} onClick={() => handleHarMdl(0)}>Cancel</button></div>
                    </div>
                </Modal.Body>
            </Modal>
            <Modal show={showPromoMdl} centered className="airdrop-modal" backdrop="static" onHide={() => setShowPromoMdl(false)}>
                <Modal.Body>
                    <h5 className="mb-3 airdropmain-tit">Get PROMO Airdrop</h5>
                    <div className="row">
                        <div className="col-xl-12 col-sm-12">
                            <div className="promoairdrop-box">
                                <p className="text-20 text-gray">Earn by Referral “50 IFV” <br /> <span>KYC 25 IFV+ First trade (of $50) 25 IFV</span></p>
                                <button className="btn-share-link mt-5" onClick={() => setShowPromoMdl(false)}>Share Refer Link</button>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
                <div className="airdropgift-img "><Image alt="gift" width={130} height={130} src="/assets/images/airdrop-gift.png" /></div>
            </Modal>
        </>
    )
}