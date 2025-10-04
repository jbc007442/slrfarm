"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import 'react-phone-input-2/lib/style.css'
import toast, { Toaster } from 'react-hot-toast';
import { getAccountVerifyToken, setAccountVerifyToken } from "@/utils/comman";
import { useRouter } from "next/navigation";
// import {SliderCaptcha} from '@tokensuite/react-slider-captcha-v2-react';
export default function VerifyAccount() {
    const router = useRouter()
    const [mobileLoader,setMobileLoader] = useState(false)
    const [emailLoader,setEmailLoader] = useState(false)
    const [verifyLoader,setVerifyLoader] = useState(false)
    const [otpData,setOtpData] =useState({mobileOtp:'',emailOtp:''})
    const [mobileOtptime,setMobileOtptime] = useState('')
    const [emailOtptime,setEmailOtptime] = useState('')
    const mobileDuration = 120;
    const [capchaTkn,setCapchaTkn] =useState('')
    function verifiedCallback(token) {
        setCapchaTkn(token);
      }
    let stinterval = ''
    const nextMobileResendOtp=()=>{
        let countdown = mobileDuration
        const minutes = Math.floor(mobileDuration / 60);
        const seconds = countdown % 60;
        setMobileOtptime(minutes+' : '+seconds+'s')
        if(stinterval){
            clearInterval(stinterval);
        }
        stinterval = setInterval(function(){
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setMobileOtptime(minutes+' : '+seconds+'s')      
            if (countdown <= 0) {
              clearInterval(stinterval);
              setMobileOtptime('')

            }
        }, 1000);
        
    };
    const sendMobileOtp = async() =>{
        if(mobileLoader || mobileOtptime){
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
            setMobileLoader(false)
            nextMobileResendOtp()
        }
    }

    const emailDuration = 120;
    let emailstinterval = ''
    const nextEmailResendOtp=()=>{
        let countdown = emailDuration
        const minutes = Math.floor(emailDuration / 60);
        const seconds = countdown % 60;
        setEmailOtptime(minutes+' : '+seconds+'s')
        if(emailstinterval){
            clearInterval(emailstinterval);
        }
        emailstinterval = setInterval(function(){
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setEmailOtptime(minutes+' : '+seconds+'s')      
            if (countdown <= 0) {
              clearInterval(emailstinterval);
              setEmailOtptime('')

            }
        }, 1000);
        
    };
    useEffect(()=>{
        nextMobileResendOtp()
        nextEmailResendOtp()
    },[])
    const sendEmailOtp = async() =>{
        if(emailLoader || emailOtptime){
            return false
        }
        setEmailLoader(true)
        let authTkn = getAccountVerifyToken()
        let response = await fetch(process.env.API_URL+"send-email-otp", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:"VERIFY-ACCOUNT"
            })
        });
        if(response.status != 200){
            response = await response.json()
            setEmailLoader(false)
            toast.error(response.message)
        }else{
            setEmailLoader(false)
            nextEmailResendOtp()
        }
    }

    const verify = async() =>{
        if(verifyLoader){
            return false
        }
        if(!otpData.mobileOtp){
           toast.error("Enter mobile OTP")
           return false
        } 
        if(otpData.mobileOtp.length != 6){
            toast.error("Mobile OTP length must be 6 digit")
            return false
         } 
        if(!otpData.emailOtp){
            toast.error("Enter email OTP")
            return false
        } 
        if(otpData.emailOtp.length != 6){
            toast.error("Email OTP length must be 6 digit")
            return false
         } 
         if(capchaTkn == ''){
            toast.error("Please verify you are human");
            return false
        }
        setVerifyLoader(true)
        let authTkn = getAccountVerifyToken()
      
        let response = await fetch(process.env.API_URL+"verify-account", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                mobileOtp:otpData.mobileOtp,emailOtp:otpData.emailOtp
            })
        });
        if(response.status != 200){
            response = await response.json()
            setVerifyLoader(false)
            toast.error(response.message)
            if(response.data == 2){
                setTimeout(()=>{
                    router.push('/auth/login')
                },2000)
            }
        }else{
            setAccountVerifyToken('')
            toast.success("Your account has been verified successfully")
            setTimeout(()=>{
                router.push('/auth/login')
            },2000)
        }
    }
    return (
		<>
        <Toaster/>
        <div className='mainPage'>
            <div className='container'>
                <div className='justify-content-center m-auto row authform'>
                    <div><Link href="/auth/login"><button className='btn-common wow fadeInUp'  data-wow-delay="0.2s"><i className='fa fa-arrow-circle-left'></i> Back</button></Link></div>
                    <div className='col-md-6 align-items-center d-flex'><img className='wow fadeInUp' data-wow-delay="0.2s" src="/assets/images/login.png"/></div>
                    <div className='col-md-6'>
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="section-title section-title-center">
                                    <h3 className="wow fadeInUp">OTP Verification</h3>
                                    <h6 className="wow fadeInUp mb-5 subheading" data-wow-delay="0.2s" data-cursor="-opaque">
                                    Having trouble? Click &apos;Resend OTP&apos; to get another verification code. Enter both to verify and activate your account.
                                    </h6>
                                </div>
                            </div>
                        </div>
                        <div className="row mt-3 wow fadeInUp" data-wow-delay="0.3s" data-cursor="-opaque">
                            <div className="form-group">
                                <label className="mb-1"><strong>Mobile OTP</strong></label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' &&  verify()} maxLength={6} className="form-control" placeholder="Mobile OTP" value={otpData.mobileOtp} onChange={(e)=>setOtpData({...otpData,mobileOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                <div className={"mt-1 text-end text-info "+(!mobileOtptime ? 'cursor-pointer' : '')} onClick={()=>{!mobileOtptime ? sendMobileOtp() : ''}}><span>{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime  ? 'Resend after ' : 'Resend OTP'} {mobileOtptime}</span></div>
                            </div>
                            <div className="form-group">
                                <label className="mb-1"><strong>Email OTP</strong></label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' &&  verify()} maxLength={6} className="form-control" placeholder="Email OTP" value={otpData.emailOtp} onChange={(e)=>setOtpData({...otpData,emailOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                <div className={"mt-1 text-end text-info "+(!emailOtptime ? 'cursor-pointer' : '')} onClick={()=>{!emailOtptime ? sendEmailOtp() : ''}}><span>{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime  ? 'Resend after ' : 'Resend OTP'} {emailOtptime}</span></div>
                            </div>
                            {/* <SliderCaptcha
                                create={process.env.BASE_URL+"api/capcha/create"}
                                verify={process.env.BASE_URL+"api/capcha/verify"}
                                callback={verifiedCallback}
                            /> */}
                            <div className="col-md-3 col-md-4 m-auto text-center">
                                <button className="btn-primary-grediant w-100" disabled={verifyLoader} onClick={()=>verify()}>{verifyLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Verify"}</button>
                            </div>
                        
                            <div className="new-account mt-3">
                                <p>Already have an account? <Link href="/auth/login" className="text-primary">Login</Link></p>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
                
            </>	 
    )
}