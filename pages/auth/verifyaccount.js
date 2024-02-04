import { useState } from "react"
import Link from "next/link"
import 'react-phone-input-2/lib/style.css'
import toast, { Toaster } from 'react-hot-toast';
import Cookies from 'js-cookie';
import { getAccountVerifyToken } from "@/utils/comman";
export default function SignUp() {
    const [mobileLoader,setMobileLoader] = useState(false)
    const [otpData,setOtpData] =useState({mobileOtp:'',emailOtp:''})
    const [mobileOtpStatus,setMobileOtpStatus] = useState({sendStatus:true,time:''})
    const mobileDuration = 120;
    let stinterval = ''
    const nextResendOtp=()=>{
        let countdown = mobileDuration
        const minutes = Math.floor(mobileDuration / 60);
        const seconds = countdown % 60;
        setMobileOtpStatus({sendStatus:false,time:minutes+'M : '+seconds+'s'})
        if(stinterval){
            clearInterval(stinterval);
        }
        stinterval = setInterval(function(){
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setMobileOtpStatus({...mobileOtpStatus,time:minutes+'M : '+seconds+'s'})      
            if (countdown <= 0) {
              clearInterval(stinterval);
              setMobileOtpStatus({sendStatus:true,time:''})

            }
        }, 1000);
        
    };
    const sendMobileOtp = async() =>{
        if(mobileLoader || !mobileOtpStatus.sendStatus){
            return false
        }
        setMobileLoader(true)
        let authTkn = getAccountVerifyToken()
        let response = await fetch(process.env.API_URL+"send-mobile-otp", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                a:0
            })
        });
        if(response.status != 200){
            response = await response.json()
            setMobileLoader(false)
            toast.error(response.message)
        }else{
            nextResendOtp()
        }
    }
    return (
		<>
        <Toaster/>
                <h4 className="text-center mb-4">OTP Verification</h4>
                <div>
                   <p>Click 'Send OTP' to receive codes on your email and mobile. Enter both to verify and activate your account.</p>
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Mobile OTP</strong></label>
                    <input type="text" className="form-control" placeholder="Mobile OTP"/>
                    <div class="mt-1 text-end text-orange cursor-pointer" onClick={()=>sendMobileOtp()}><span>Send OTP {mobileOtpStatus.time}</span></div>
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Email OTP</strong></label>
                    <input type="text" className="form-control" placeholder="Email OTP"/>
                    <div class="mt-1 text-end text-orange"><span>Send OTP</span></div>
                </div>
                <div className="text-center mt-4">
                    <button className="btn btn-primary btn-block">Submit</button>
                </div>
                <div className="new-account mt-3">
                    <p>Already have an account? <Link href="/auth/signin" className="text-primary">Sign in</Link></p>
                </div>
            </>	 
    )
}