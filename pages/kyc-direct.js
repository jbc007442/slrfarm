import { getAuth} from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
var _ = require('lodash');
import Link from "next/link";

export default function Kyc() {
    const {setPageLoader,authData,setIsLogout} = useContext(ContextData)
    const [hyperKycConfig, setHyperKycConfig] =useState()
    const [kycst, setKycst] =useState(0)
    const [showMdl,setShowMdl] = useState(false)


    
	useEffect(()=>{
        if(authData?.email){
            setKycst(authData?.kycStatus)
            setPageLoader(false)
        }
	},[authData])
	
    const getHyperKycToken = async() =>{
        if(authData?.email && authData?.state!=""){
            (async()=>{
                let authTkn = getAuth()
                let response= await fetch(process.env.API_URL+"get-kyc-auth-token-direct", {
                    method: 'POST',
                    headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                });
                let res=await response.json()
                if(response.status != 200 && !res?.data?.token){
                    toast.error(res.message)
                }else{
                    setKycst(res?.data?.status)
                }
            })()
        }
    }
    return ( <>
            <Toaster position="top-right"/>
            <div className="content-body">
                <div className="container-fluid">
                    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
                        <h3 className="font-w600 title mb-2 me-auto ">Dummy Verification Of KYC</h3>
                    </div>
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="row page-titles mx-0">
                                <div className="col-sm-6 p-0 d-flex align-items-center">
                                    <div className="welcome-text">
                                        <h5 className="text-black m-0">Dummy KYC Status : <span className={"text-"+(kycst == 0 ? 'info' : (kycst == 1 ? 'success' : (kycst == 2 ? 'warning' : (kycst == 3 ? 'danger' : 'primary'))))}>{kycst == 0 ? 'Pending' : (kycst == 1 ? 'Verified' : (kycst == 2 ? 'Under Review' : (kycst == 3 ? 'Rejected' : 'Not Applied')))}</span> </h5>
                                      
                                    </div>
                                </div>
                                {kycst != 1 ?
                                <div className="col-sm-6 p-0 text-end">
                                    <button type="button" className="btn btn-common" disabled={kycst == 2} onClick={()=> setShowMdl(true)}>
                                    {kycst==-1 ? "Apply For KYC" : "Retry KYC"}
                                    </button>
                                </div>
                                :''}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal show={showMdl} centered onHide={()=>setShowMdl(false)} >
                <Modal.Header closeButton>
                    <h5>{authData?.state=="" ? <span className="text-warning"><i className="fa fa-info-circle"></i> Please submit your state first <Link href="/profile"><b className="text-warning">Click Here</b></Link></span> : "KYC Guide"}</h5>
                </Modal.Header>
                <Modal.Body>
                    <div className="col-md-12">
                        {authData?.state=="" ? 
                            <div className="withoverlay"></div>
                        : ''}
                        <div className="text-center">
                            <button className="btn btn-common" onClick={()=> {setShowMdl(false); getHyperKycToken()}}>
                                Start KYC
                            </button>
                        </div>
                </div>
                </Modal.Body>
            </Modal>
        </>
    )
}