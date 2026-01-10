"use client"
import { getAuth } from "@/utils/comman";
import { useState, useContext, useEffect } from "react"
import toast, { Toaster } from 'react-hot-toast';
import { ContextData } from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
var _ = require('lodash');
import Link from "next/link";
import Script from "next/script";
import RetailerForm from "@/components/user/amlFormData/RetailerForm";
import NoDataFound from "@/components/includes/NoDataFound";
import Image from "next/image";
export default function Kyc() {
    const { setPageLoader, authData, setIsLogout } = useContext(ContextData)
    const [hyperKycConfig, setHyperKycConfig] = useState()
    const [kycst, setKycst] = useState(-1)
    const [showMdl, setShowMdl] = useState(false)
    const [kycResMdl, setKycResMdl] = useState(false)
    const [responseStatus, setResponseStatus] = useState({ status: true, reason: "" })
    const [userInfo, setUserInfo] = useState({
        "name": authData?.username ? authData?.username : "",
        "email": authData?.email ? authData?.email : "",
        "kycStatus": -1,
        "banknumber": '',
        "bankaddress": '',
        "city": '',
        "ifsccode": '',
        "state": '',
        "country": "India",
        "pan_number": '',
        "otherDocName": '',
        "other_number": '',
        "kycRejectReason": '',
    });

    async function starOnboarding() {
        //console.log({"authData--":authData})

        if (authData?.state == "") {
            toast.error("Please submit your state first")
            return false
        }
        if (hyperKycConfig) {

            let authTkn = getAuth()
            let response1 = await fetch(process.env.API_URL + "request-kyc-attempt", {
                method: 'POST',
                headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                body: JSON.stringify({ a: 0 })
            });
            if (response1.status !== 200) {
                let res1 = await response1.json()
                toast.error(res1.message)
            } else {
                const handler = async (HyperKycResult) => {
                    //console.log("HyperKycResult",HyperKycResult)

                    let response = await fetch(process.env.API_URL + "update-kyc-status", {
                        method: 'POST',
                        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                        body: JSON.stringify({ status: HyperKycResult.status, transactionId: HyperKycResult.transactionId, errorCode: HyperKycResult?.errorCode, errorMessage: HyperKycResult?.errorMessage })
                    });
                    let res = await response.json()
                    //console.log("res",res)
                    setKycst(res.status)
                    setResponseStatus({ ...responseStatus, status: (res.status == 2 ? true : false), reason: res.message })
                    setKycResMdl(true)
                }
                window.HyperKYCModule.launch(hyperKycConfig, handler);
            }
        }
    }


    const [amlData, setAmlData] = useState({})
    useEffect(() => {
        if (authData?.email && authData?.state != "") {
            let token
            let transactionId
            (async () => {
                let authTkn = getAuth()
                let response = await fetch(process.env.API_URL + "get-kyc-auth-token", {
                    method: 'POST',
                    headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                });
                let res = await response.json()
                if (response.status != 200 && !res?.data?.token) {
                    toast.error(res.message)
                } else {
                    token = res?.data?.token ?? ''
                    transactionId = res?.data?.transactionId ?? ''
                    //console.log("----",res, res?.data?.status==-1 , res?.data?.status==0 , res?.data?.status==3)
                    if (res?.data?.status == -1 || res?.data?.status == 0 || res?.data?.status == 3) {
                        //console.log("token",token)
                        const accessToken = token
                        const workflowId = "infliv"
                        try {
                            const _hyperKycConfig = await new window.HyperKycConfig(accessToken, workflowId, transactionId);
                            setHyperKycConfig(_hyperKycConfig)
                        } catch (err) {
                            console.log(err)
                            //window.location.reload()
                        }
                    }
                }
            })()
        }
        if (authData?.amlData?.status == 1) {
            setAmlData(authData?.amlData)
        }
    }, [authData])

    const getKycData = async () => {
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "get-kycdata", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                a: 1
            })
        });
        if (response.status == 200) {
            response = await response.json()
            //console.log("authData",authData)
            setPageLoader(false)
            setUserInfo({
                "username": response?.data?.name ? response?.data?.name : "",
                "state": response?.data?.state ? response?.data?.state : '',
                "pan_number": response?.data?.pan_number ? response?.data?.pan_number : '',
                "other_number": response?.data?.other_number ? response?.data?.other_number : '',
                "otherDocName": response?.data?.otherDocName ? response?.data?.otherDocName : 'Other Doc',
                "kycRejectReason": response?.data?.kycRejectReason ? response?.data?.kycRejectReason : '',
                "panCardImg": response?.data?.panCardImg ? response?.data?.panCardImg : '',
                "otherCardFrontImg": response?.data?.otherCardFrontImg ? response?.data?.otherCardFrontImg : '',
                "otherCardBackImg": response?.data?.otherCardBackImg ? response?.data?.otherCardBackImg : '',
                "selfieImg": response?.data?.selfieImg ? response?.data?.selfieImg : ''
            })
            setKycst(response?.data?.kycStatus)
        } else {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            }
        }
    }
    useEffect(() => {
        getKycData()
    }, [])
    return (
        <>
            <Script src="/assets/sdk.min.js" async></Script>
            <div className='inner-section'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12'>
                            <p className='page-title'>KYC Verification</p>
                        </div>
                    </div>
                    <div className='row'>
                        <div className='col-md-12'>
                            <div className={kycst == 1 ? "kyc-verify-box" : "kyc-pending-box"}>
                                <div className="row">
                                    <div className="d-flex col-md-10 col-sm-8">
                                        <div className={kycst == 1 ? "kyc-verify-icon" : "kyc-pending-icon"}>
                                            {kycst == 1 ? <Image src="/assets/images/kyc-verify.png" width={28} height={28} alt="verify" /> :
                                                <Image src="/assets/images/info-icon.png" width={28} height={31} alt="info" />
                                            }
                                        </div>
                                        <div className="kycstatus">
                                            <p className="mb-0"><span className="text-white">KYC Status: </span><span className={"text-" + (kycst == 0 ? 'primary' : (kycst == 1 ? 'success' : (kycst == 2 ? 'primary' : (kycst == 3 ? 'danger' : 'primary'))))}>{kycst == 0 ? 'Pending' : (kycst == 1 ? 'Verified' : (kycst == 2 ? 'Under Review' : (kycst == 3 ? 'Rejected' : 'Not Applied')))}</span></p>
                                            <p className="mb-0"><span className="text-14 text-gray">{kycst == 1 ? 'Your account is now verified.' : (userInfo?.kycRejectReason && kycst == 3 ? userInfo.kycRejectReason : 'Complete your KYC verification')}</span></p>
                                        </div>
                                    </div>
                                    <div className="col-md-2 col-sm-4 align-content-center">
                                        {kycst != 1 ?
                                            <button className="btn-dark-orange w-100" disabled={kycst == 2} onClick={() => setShowMdl(true)}>
                                                {kycst == -1 ? "Start KYC Verification" : "Retry KYC Verification"}
                                            </button>
                                            : ''}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {[1, 2, 3].includes(kycst) ?
                        <div className="card mt-4">
                            <div className="row">
                                {userInfo.username ?
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="mb-1">Your Name</label>
                                            <input type="text" value={userInfo.username || ""} className="form-control" readOnly disabled />
                                        </div>
                                    </div>
                                    : ''}
                                {userInfo.state ?
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="mb-1">State</label>
                                            <input type="text" readOnly className="form-control" value={userInfo.state || ""} onChange={(e) => setUserInfo({ ...userInfo, "state": e.target.value })} />
                                        </div>
                                    </div>
                                    : ''}
                                <div className="col-md-12">
                                    <hr />
                                </div>
                                {userInfo.pan_number ?
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="mb-1">PAN Number</label>
                                            <input type="text" readOnly className="form-control" value={userInfo.pan_number || ""} />
                                        </div>
                                    </div>
                                    : ''}
                                {userInfo.other_number ?
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="mb-1">{userInfo.otherDocName} Number</label>
                                            <input type="text" readOnly className="form-control" value={userInfo.other_number || ""} />
                                        </div>
                                    </div>
                                    : ''}
                                <div className="col-md-12"><hr /></div>
                                <div className="col-md-3 mt-2">
                                    <div className="form-group text-center">
                                        <label className="mb-1">Pancard</label>
                                    </div>
                                    <div className="form-group">
                                        <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                            <div>
                                                <div className={"file-upload-ico p-1 wh-uploader mb-0"}>
                                                    <img className={"bkg-image-set wh-uploader"} src={userInfo?.panCardImg ? "/liveness/kyc/" + userInfo?.panCardImg : "/assets/images/dummykyc.png"} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3 mt-2">
                                    <div className="form-group text-center">
                                        <label className="mb-1">{userInfo.otherDocName} Frontside</label>
                                    </div>
                                    <div className="form-group">
                                        <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                            <div>
                                                <div className={"file-upload-ico p-1 wh-uploader mb-0"}>
                                                    <img className={"bkg-image-set wh-uploader"} src={userInfo?.otherCardFrontImg ? "/liveness/kyc/" + userInfo?.otherCardFrontImg : "/assets/images/dummykyc.png"} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3 mt-2">
                                    <div className="form-group text-center">
                                        <label className="mb-1">{userInfo.otherDocName} Backside</label>
                                    </div>
                                    <div className="form-group">
                                        <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                            <div>
                                                <div className={"file-upload-ico p-1 wh-uploader mb-0"}>
                                                    <img className={"bkg-image-set wh-uploader"} src={userInfo?.otherCardBackImg ? "/liveness/kyc/" + userInfo?.otherCardBackImg : "/assets/images/dummykyc.png"} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3 mt-2">
                                    <div className="form-group text-center">
                                        <label className="mb-1">Selfie</label>
                                    </div>
                                    <div className="form-group">
                                        <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                            <div>
                                                <div className={"file-upload-ico p-1 wh-uploader mb-0"}>
                                                    <img className={"bkg-image-set wh-uploader"} src={userInfo?.selfieImg ? "/liveness/kyc/" + userInfo?.selfieImg : "/assets/images/dummykyc.png"} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        : ''}
                    {authData?.amlData?.status == 1 ?
                        <div className="card mt-4">
                            <div className="row">
                                <div className="col-md-12 mb-3">
                                    <h5 className="text-18 text-white">AML Datails</h5>
                                    {authData?.amlData?.pep ? <p className="mb-0 text-gray">PEP (Politically Exposed Person)</p> : ''}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <div className="form-group">
                                        <label className="mb-1">Occupation</label>
                                        <input type="text" readOnly value={amlData?.occupation || ""} className="form-control" disabled />
                                    </div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <div className="form-group">
                                        <label className="mb-1">Title Industry / Nature Of Work</label>
                                        {amlData.otherIndustry ? <input type="text" readOnly value={amlData.otherIndustry || ""} className="form-control" disabled /> : <input type="text" readOnly value={amlData.industry || ""} className="form-control" disabled />}

                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label className="mb-1">Source of Fund</label>
                                        <input type="text" readOnly value={amlData.sourceOfFund || ""} className="form-control" disabled />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label className="mb-1">Income Range</label>
                                        <input type="text" readOnly value={amlData.incomeRange || ""} className="form-control" disabled />
                                    </div>
                                </div>
                            </div>
                        </div> : ''}
                </div>
            </div>
            <Modal show={showMdl} centered onHide={() => setShowMdl(false)} size="lg" >
                <Modal.Header closeButton>
                    <h5>{authData?.state == "" ? <span className="text-warning"><i className="fa fa-info-circle"></i> Please submit your state first <Link href="/profile"><b className="text-warning">Click Here</b></Link></span> : "KYC Guide"}</h5>
                </Modal.Header>
                <Modal.Body>
                    <div className="col-md-12">
                        {authData?.state == "" ?
                            <div className="withoverlay"></div>
                            : ''}
                        <div className="row">
                            <div className="col-md-12">
                                <p>To ensure a seamless KYC verification process, please follow these steps to submit your documents:</p>

                                <p className="kyc-guid-head-1 text-primary">Required Documents:</p>
                                <ul className="kyc-guid-ul">
                                    <li>A. Selfie</li>
                                    <li>B. PAN Card</li>
                                    <li>C. Aadhar Card</li>
                                </ul>
                                <p className="kyc-guid-head-1 text-primary">Document Upload:</p>
                                <ul className="kyc-guid-ul">
                                    <li>1. <b>Step first :</b> Take a Selfie</li>
                                    <li>2. <b>Step second :</b> Upload scanned PAN card (Ensure clear and legible scans or photos)</li>
                                    <li>3. <b>Step third :</b> Upload scanned Aadhar card (Ensure clear and legible scans or photos <span className="text-cyan">Front Side then Back Side</span>)</li>
                                </ul>
                                <p className="kyc-guid-head-1 text-primary">Submission Tips:</p>
                                <ul className="kyc-guid-ul">
                                    <li>1. Ensure clear and legible scans or photos</li>
                                    <li>2. Upload individual documents (do not combine files)</li>
                                    <li>3. Ensure all information is visible</li>
                                </ul>
                                <p className="kyc-guid-head-1 text-primary">Verification Timeline:</p>
                                <ul className="kyc-guid-ul">
                                    <li>-: Our AI tool will check and verify clear and legible scans docs immediately.</li>
                                    <li>-: If uploaded a blur PAN or Aadhar photo it will be part of review by the team and updateto you within 48 hours.</li>
                                    <li>-: You will receive an update on your KYC status via email.</li>
                                </ul>

                                <p className="kyc-guid-head-1" >By following these guidelines, you will help us expedite the verification process.</p>
                            </div>
                        </div>
                        <div className="text-center mt-3 col-md-2 m-auto">
                            <button className="btn-dark-orange w-100" onClick={() => { setShowMdl(false); starOnboarding() }}>
                                Start KYC
                            </button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>

            <Modal show={kycResMdl} centered onHide={() => setKycResMdl(false)} >
                <div className="row">
                    <div className="col-md-12">
                        <div className="text-center">
                            <div className="kyc-result-popup-img" style={{ backgroundImage: `url("/assets/kyc-result.png")`, backgroundPosition: (responseStatus.status ? '0 center' : '-115px center') }}></div>
                            <label className={`w-100 pb-2 font-14 ` + (responseStatus.status ? 'text-success' : 'text-danger')}>{responseStatus.reason}</label>
                        </div>
                    </div>
                </div>
                <Modal.Footer className="d-block">
                    <div className="text-center">
                        <button className="btn-dark-orange col-6" onClick={() => { setKycResMdl(false), setResponseStatus({ status: false, reason: "" }) }}>
                            Close
                        </button>
                    </div>
                </Modal.Footer>
            </Modal>
        </>
    )
}