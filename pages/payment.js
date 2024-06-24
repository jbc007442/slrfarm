import { useState,useContext,useEffect } from "react"
import {ContextData} from "@/context/authcontext"
import toast, { Toaster } from 'react-hot-toast';


export default function Kyc() {
    const {setPageLoader,authData} = useContext(ContextData)
    const [amount,setAmount] = useState(0)
	useEffect(()=>{
        setPageLoader(false)
	},[])
	

    const payment=async ()=>{
        setPageLoader(false)
        let response = await fetch(`${process.env.API_URL}payment/generate-token`, {
            method: "POST",
            headers:{'content-type': 'application/json'},
            body: JSON.stringify({amount:amount,currency:"INR"})
        })
        //console.log("pay response",response)
        if(response.status == 200){
            let tokenData = await response.json()

            Layer.checkout({
                token: tokenData.data,
                accesskey: "e25b0c40-e7a3-11ee-bbe4-bdaa930a841d",
                theme: {
                    logo : "https://open-logo.png",
                    color: "#3d9080",
                    error_color : "#ff2b2b"
                }
            },
            function(response) {
                //console.log("responseeee-----",response)
                if (response.status == "captured") {
                    // response.payment_token_id
                    // response.payment_id
                    window.location.href = "success_redirect_url";

                } else if (response.status == "created") {

                } else if (response.status == "pending") {


                } else if (response.status == "failed") {
                    window.location.href = "failure_redirect_url";

                } else if (response.status == "cancelled") {
                    window.location.href = "cancel_redirect_url";
                }
            },
            function(err) {
                //integration errors
            }
            );
        }
    }
    return (
		<>
        <script id="context" type="text/javascript" src="https://sandbox-payments.open.money/layer"></script>
     
		  <Toaster position="top-right"/>
            <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">KYC Verification</h3>
				</div>
				<div className="row">
					<div className="col-xl-12"></div>
                    <div className="form-group">
                        <label className="mb-1"><strong>Amount</strong></label>
                        <div className="input-group">
                            <input type="text" className="form-control" value={amount} onKeyDown={e => e.key === 'Enter' &&  payment()} onChange={(e) => setAmount(e.target.value)} placeholder="Enter AAmount"/>
                            
                        </div>
                    </div>
                    <button onClick={payment} >Payment</button>
				</div>
			</div>
		</div>
        </>	 
    )
}