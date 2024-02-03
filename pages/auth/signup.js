import { useState } from "react"
import Link from "next/link"
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import toast, { Toaster } from 'react-hot-toast';
import { checkEmail } from "@/utils/comman";
export default function SignUp() {
    const [signUpStep,setSignUpStep] =useState(1)
    const [signUpLoader,setSignUpLoader] =useState(false)
    const [passTlg,setPassTlg] =useState(true)
    const [cfmpassTlg,setCfmpassTlg] =useState(true)
    const [signUpData,setSignUpData] =useState({username:'',email:'',mobile:'',code:'in',password:'',cfmPassword:''})
    const getphoneData = (e) =>{
        console.log("ee->",e)
        setSignUpData({...signUpData,mobile:e})
    }
    let passerror = '';
    const chk_psw = () =>{
        let v = signUpData.password,
            cap = /[A-Z]/,
            lower = /[a-z]/,
            digit = /[0-9]/,
            spchar = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
            if(v == '' || v == undefined){
                $("#er1").addClass('text-danger').removeClass('text-success');
                $("#er2").addClass('text-danger').removeClass('text-success');
                $("#er3").addClass('text-danger').removeClass('text-success');
                $("#er4").addClass('text-danger').removeClass('text-success');
                $("#er5").addClass('text-danger').removeClass('text-success');
                
            }else {
                var c = v.length;
                $("#er1").addClass(v.match(digit) ? 'text-success' : 'text-danger').removeClass(v.match(digit) ? 'text-danger' : 'text-success');
                $("#er2").addClass(v.match(lower) ? 'text-success' : 'text-danger').removeClass(v.match(lower) ? 'text-danger' : 'text-success');
                $("#er3").addClass(v.match(spchar) ? 'text-success' : 'text-danger').removeClass(v.match(spchar) ? 'text-danger' : 'text-success');
                $("#er4").addClass(c < 8 || c > 32 ? 'text-danger' : 'text-success').removeClass(c < 8 || c > 32 ? 'text-success' : 'text-danger');
                $("#er5").addClass(v.match(cap) ? 'text-success' : 'text-danger').removeClass(v.match(cap) ? 'text-danger' : 'text-success');
                if ($("#er1").hasClass('text-success') && $("#er2").hasClass('text-success') && $("#er3").hasClass('text-success') && $("#er4").hasClass('text-success') && $("#er5").hasClass('text-success')) {
                  passerror = '';
                } else {
                  passerror = "Password should contain 8 - 32 character,contains capital, lowercase, number and special character";
                }
            }
        }
    
    const signFirstStep = async() =>{
        if(signUpLoader){
            return false
        }
        if(signUpData.username == ''){
            toast.error("Enter username")
            return false
        }else if(signUpData.email == ''){
            toast.error("Enter email")
            return false
        }else if(!checkEmail(signUpData.email)){
            toast.error("Invalid email")
            return false
        }else if(signUpData.mobile == ''){
            toast.error("Enter mobile number")
            return false
        }else if(signUpData.password == ''){
            toast.error("Enter password")
            return false
        }else if(passerror != ''){
            toast.error(passerror)
            return false
        }else if(signUpData.cfmPassword == ''){
            toast.error("Enter confirm password")
            return false
        }else if(signUpData.password != signUpData.cfmPassword){
            toast.error("Password & Confirm password not match")
            return false
        }
        setSignUpLoader(true)
        let response = await fetch(process.env.API_URL+"register", {
            method: 'POST',
            headers:{'content-type': 'application/json'},
            body:JSON.stringify({
                data:signUpData
            })
        });
       
        if(response.status != 200){
            response = await response.json()
            setSignUpLoader(false)
            toast.error(response.message)
        }else{
            toast.success("Registration successfully")
            setSignUpLoader(false)
            setSignUpStep(2)
        }
    }
    return (
		<>
        <Toaster/>
            {signUpStep == 1 ? <>
                <h4 className="text-center mb-4">Sign up your account</h4>
                <div className="form-group">
                    <label className="mb-1"><strong>Username</strong></label>
                    <input type="text" className="form-control" value={signUpData.username} onKeyDown={e => e.key === 'Enter' &&  signFirstStep()} onChange={(e) => setSignUpData({...signUpData,username:e.target.value})} placeholder="Username"/>
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Email</strong></label>
                    <input type="text" className="form-control" value={signUpData.email} onKeyDown={e => e.key === 'Enter' &&  signFirstStep()} onChange={(e) => setSignUpData({...signUpData,email:e.target.value})} placeholder="Email"/>
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Mobile</strong></label>
                    <PhoneInput searchclass={true}  className="w-100" onKeyDown={e => e.key === 'Enter' &&  signFirstStep()} value={signUpData.mobile} country={signUpData.code}
                                        onChange={(e) => getphoneData(e)} />
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Password</strong></label>
                    <div className="input-group">
                        <input type={passTlg ? "password" : "text"} className="form-control" value={signUpData.password} onKeyDown={e => e.key === 'Enter' &&  signFirstStep()} onKeyUp={chk_psw} onChange={(e) => setSignUpData({...signUpData,password:e.target.value})} placeholder="Password"/>
                        <div class="input-group-text" onClick={()=>setPassTlg(!passTlg)}><i className={"fa fa-"+(passTlg ? 'eye': 'eye-slash')+""}></i></div>
                    </div>
                    <div className="mt-2">
                        <p>
                        At least <span id="er4">8 to 32 characters </span> long with <span id="er5">one uppercase letter</span>, <span id="er2">one lowercase letter</span>, <span id="er3">one special character</span>, and <span id="er1">one number</span>.
                        </p>
                    </div>
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Confirm Password</strong></label>
                    <div className="input-group">
                    <input type={cfmpassTlg ? "password" : "text"} className="form-control" value={signUpData.cfmPassword} onKeyDown={e => e.key === 'Enter' &&  signFirstStep()}  onChange={(e) => setSignUpData({...signUpData,cfmPassword:e.target.value})} placeholder="Confirm Password"/>
                    <div class="input-group-text" onClick={()=>setCfmpassTlg(!cfmpassTlg)}><i className={"fa fa-"+(cfmpassTlg ? 'eye': 'eye-slash')+""}></i></div>

                    </div>
                </div>
                <div className="text-center mt-4">
                    <button className="btn btn-primary btn-block" disabled={signUpLoader} onClick={()=>signFirstStep()}>{signUpLoader ? <i className={"fa fa-circle-notch fa-spin"}></i> : "Next"}</button>
                </div>
                <div className="new-account mt-3">
                <p>Already have an account? <Link href="/auth/signin" className="text-primary">Sign in</Link></p>
                </div>
                </>:
                <>
                <h4 className="text-center mb-4">OTP Verification</h4>
                <div>
                   <p>Click 'Send OTP' to receive codes on your email and mobile. Enter both to verify and activate your account.</p>
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Mobile OTP</strong></label>
                    <input type="text" className="form-control" placeholder="Mobile OTP"/>
                    <div class="mt-1 text-end text-orange"><span>Send OTP</span></div>
                </div>
                <div className="form-group">
                    <label className="mb-1"><strong>Email OTP</strong></label>
                    <input type="text" className="form-control" placeholder="Email OTP"/>
                    <div class="mt-1 text-end text-orange"><span>Send OTP</span></div>
                </div>
                <div className="text-center mt-4">
                    <button className="btn btn-primary btn-block" disabled={signUpLoader}>{signUpLoader ? <i className={"fa fa-circle-notch fa-spin"}></i> : "Submit"}</button>
                </div>
                <div className="new-account mt-3">
                    <p>Already have an account? <Link href="/auth/signin" className="text-primary">Sign in</Link></p>
                </div>
                </>
                }
            </>	 
    )
}