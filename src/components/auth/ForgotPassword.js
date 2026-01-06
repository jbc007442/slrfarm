'use client'
import { useEffect, useState, useContext } from "react"
import 'react-phone-input-2/lib/style.css'
import toast from 'react-hot-toast';
import { checkEmail, setAccountVerifyToken, getAccountVerifyToken } from "@/utils/comman";
import { useRouter } from "next/navigation";
import Modal from 'react-bootstrap/Modal';
import AuthHeader from "./AuthHeader";
import Register from "./Register";
import { ContextData } from "@/context/authcontext"
import { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function ForgotPassword({ openMdl }) {
    const reRef = useRef(null);
    const { authData } = useContext(ContextData)
    const router = useRouter()
    const [signInStep, setSignInStep] = useState(1)
    const [signInLoader, setSignInLoader] = useState(false)
    const [passTlg, setPassTlg] = useState(true)
    const [cfmpassTlg, setCfmpassTlg] = useState(true)
    const [capchaTkn, setCapchaTkn] = useState('')
    const [capchaResetTkn, setCapchaResetTkn] = useState('')
    const [isTwoFa, setIsTwoFa] = useState(false)
    const [showMdl, setShowMdl] = useState(openMdl)
    const [forgotpass, setforgotpass] = useState({ email: '' })
    const [otpLoader, setOtpLoader] = useState(false)
    const [otptime, setOtptime] = useState('')
    const [resetdata, setResetdata] = useState({ otp: '', newpass: '', cfmpass: '', twoFaOtp: '' })
    const [openMdlReg, setOpenMdlReg] = useState(false)
    const otpDuration = 120;
    let otpstinterval = ''
    useEffect(() => {
        setShowMdl(openMdl)
    }, [openMdl])
    const nextResendOtp = () => {
        let countdown = otpDuration
        const minutes = Math.floor(otpDuration / 60);
        const seconds = countdown % 60;
        setOtptime(minutes + ' : ' + seconds + 's')
        if (otpstinterval) {
            clearInterval(otpstinterval);
        }
        otpstinterval = setInterval(function () {
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setOtptime(minutes + ' : ' + seconds + 's')
            if (countdown <= 0) {
                clearInterval(otpstinterval);
                setOtptime('')

            }
        }, 1000);

    };
    const signFirstStep = async () => {
        if (signInLoader) {
            return false
        }
        if (forgotpass.email == '') {
            toast.error("Enter email")
            return false
        } else if (!checkEmail(forgotpass.email)) {
            toast.error("Invalid email")
            return false
        }
        const re_token = await reRef.current.executeAsync();
        reRef.current.reset();
        setSignInLoader(true)
        let response = await fetch(process.env.API_URL + "forgot-password", {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                email: forgotpass.email,
                re_token
            })
        });

        if (response.status != 200) {
            response = await response.json()
            setSignInLoader(false)
            toast.error(response.message)
        } else {
            response = await response.json()
            setAccountVerifyToken(response.data?.token)
            setIsTwoFa(response.data?.isTwoFa)
            setSignInLoader(false)
            setSignInStep(2)
            nextResendOtp()
        }
    }


    const sendOtp = async () => {
        if (otpLoader || otptime) {
            return false
        }
        setOtpLoader(true)
        let authTkn = getAccountVerifyToken()
        let response = await fetch(process.env.API_URL + "send-email-otp", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                type: "FORGOT-PASSWORD"
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setOtpLoader(false)
            toast.error(response.message)
        } else {
            setOtpLoader(false)
            nextResendOtp()
        }
    }
    let passerror = '';
    const chk_psw = () => {
        let v = resetdata.newpass,
            cap = /[A-Z]/,
            lower = /[a-z]/,
            digit = /[0-9]/,
            spchar = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;

        if (v == '' || v == undefined) {
            $("#er1").addClass('text-danger').removeClass('text-success');
            $("#er2").addClass('text-danger').removeClass('text-success');
            $("#er3").addClass('text-danger').removeClass('text-success');
            $("#er4").addClass('text-danger').removeClass('text-success');
            $("#er5").addClass('text-danger').removeClass('text-success');

        } else {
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
    const resetpassword = async () => {
        if (signInLoader) {
            return false
        }
        if (!resetdata.otp) {
            toast.error("Enter email OTP")
            return false
        }
        if (resetdata.otp.length != 6) {
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if (resetdata.newpass == '') {
            toast.error("Enter new password")
            return false
        }
        if (passerror != '') {
            toast.error(passerror)
            return false
        }
        if (resetdata.cfmpass == '') {
            toast.error("Enter confirm password")
            return false
        }
        if (resetdata.newpass != resetdata.cfmpass) {
            toast.error("New password & Confirm password not match")
            return false
        }
        if (isTwoFa && !resetdata.twoFaOtp) {
            toast.error("Enter 2Fa Code")
            return false
        }
        if (isTwoFa && resetdata.twoFaOtp.length != 6) {
            toast.error("2Fa Code length must be 6 digit")
            return false
        }
        const re_token = await reRef.current.executeAsync();
        reRef.current.reset();
        setSignInLoader(true)
        let authTkn = getAccountVerifyToken()
        let response = await fetch(process.env.API_URL + "reset-password", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                otp: resetdata.otp, email: forgotpass.email, password: resetdata.newpass, twoFaOtp: resetdata.twoFaOtp, isTwoFa, re_token
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setSignInLoader(false)
            toast.error(response.message)
        } else {
            response = await response.json()
            setAccountVerifyToken('')
            toast.success("Password has been reset successfully")
            setTimeout(() => {
                window.location.reload()
            }, 3000)
        }
    }
    const handleModel = (t) => {
        setShowMdl(t)
        setforgotpass({ email: "" })

    }
    return (
        <>
            {!authData?.email && <>
                <Modal show={showMdl} centered onHide={() => handleModel(false)}>
                    <Modal.Body>
                        {signInStep == 1 ? <>
                            <AuthHeader text="Forgot Password" subtext="Enter your email and forgot password" />
                            <div className="row mt-3">
                                <div className="col-md-12 mb-3">
                                    <div className="form-group">
                                        <label className="mb-1">Email</label>
                                        <div className='input-icon'>
                                            <i className='fa fa-envelope'></i>
                                            <input type="text" className="form-control" value={forgotpass.email} onKeyDown={e => e.key === 'Enter' && signFirstStep()} onChange={(e) => setforgotpass({ ...forgotpass, email: e.target.value })} placeholder="Email" />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <button className="btn-theme" onClick={() => signFirstStep()} disabled={signInLoader}>{signInLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Next"}</button>
                                </div>
                                <div className="col-md-12 text-right mt-3">
                                    <p className="mb-0 auth-info">Don't have an account? <span onClick={() => { handleModel(false); setOpenMdlReg(true) }} className="text-primary cursor-pointer">Register</span></p>
                                </div>
                            </div>
                        </> :
                            <>
                                <AuthHeader text="Reset password" subtext="Enter the OTP sent to your email to create a new password" />
                                <div className="row mt-3">
                                    <div className="col-md-12">
                                        <div className="form-group">
                                            <label className="mb-1">Email OTP</label>
                                            <input type="text" value={resetdata.otp} onKeyDown={e => e.key === 'Enter' && resetpassword()} onChange={(e) => setResetdata({ ...resetdata, otp: e.target.value })} maxLength={6} className="form-control" placeholder="Email OTP" />
                                            <div className={"mt-1 auth-info text-right " + (!otptime ? 'cursor-pointer' : '')} onClick={() => { !otptime ? sendOtp() : '' }}><span>{otpLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {otptime ? 'Resend after ' : 'Resend OTP'} <span className="text-primary">{otptime}</span></span></div>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-group">
                                            <label className="mb-1">New Password</label>
                                            <div className="input-group">
                                                <input type={passTlg ? "password" : "text"} className="form-control" value={resetdata.newpass} onKeyDown={e => e.key === 'Enter' && resetpassword()} onKeyUp={chk_psw} onChange={(e) => setResetdata({ ...resetdata, newpass: e.target.value })} placeholder="Create a strong password" />
                                                <div className="input-group-text" onClick={() => setPassTlg(!passTlg)}><i className={"fa fa-" + (!passTlg ? 'eye' : 'eye-slash') + ""}></i></div>
                                            </div>
                                            <div className="mt-2">
                                                <p className="pass-valid-info">
                                                    At least <span id="er4">8 to 32 characters </span> long with <span id="er5">one uppercase letter</span>, <span id="er2">one lowercase letter</span>, <span id="er3">one special character</span>, and <span id="er1">one number</span>.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12 mb-3">
                                        <div className="form-group">
                                            <label className="mb-1">Confirm Password</label>
                                            <div className="input-group">
                                                <input type={cfmpassTlg ? "password" : "text"} className="form-control" value={resetdata.cfmpass} onKeyDown={e => e.key === 'Enter' && resetpassword()} onChange={(e) => setResetdata({ ...resetdata, cfmpass: e.target.value })} placeholder="Re-enter your password" />
                                                <div className="input-group-text" onClick={() => setCfmpassTlg(!cfmpassTlg)}><i className={"fa fa-" + (!cfmpassTlg ? 'eye' : 'eye-slash') + ""}></i></div>
                                            </div>
                                        </div>
                                    </div>
                                    {isTwoFa ?
                                        <div className="col-md-12 mb-3">
                                            <div className="form-group">
                                                <label className="mb-1">Two-Factor Authentication</label>
                                                <input type="text" value={resetdata.twoFaOtp} onKeyDown={e => e.key === 'Enter' && resetpassword()} onChange={(e) => setResetdata({ ...resetdata, twoFaOtp: e.target.value })} maxLength={6} className="form-control" placeholder="Enter 2Fa Code" />
                                            </div>
                                        </div>
                                        : ''}
                                    <div className="col-md-12 mb-3">
                                        <button className="btn-theme" onClick={() => resetpassword()} disabled={signInLoader}> {signInLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Submit"}</button>
                                    </div>
                                    <div className="col-md-12 text-center">
                                        <p className="mb-0 text-primary">Back To Login</p>
                                    </div>
                                </div>
                            </>
                        }
                    </Modal.Body>
                </Modal>
                {openMdlReg ? <Register openMdl={openMdlReg} closeRegMdl={() => setOpenMdlReg(false)} /> : ''}</>
            }
            <ReCAPTCHA sitekey={process.env.SITE_KEY} size="invisible" ref={reRef} />
        </>
    )
}