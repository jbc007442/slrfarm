import { getAuth} from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import { HeadersAdapter } from "next/dist/server/web/spec-extension/adapters/headers";
var _ = require('lodash');

export default function Kyc() {
    const {setPageLoader,authData} = useContext(ContextData)
    const [hyperKycConfig, setHyperKycConfig] =useState()
    const [hyperHandler, setHyperHandler] =useState()

    function starOnboarding() {
        if(hyperKycConfig)
        window.HyperKYCModule.launch(hyperKycConfig, hyperHandler);
    }
    
	useEffect(()=>{
        let token
        (async()=>{
            let authTkn = getAuth()
           let response= await fetch(process.env.API_URL+"get-kyc-auth-token", {
                method: 'POST',
                headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            });
            let res=await response.json()
            if(response.status == 200){
                token= res?.data ?? ''
            }
            const accessToken = token
            const workflowId="workflow_jsstRQr"
            const transactionId="123"

            const _hyperKycConfig = new window.HyperKycConfig(accessToken, workflowId, transactionId);
            setHyperKycConfig(_hyperKycConfig)
            setPageLoader(false)
        })()
	},[authData])

    useEffect(()=>{
        setHyperHandler((HyperKycResult) => {
            console.log("HyperKycResult",HyperKycResult)
            if (HyperKycResult?.Cancelled) {
              // user cancelled
                console.log(HyperKycResult?.Cancelled);
            } else if (HyperKycResult?.Failure) {
              // failure
                console.log(HyperKycResult?.Failure);
            } else if (HyperKycResult?.Success) {
              // success
                console.log(HyperKycResult?.Success);
            }
        })
	},[hyperKycConfig])
	
    return ( <>
        <script src="https://hv-camera-web-sg.s3-ap-southeast-1.amazonaws.com/hyperverge-web-sdk@6.1.1/src/sdk.min.js"></script>
        
		  <Toaster position="top-right"/>
            <div className="content-body">
                <div className="container-fluid">
                    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
                        <h3 className="font-w600 title mb-2 me-auto ">KYC Verification</h3>
                    </div>
                    <div className="row">
                        <div className="col-xl-12">
                        <div className="row page-titles mx-0">
                            <div className="col-sm-6 p-md-0">
                                <button type="button" onClick={()=> starOnboarding()}>
                                    Start Onboarding
                                </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}