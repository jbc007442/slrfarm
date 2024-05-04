import { useState } from "react"
import Link from "next/link"
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import toast, { Toaster } from 'react-hot-toast';
import { checkEmail,setAccountVerifyToken,getAccountVerifyToken, setAuth  } from "@/utils/comman";
import { useRouter } from "next/router";
import { useContext } from "react";
import {ContextData} from "@/context/authcontext"
import {SliderCaptcha} from '@tokensuite/react-slider-captcha-v2-react';
export default function SignIn() {
    const {setAuthData} = useContext(ContextData)
    const router = useRouter()
    const [signInStep,setSignInStep] =useState(1)
    const [signInLoader,setSignInLoader] =useState(false)
    const [passTlg,setPassTlg] =useState(true)
    const [signInData,setSignInData] =useState({signInBy:1, email:'',mobile:'',code:'in',password:''})
    const [otpLoader,setOtpLoader] = useState(false)
    const [otptime,setOtptime] = useState('')
    const [otp,setOtp] = useState('')
    const [twofaotp,setTwofaotp] = useState('')
    const [loginCapcha,setLoginCapcha] = useState('')
    const getphoneData = (e) =>{
        console.log("ee->",e)
        setSignInData({...signInData,mobile:e})
    }
    const otpDuration = 120;
    let otpstinterval = ''
    const nextResendOtp=()=>{
        let countdown = otpDuration
        const minutes = Math.floor(otpDuration / 60);
        const seconds = countdown % 60;
        setOtptime(minutes+' : '+seconds+'s')
        if(otpstinterval){
            clearInterval(otpstinterval);
        }
        otpstinterval = setInterval(function(){
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setOtptime(minutes+' : '+seconds+'s')      
            if (countdown <= 0) {
              clearInterval(otpstinterval);
              setOtptime('')

            }
        }, 1000);
        
    };
    const signFirstStep = async() =>{
        if(signInLoader){
            return false
        }
        if(signInData.signInBy==1 && signInData.email == ''){
            toast.error("Enter email")
            return false
        }else if(signInData.signInBy==1 && !checkEmail(signInData.email)){
            toast.error("Invalid email")
            return false
        }else if(signInData.signInBy==2 && signInData.mobile == ''){
            toast.error("Enter mobile number")
            return false
        }else if(signInData.password == ''){
            toast.error("Enter password")
            return false
        }
        if(loginCapcha == ''){
            toast.error("Please verify you are human");
            return false
        }
        setSignInLoader(true)
        let response = await fetch(process.env.API_URL+"login", {
            method: 'POST',
            headers:{'content-type': 'application/json'},
            body:JSON.stringify({
                data:signInData
            })
        });
       
        if(response.status != 200){
            response = await response.json()
            setSignInLoader(false)
            toast.error(response.message)
            setAccountVerifyToken(response.data?.token)
            setTimeout(()=>{
                if(response.data?.verify==false){
                    router.push('/auth/verifyaccount')
                }
            },3000)
            

        }else{
            response = await response.json()
            setAccountVerifyToken(response.data?.token)
            setSignInLoader(false)
            setSignInStep(2)
            nextResendOtp()
        }
    }

  
    const sendOtp = async() =>{
        console.log('otptime',otptime)
        if(otpLoader || otptime){
            return false
        }
        setOtpLoader(true)
        let authTkn = getAccountVerifyToken()
        console.log("authTkn",authTkn)
        let response = await fetch(process.env.API_URL+(signInData.signInBy == 1 ? "send-email-otp" : "send-mobile-otp"), {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:"LOGIN"
            })
        });
        if(response.status != 200){
            response = await response.json()
            setOtpLoader(false)
            toast.error(response.message)
        }else{
            setOtpLoader(false)
            nextResendOtp()
        }
    }

    const verify = async() =>{
        if(signInLoader){
            return false
        }
        let keyWord = signInData.signInBy == 1 ? 'Email' : 'Mobile'
        if(!otp){
           toast.error("Enter "+keyWord+" OTP")
           return false
        } 
        if(otp.length != 6){
            toast.error(keyWord+" OTP length must be 6 digit")
            return false
         } 
         setSignInLoader(true)
        let authTkn = getAccountVerifyToken()
        console.log("authTkn",authTkn)
        let response = await fetch(process.env.API_URL+"verify-login", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                otp,authValue:(signInData.signInBy == 1 ? signInData.email : signInData.mobile),type:signInData.signInBy
            })
        });
        if(response.status != 200){
            response = await response.json()
            setSignInLoader(false)
            toast.error(response.message)
        }else{
            response = await response.json()
            if(response?.data?.isTwoFa){
                setSignInStep(3)
                setSignInLoader(false)
                setAccountVerifyToken(response?.data?.token)
            }else{
                setAccountVerifyToken('')
                setAuth(response?.data?.token)
                setAuthData({email:response?.data?.email})
                toast.success("Login successfully")
                setTimeout(()=>{
                    router.push('/swap')
                },2000)
            }
            
        }
    }
    const verify_twofa = async() =>{
        if(signInLoader){
            return false
        }
        if(!twofaotp){
           toast.error("Enter Two Fector Authentication Code")
           return false
        } 
        if(twofaotp.length != 6){
            toast.error("Code length must be 6 digit")
            return false
         } 
         setSignInLoader(true)
        let authTkn = getAccountVerifyToken()
        console.log("authTkn",authTkn)
        let response = await fetch(process.env.API_URL+"verify-twofa-auth", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                otp:twofaotp
            })
        });
        if(response.status != 200){
            response = await response.json()
            setSignInLoader(false)
            toast.error(response.message)
        }else{
            response = await response.json()
            setAccountVerifyToken('')
            setAuth(response?.data?.token)
            setAuthData({email:response?.data?.email})
            toast.success("Login successfully")
            setTimeout(()=>{
                router.push('/swap')
            },2000)
        }
    }
    function verifiedCallback(token) {
        console.log("token",token)
        setLoginCapcha(token);
      }
    return (
		<>
        <Toaster/>
            {signInStep == 1 ? 
                <>
                    <h6 className="text-center mb-1">Login your account</h6>
                    <div className="card-body p-0">
                        <div className="custom-tab-1">
                            <ul className="nav nav-tabs">
                                <li className="nav-item w-50 text-center" onClick={()=> setSignInData({...signInData,signInBy:1})}>
                                    <a className="nav-link active" data-bs-toggle="tab" href="#home1"><i className="la la-mail-bulk me-2"></i> Email</a>
                                </li>
                                <li className="nav-item w-50 text-center" onClick={()=> setSignInData({...signInData,signInBy:2})}>
                                    <a className="nav-link" data-bs-toggle="tab" href="#profile1"><i className="la la-phone me-2"></i> Mobile</a>
                                </li>
                            </ul>
                            <div className="tab-content pt-3">
                                <div className="tab-pane fade show active" id="home1" role="tabpanel">
                                    <div className="form-group">
                                        <label className="mb-1"><strong>Email</strong></label>
                                        <input type="text" className="form-control" value={signInData.email} onKeyDown={e => e.key === 'Enter' &&  signFirstStep()} onChange={(e) => setSignInData({...signInData,email:e.target.value})} placeholder="Email"/>
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="profile1">
                                    <div className="form-group">
                                        <label className="mb-1"><strong>Mobile</strong></label>
                                        <PhoneInput searchclassName={true}  className="w-100" onKeyDown={e => e.key === 'Enter' &&  signFirstStep()} value={signInData.mobile} country={signInData.code}
                                                            onChange={(e) => getphoneData(e)} />
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="mb-1"><strong>Password</strong></label>
                        <div className="input-group">
                            <input type={passTlg ? "password" : "text"} className="form-control" value={signInData.password} onKeyDown={e => e.key === 'Enter' &&  signFirstStep()} onChange={(e) => setSignInData({...signInData,password:e.target.value})} placeholder="Password"/>
                            <div className="input-group-text" onClick={()=>setPassTlg(!passTlg)}><i className={"fa fa-"+(!passTlg ? 'eye': 'eye-slash')+""}></i></div>
                        </div>
                    </div>
                    <SliderCaptcha
                    create={process.env.BASE_URL+"api/capcha/create"}
                    verify={process.env.BASE_URL+"api/capcha/verify"}
                    callback={verifiedCallback}
                  />
                    <div className="text-center mt-3">
                        <button className="btn auth-btnsub auth-btn btn-block" onClick={()=>signFirstStep()} disabled={signInLoader}><span>{signInLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Next"}</span></button>
                    </div>
                    
                    <div className="new-account mt-2">
                        <p className="mb-0">Don't have an account? <Link href="/auth/register"  className="text-primary"> Register</Link> <Link className="text-primary float-end" href="/auth/forgotpassword">Forgot password?</Link></p>
                        <p className="mb-2"><Link href={process.env.MIGRATEIFV}  className="text-primary" target="_blank"> MigrateIFV Login </Link></p>
                    </div>
                </> :
                (signInStep == 2 ?
                    <>
                    <h6 className="text-center">OTP Verification</h6>
                    <div>
                    <p>If you haven't received the OTP,Click 'Resend OTP' to receive OTP on your {signInData.signInBy==1 ? "email" : "mobile"}.</p>
                    </div>
                    {signInData.signInBy==1 ? <div className="form-group">
                        <label className="mb-1"><strong>Email OTP</strong></label>
                        <input type="text" onKeyDown={e => e.key === 'Enter' &&  verify()} value={otp} onChange={(e)=>setOtp(e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1'))} maxLength={6} className="form-control" placeholder="Email OTP"/>
                        <div className={"mt-1 text-end text-custom "+(!otptime ? 'cursor-pointer' : '')} onClick={()=>{!otptime ? sendOtp() : ''}}><span>{otpLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {otptime  ? 'Resend after ' : 'Resend OTP'} {otptime}</span></div>
                    </div> : 
                    <div className="form-group">
                        <label className="mb-1"><strong>Mobile OTP</strong></label>
                        <input type="text" onKeyDown={e => e.key === 'Enter' &&  verify()} value={otp} onChange={(e)=>setOtp(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} maxLength={6} className="form-control" placeholder="Mobile OTP"/>
                        <div className={"mt-1 text-end text-custom "+(!otptime ? 'cursor-pointer' : '')} onClick={()=>{!otptime ? sendOtp() : ''}}><span>{otpLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {otptime  ? 'Resend after ' : 'Resend OTP'} {otptime}</span></div>
                    </div>
                    }
                    <div className="text-center mt-3 mb-2">
                        <button className="btn auth-btnsub auth-btn btn-block" onClick={()=>verify()} disabled={signInLoader}> {signInLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Submit"}</button>
                    </div>
                </>   
                : 
                <>
                    <h6 className="text-center"></h6>
                    <div>
                        <p>Enter the code generated in your Authenticator App</p>
                    </div>
                    <div className="form-group">
                        <label className="mb-1"><strong>Two-Factor Authentication</strong></label>
                        <input type="text" onKeyDown={e => e.key === 'Enter' &&  verify_twofa()} value={twofaotp} onChange={(e)=>setTwofaotp(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} maxLength={6} className="form-control" placeholder="Enter 2Fa Code"/>
                    </div>
                    <div className="text-center mt-3 mb-2">
                        <button className="btn auth-btnsub auth-btn btn-block" onClick={()=>verify_twofa()} disabled={signInLoader}> {signInLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Submit"}</button>
                    </div>
                </>
                )
                }
            </>	 
    )
}