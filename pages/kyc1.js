import { getAuth} from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
var _ = require('lodash');

export default function Kyc() {
    /* START OF EXCEL */
    const downloadExcelFile = () => {
        fetch(process.env.API_URL+'/download')
          .then(response => {
            const filename = response.headers.get('Content-Disposition').split('filename=')[1];
            response.blob().then(blob => {
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = filename;
              document.body.appendChild(a);
              a.click();
              window.URL.revokeObjectURL(url);
            });
          })
          .catch(error => console.error('Error downloading Excel file:', error));
      };

/* END OF EXCEL */

    const {setPageLoader,authData} = useContext(ContextData)
    const [hyperKycConfig, setHyperKycConfig] =useState()

    function starOnboarding() {
        if(hyperKycConfig){
            const handler = async (HyperKycResult) => {
                console.log("HyperKycResult",HyperKycResult)
                let response= await fetch(process.env.API_URL+"update-kyc-status", {
                    method: 'POST',
                    headers:{'content-type': 'application/json',},
                    body:JSON.stringify(HyperKycResult)
                });
                let res=await response.json()
                if(res.status==1){
                    toast.success(res.message)
                }else{
                    toast.error(res.message)
                }
            }
            window.HyperKYCModule.launch(hyperKycConfig, handler);
        }
    }
    
	useEffect(()=>{
        let token
        let transactionId
        (async()=>{
           let authTkn = getAuth()
           let response= await fetch(process.env.API_URL+"get-kyc-auth-token", {
                method: 'POST',
                headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            });
            let res=await response.json()
            if(res?.data?.token){
                token= res?.data?.token ?? ''
                transactionId= res?.data?.transactionId ?? ''
            }
            const accessToken = token
            const workflowId="workflow_jsstRQr"

            const _hyperKycConfig = new window.HyperKycConfig(accessToken, workflowId, transactionId);
            setHyperKycConfig(_hyperKycConfig)
            setPageLoader(false)
        })()
	},[authData])
	
    return ( <>
        <script src="https://hv-camera-web-sg.s3-ap-southeast-1.amazonaws.com/hyperverge-web-sdk@8.1.0/src/sdk.min.js"></script>
        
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

                                <button onClick={downloadExcelFile}>Download Excel File</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}