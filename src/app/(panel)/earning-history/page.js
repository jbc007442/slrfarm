"use client"
import { useState } from "react"
import SwappingList from "@/components/referral/SwappingList";
import LpLiquidityList from "@/components/referral/LpLiquidityList";
import FarmActivationList from "@/components/referral/FarmActivationList";
import IfvHolding from "@/components/referral/IfvHolding";
import VlpHolding from "@/components/referral/VlpHolding";
import HarvestHis from "@/components/referral/HarvestHis";
import LpFarming from "@/components/referral/LpFarming";

export default function EarningHistory() {
    const [tabType, setTabType] = useState(0);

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
    const [getHarList, setGetHarList] = useState(false)
    const get_harvest_history = async () => {
        setGetHarList(true)
        setTimeout(() => {
            setGetHarList(false)
        }, [1000])
    }

    return (
        <div className='inner-section'>
            <div className='container'>
                <div className='row'>
                    <div className='col-md-12'>
                        <p className='page-title'>Earning History</p>
                    </div>
                </div>
                <div className="row mb-4">
                    <div className="col-md-12">
                        <div className="card">
                            <div className="card-body">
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
    )
}
