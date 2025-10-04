'use client'
import { getAuth} from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
var _ = require('lodash');
import Link from "next/link";
import Script from "next/script";

export default function Kyc() {
    const {setPageLoader,authData,setIsLogout} = useContext(ContextData)
    const [hyperKycConfig, setHyperKycConfig] =useState()
    const [kycst, setKycst] =useState(-1)
    const [showMdl,setShowMdl] = useState(false)
    const [kycResMdl,setKycResMdl] = useState(false)
    const [responseStatus,setResponseStatus] = useState({status:true,reason:""})
    const [userInfo, setUserInfo] = useState({
        "name":authData?.username ? authData?.username : "",
        "email":authData?.email ? authData?.email : "",
        "kycStatus":-1,
        "banknumber":'',
        "bankaddress":'',
        "city":'',
        "ifsccode":'',
        "state":'',
        "country":"India",
        "pan_number":'',
        "otherDocName":'',
        "other_number":'',
        "kycRejectReason":'',
     });

    async function starOnboarding() {
        //console.log({"authData--":authData})

        if(authData?.state==""){
            toast.error("Please submit your state first")
            return false 
        }
        if(hyperKycConfig){
            
            let authTkn = getAuth()
            let response1= await fetch(process.env.API_URL+"request-kyc-attempt", {
                method: 'POST',
                headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                body:JSON.stringify({a:0})
            });
            if(response1.status !== 200){
                let res1=await response1.json()
                toast.error(res1.message)
            }else{
                const handler = async (HyperKycResult) => {
                    //console.log("HyperKycResult",HyperKycResult)
                    
                    let response= await fetch(process.env.API_URL+"update-kyc-status", {
                        method: 'POST',
                        headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                        body:JSON.stringify({status : HyperKycResult.status, transactionId : HyperKycResult.transactionId, errorCode:HyperKycResult?.errorCode, errorMessage: HyperKycResult?.errorMessage})
                    });
                    let res=await response.json()
                    //console.log("res",res)
                    setKycst(res.status)
                    setResponseStatus({...responseStatus,status:(res.status==2 ? true : false),reason:res.message})
                    setKycResMdl(true)
                }
                window.HyperKYCModule.launch(hyperKycConfig, handler);
            }
        }
    }
    
	
    const [amlData,setAmlData] = useState({})
    useEffect(()=>{
        if(authData?.email && authData?.state!=""){
            let token
            let transactionId
            (async()=>{
                let authTkn = getAuth()
                let response= await fetch(process.env.API_URL+"get-kyc-auth-token", {
                    method: 'POST',
                    headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                });
                let res=await response.json()
                if(response.status != 200 && !res?.data?.token){
                    toast.error(res.message)
                }else{
                    token= res?.data?.token ?? ''
                    transactionId= res?.data?.transactionId ?? ''
                    //console.log("----",res, res?.data?.status==-1 , res?.data?.status==0 , res?.data?.status==3)
                    if(res?.data?.status==-1 || res?.data?.status==0 || res?.data?.status==3){
                        //console.log("token",token)
                        const accessToken = token
                        const workflowId="infliv"
                        try{
                            const _hyperKycConfig = await new window.HyperKycConfig(accessToken, workflowId, transactionId);
                            setHyperKycConfig(_hyperKycConfig)
                        }catch(err){
                            console.log(err)
                            //window.location.reload()
                        }
                    }
                }
            })()
        }
        if(authData?.amlData?.status == 1){
            setAmlData(authData?.amlData)
        }
    },[authData])
    
    const getKycData = async() =>{
		let authTkn = getAuth()
       let response = await fetch(process.env.API_URL+"get-kycdata", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			a:1
		})
		});
		if(response.status == 200){
		    response = await response.json()
            //console.log("authData",authData)
            setPageLoader(false)
            setUserInfo({
                "username":response?.data?.name ? response?.data?.name : "",
                "state":response?.data?.state ? response?.data?.state : '',
                "pan_number":response?.data?.pan_number ? response?.data?.pan_number :'',
                "other_number":response?.data?.other_number ? response?.data?.other_number :'',
                "otherDocName":response?.data?.otherDocName ? response?.data?.otherDocName :'Other Doc',
                "kycRejectReason":response?.data?.kycRejectReason ? response?.data?.kycRejectReason :'',
                "panCardImg":response?.data?.panCardImg ? response?.data?.panCardImg :'',
                "otherCardFrontImg":response?.data?.otherCardFrontImg ? response?.data?.otherCardFrontImg :'',
                "otherCardBackImg":response?.data?.otherCardBackImg ? response?.data?.otherCardBackImg :'',
                "selfieImg":response?.data?.selfieImg ? response?.data?.selfieImg :''
            })
            setKycst(response?.data?.kycStatus)
		}else{
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }
		}
	}
    useEffect(()=>{
        getKycData()
    },[])
    return ( <>
        <Script src="/assets/sdk.min.js" async></Script>
            <div className='mainPage'>
			    <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title section-title-center">
                                <h3 className="wow fadeInUp text-grediant mb-2"  data-wow-delay="0.2s">KYC Verification</h3>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="row page-titles mx-0">
                                <div className="col-sm-6 p-0 d-flex align-items-center">
                                    <div className="welcome-text">
                                        <h5 className="mb-2">KYC Status : <span className={"text-"+(kycst == 0 ? 'info' : (kycst == 1 ? 'success' : (kycst == 2 ? 'warning' : (kycst == 3 ? 'danger' : 'primary'))))}>{kycst == 0 ? 'Pending' : (kycst == 1 ? 'Verified' : (kycst == 2 ? 'Under Review' : (kycst == 3 ? 'Rejected' : 'Not Applied')))}</span> </h5>
                                        {userInfo?.kycRejectReason && kycst == 3 ? <div className="mt-2"><span className="mt-2"><span className=" ">Remark:</span> {userInfo.kycRejectReason}</span></div> : ''}
                                    </div>
                                </div>
                                <div className="col-sm-6 p-0 text-end">
                                    {/* {authData?.amlData?.status != 1 && kycst == 1 ?
                                    <RetailerForm showBtn={true}/> : ''} */}
                                    {kycst != 1 ?
                                        <button type="button" className="ml-11 btn btn-common" disabled={kycst == 2} onClick={()=> setShowMdl(true)}>
                                            {kycst==-1 ? "Apply For KYC" : "Retry KYC"}
                                        </button>
                                    :''}
                                </div>
                            </div>
                            
                        </div>
                    </div>
                    
                    {[1,2,3].includes(kycst) ?
                    <div className="card mb-3">
							<div className="card-body">
							    <div className="basic-form">
                                <div className="row">
                                    {userInfo.username ?
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="mb-1"><strong>Your Name</strong></label>
                                            <input type="text"  readOnly value={userInfo.username} className="form-control"  disabled />
                                        </div>
                                    </div>
                                    :''}
                                    {userInfo.state ?
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="mb-1"><strong>State</strong></label>
                                            <input type="text"  readOnly className="form-control" value={userInfo.state} onChange={(e) => setUserInfo({...userInfo,"state":e.target.value})} />
                                        </div>
                                    </div>
                                    :''}
                                    <div className="col-md-12">
                                        <hr />
                                    </div>
                                    {userInfo.pan_number ?
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="mb-1"><strong>PAN Number</strong></label>
                                            <input type="text"  readOnly className="form-control" value={userInfo.pan_number} />
                                        </div>
                                    </div>
                                    :''}
                                    {userInfo.other_number ? 
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="mb-1"><strong>{userInfo.otherDocName} Number</strong></label>
                                            <input type="text" readOnly  className="form-control" value={userInfo.other_number}  />
                                        </div>
                                    </div>
                                    :''}
                                    <div className="col-md-12"><hr /></div>
                                    <div className="col-md-3 mt-2">
                                        <div className="form-group text-center">
                                            <label className="mb-1  "><strong>Pancard</strong></label>
                                        </div>
                                        <div className="form-group">
                                            <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                                <div>
                                                    <div className={"file-upload-ico p-1 wh-uploader mb-0"}>
                                                        <img className={"bkg-image-set wh-uploader"} src={userInfo?.panCardImg ? "/liveness/kyc/"+userInfo?.panCardImg : "/assets/images/dummykyc.png"} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mt-2">
                                        <div className="form-group text-center">
                                            <label className="mb-1  "><strong>{userInfo.otherDocName} Frontside</strong></label>
                                        </div>
                                        <div className="form-group">
                                            <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                                <div>
                                                    <div className={"file-upload-ico p-1 wh-uploader mb-0"}>
                                                        <img className={"bkg-image-set wh-uploader"} src={userInfo?.otherCardFrontImg ? "/liveness/kyc/"+userInfo?.otherCardFrontImg : "/assets/images/dummykyc.png"} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mt-2">
                                        <div className="form-group text-center">
                                            <label className="mb-1  "><strong>{userInfo.otherDocName} Backside</strong></label>
                                        </div>
                                        <div className="form-group">
                                            <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                                <div>
                                                    <div className={"file-upload-ico p-1 wh-uploader mb-0"}>
                                                        <img className={"bkg-image-set wh-uploader"} src={userInfo?.otherCardBackImg ? "/liveness/kyc/"+userInfo?.otherCardBackImg : "/assets/images/dummykyc.png"} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mt-2">
                                        <div className="form-group text-center">
                                            <label className="mb-1  "><strong>Selfie</strong></label>
                                        </div>
                                        <div className="form-group">
                                            <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                                <div>
                                                    <div className={"file-upload-ico p-1 wh-uploader mb-0"}>
                                                        <img className={"bkg-image-set wh-uploader"} src={userInfo?.selfieImg ? "/liveness/kyc/"+userInfo?.selfieImg  : "/assets/images/dummykyc.png"} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                </div>
							</div>
							
					</div>
                    :''}
                    {authData?.amlData?.status == 1 ?
                    <div className="card">
						<div className="card-body">
							<div className="basic-form">
                                <div className="row">
                                    <div className="col-md-12 mb-3">
                                        <h5 className=" ">AML Datails</h5>
                                        {authData?.amlData?.pep ? <p className="mb-0">PEP (Politically Exposed Person)</p> : ''}
                                    </div>
                                    <div className="col-md-3">
                                        <div className="form-group">
                                            <label className="mb-1"><strong>Occupation</strong></label>
                                            <input type="text"  readOnly value={amlData?.occupation} className="form-control" disabled />
                                        </div>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="form-group">
                                            <label className="mb-1"><strong>Title Industry / Nature Of Work</strong></label>
                                            {amlData.otherIndustry ? <input type="text"  readOnly value={amlData.otherIndustry} className="form-control" disabled /> : <input type="text"  readOnly value={amlData.industry} className="form-control" disabled />}

                                        </div>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="form-group">
                                            <label className="mb-1"><strong>Source of Fund</strong></label>
                                            <input type="text"  readOnly value={amlData.sourceOfFund} className="form-control" disabled />
                                        </div>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="form-group">
                                            <label className="mb-1"><strong>Income Range</strong></label>
                                            <input type="text"  readOnly value={amlData.incomeRange} className="form-control" disabled />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>:''}
                </div>
            </div>
            <Modal show={showMdl} centered onHide={()=>setShowMdl(false)} size="lg" >
                <Modal.Header closeButton>
                    <h5>{authData?.state=="" ? <span className="text-warning"><i className="fa fa-info-circle"></i> Please submit your state first <Link href="/profile"><b className="text-warning">Click Here</b></Link></span> : "KYC Guide"}</h5>
                </Modal.Header>
                <Modal.Body>
                    <div className="col-md-12">
                        {authData?.state=="" ? 
                            <div className="withoverlay"></div>
                        : ''}
                        <div className="row">
                            <div className="col-md-12">
                                <p>To ensure a seamless KYC verification process, please follow these steps to submit your documents:</p>

                                <p className="kyc-guid-head-1">Required Documents:</p>
                                <ul className="kyc-guid-ul">
                                    <li>A. Selfie</li>
                                    <li>B. PAN Card</li>
                                    <li>C. Aadhar Card</li>
                                </ul>
                                <p className="kyc-guid-head-1">Document Upload:</p>
                                <ul className="kyc-guid-ul">
                                    <li>1. <b>Step first :</b> Take a Selfie</li>
                                    <li>2. <b>Step second :</b> Upload scanned PAN card (Ensure clear and legible scans or photos)</li>
                                    <li>3. <b>Step third :</b> Upload scanned Aadhar card (Ensure clear and legible scans or photos <span className="text-cyan">Front Side then Back Side</span>)</li>
                                </ul>
                                <p className="kyc-guid-head-1">Submission Tips:</p>
                                <ul className="kyc-guid-ul">
                                    <li>1. Ensure clear and legible scans or photos</li>
                                    <li>2. Upload individual documents (do not combine files)</li>
                                    <li>3. Ensure all information is visible</li>
                                </ul>
                                <p className="kyc-guid-head-1">Verification Timeline:</p>
                                <ul className="kyc-guid-ul">
                                    <li>-: Our AI tool will check and verify clear and legible scans docs immediately.</li>
                                    <li>-: If uploaded a blur PAN or Aadhar photo it will be part of review by the team and updateto you within 48 hours.</li>
                                    <li>-: You will receive an update on your KYC status via email.</li>
                                </ul>

                                <p className="kyc-guid-head-1" >By following these guidelines, you will help us expedite the verification process.</p>
                            </div>
                        </div>
                        <div className="text-center">
                            <button className="btn btn-common" onClick={()=> {setShowMdl(false); starOnboarding()}}>
                                Start KYC
                            </button>
                        </div>
                </div>
                </Modal.Body>
            </Modal>

            <Modal show={kycResMdl} centered onHide={()=>setKycResMdl(false)} >
                <div className="row">
                    <div className="col-md-12">
                        <div className="text-center">
                            <div className="kyc-result-popup-img" style={{backgroundImage: `url("/assets/kyc-result.png")`,backgroundPosition: (responseStatus.status ? '0 center':'-115px center')}}></div>
                            <label className={`w-100 pb-2 font-14 `+(responseStatus.status ? 'text-success':'text-danger')}>{responseStatus.reason}</label>
                        </div>
                    </div>
                </div>
                <Modal.Footer className="d-block">
                    <div className="text-center">
                        <button className="btn btn-common" onClick={()=> {setKycResMdl(false), setResponseStatus({status:false,reason:""})}}>
                            Close
                        </button>
                    </div>
                </Modal.Footer>
            </Modal>
        </>
    )
}