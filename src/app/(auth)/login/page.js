'use client'
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import toast from 'react-hot-toast';
import { checkEmail, setAccountVerifyToken, getAccountVerifyToken, setAuth } from "@/utils/comman";
import { useContext } from "react";
import { ContextData } from "@/context/authcontext"
import AuthHeader from "@/components/auth/AuthHeader";
import ReCAPTCHA from "react-google-recaptcha";
import Image from "next/image"

export default function LoginPage() {
    const reRef = useRef(null);
    const { setAuthData, authData } = useContext(ContextData)
    const [signInStep, setSignInStep] = useState(1)
    const [signInLoader, setSignInLoader] = useState(false)
    const [passTlg, setPassTlg] = useState(true)
    const [signInData, setSignInData] = useState({ signInBy: 1, email: '', mobile: '+91', code: 'in', password: '' })
    const [otpLoader, setOtpLoader] = useState(false)
    const [otptime, setOtptime] = useState('')
    const [otp, setOtp] = useState('')
    const [twofaotp, setTwofaotp] = useState('')

    const getphoneData = (e) => {
        setSignInData({ ...signInData, mobile: e })
    }
    const otpDuration = 120;
    let otpstinterval = ''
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
        if (signInData.signInBy == 1 && signInData.email == '') {
            toast.error("Enter email")
            return false
        } else if (signInData.signInBy == 1 && !checkEmail(signInData.email)) {
            toast.error("Invalid email")
            return false
        } else if (signInData.signInBy == 2 && signInData.mobile == '') {
            toast.error("Enter mobile number")
            return false
        } else if (signInData.password == '') {
            toast.error("Enter password")
            return false
        }
        const re_token = await reRef.current.executeAsync();
        signInData.re_token = re_token
        reRef.current.reset();
        setSignInLoader(true)
        let response = await fetch(process.env.API_URL + "login", {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                data: signInData
            })
        });

        if (response.status != 200) {
            response = await response.json()
            setSignInLoader(false)
            if (response.data?.verify != false && response.message) {
                toast.error(response.message)
            }
            setAccountVerifyToken(response.data?.token)
            setTimeout(() => {
                if (response.data?.verify == false) {
                    window.location.href = '/verify-email'
                }
            }, 3000)
        } else {
            response = await response.json()
            setAccountVerifyToken(response.data?.token)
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
        let response = await fetch(process.env.API_URL + (signInData.signInBy == 1 ? "send-email-otp" : "send-mobile-otp"), {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                type: "LOGIN"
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

    const verify = async () => {
        if (signInLoader) {
            return false
        }
        let keyWord = signInData.signInBy == 1 ? 'Email' : 'Mobile'
        if (!otp) {
            toast.error("Enter " + keyWord + " OTP")
            return false
        }
        if (otp.length != 6) {
            toast.error(keyWord + " OTP length must be 6 digit")
            return false
        }
        const re_token = await reRef.current.executeAsync();
        reRef.current.reset();
        setSignInLoader(true)
        let authTkn = getAccountVerifyToken()
        let response = await fetch(process.env.API_URL + "verify-login", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                re_token, otp, authValue: (signInData.signInBy == 1 ? signInData.email : signInData.mobile), type: signInData.signInBy
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setSignInLoader(false)
            toast.error(response.message)
        } else {
            response = await response.json()
            if (response?.data?.isTwoFa) {
                setSignInStep(3)
                setSignInLoader(false)
                setAccountVerifyToken(response?.data?.token)
            } else {
                setAccountVerifyToken('')
                setAuth(response?.data?.token)
                setAuthData({ email: response?.data?.email })
                toast.success("Login successfully")
                localStorage.setItem("sctpreiinfstliwchneivw", "")
                setTimeout(() => {
                    window.location.href = '/swap'
                }, 100)
            }

        }
    }
    const verify_twofa = async () => {
        if (signInLoader) {
            return false
        }
        if (!twofaotp) {
            toast.error("Enter Two Factor Authentication Code")
            return false
        }
        if (twofaotp.length != 6) {
            toast.error("Code length must be 6 digit")
            return false
        }
        setSignInLoader(true)
        let authTkn = getAccountVerifyToken()
        let response = await fetch(process.env.API_URL + "verify-twofa-auth", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                otp: twofaotp
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setSignInLoader(false)
            toast.error(response.message)
        } else {
            response = await response.json()
            setAccountVerifyToken('')
            setAuth(response?.data?.token)
            setAuthData({ email: response?.data?.email })
            toast.success("Login successfully")
            localStorage.setItem("sctpreiinfstliwchneivw", "")
            setTimeout(() => {
                window.location.href = '/swap'
            }, 100)
        }
    }

    // Redirect if already logged in
    useEffect(() => {
        if (authData?.email) {
            window.location.href = '/swap'
        }
    }, [authData])

    return (
        <>
            {!authData?.email &&
                <div className="auth-card">
                    {signInStep == 1 ?
                        <>
                            <AuthHeader text="Login your account" />
                            <div className="security-check-box">
                                <div className="security-avatar">
                                    <img src="/assets/images/login-avtar.svg" alt="Avatar" />
                                </div>
                                <div className="security-info">
                                    <p className="security-text">Check if your URL is correct</p>
                                    <p className="security-url"><img src="/assets/images/login-lock.svg" alt="Lock" className="lock-icon" /> <span><span className="text-success">https://</span>{process.env.DOMAIN_NAME}</span></p>
                                </div>
                            </div>
                            <div className="row mt-3">
                                <div className="col-md-12">
                                    <ul className="nav nav-tabs wallet-tab w-100">
                                        <li className="nav-item w-50 text-center" onClick={() => setSignInData({ ...signInData, signInBy: 1 })}>
                                            <a className="nav-link active" data-bs-toggle="tab" href="#home1"><i className="fa fa-envelope me-2"></i> Email</a>
                                        </li>
                                        <li className="nav-item w-50 text-center" onClick={() => setSignInData({ ...signInData, signInBy: 2 })}>
                                            <a className="nav-link" data-bs-toggle="tab" href="#profile1"><i className="fa fa-phone me-2"></i> Mobile</a>
                                        </li>
                                    </ul>
                                    <div className="tab-content pt-3">
                                        <div className="tab-pane fade show active" id="home1" role="tabpanel">
                                            <div className="col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label className="mb-1">Email</label>
                                                    <div className='input-icon'>
                                                        <i className='fa fa-envelope'></i>
                                                        <input type="text" className="form-control" value={signInData.email} onKeyDown={e => e.key === 'Enter' && signFirstStep()} onChange={(e) => setSignInData({ ...signInData, email: e.target.value })} placeholder="Email" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="tab-pane fade" id="profile1">
                                            <div className="col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label className="mb-1">Mobile</label>
                                                    <PhoneInput countryCodeEditable={false} searchclassName={true} className="w-100" onKeyDown={e => e.key === 'Enter' && signFirstStep()} value={signInData.mobile} country={signInData.code}
                                                        onChange={(e) => getphoneData(e)} />
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                                <div className="col-md-12 mb-2">
                                    <div className="form-group">
                                        <label className="mb-1">Password</label>
                                        <div className="input-group">
                                            <input type={passTlg ? "password" : "text"} className="form-control" value={signInData.password} onKeyDown={e => e.key === 'Enter' && signFirstStep()} onChange={(e) => setSignInData({ ...signInData, password: e.target.value })} placeholder="Password" />
                                            <div className="input-group-text" onClick={() => setPassTlg(!passTlg)}><i className={"fa fa-" + (!passTlg ? 'eye' : 'eye-slash') + ""}></i></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-12 mt-3">
                                    <button className="btn-theme" onClick={() => signFirstStep()} disabled={signInLoader}><span>{signInLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Next"}</span></button>
                                </div>
                                <div className="col-md-12 mt-2">
                                    <p className="mb-0 auth-info">Don't have an account? <Link href="/register" className="text-primary"> Register</Link> <Link href="/forgot-password" className="text-primary float-end">Forgot password?</Link></p>
                                    <p className="mb-2 auth-info"><Link href={process.env.MIGRATEIFV} className="text-primary" target="_blank"> MigrateIFV Login </Link></p>
                                </div>
                            </div>
                        </> :
                        (signInStep == 2 ?
                            <>
                                <div className="text-center">
                                    <div className="auth-logo text-center mb-4">
                                        <Image src="/assets/images/logo/logo.png" alt="logo" width={146} height={48} />
                                    </div>
                                    <div className="otp-header-pill">
                                        <h4>OTP Verification</h4>
                                    </div>
                                    <p className="otp-desc">Having trouble? Click 'Resend OTP' to get another verification code. Enter both to verify and activate your account.</p>
                                </div>
                                <div className="row mt-3">
                                    {signInData.signInBy == 1 ?
                                        <div className="col-md-12 mb-2">
                                            <div className="form-group">
                                                <label className="mb-1">Email OTP</label>
                                                <div className='input-icon'>
                                                    <i className='fa fa-envelope'></i>
                                                    <input type="text" onKeyDown={e => e.key === 'Enter' && verify()} value={otp} onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\.$/g, '$1'))} maxLength={6} className="form-control" placeholder="Email OTP" />
                                                </div>
                                                <div className={"mt-1 auth-info text-right " + (!otptime ? 'cursor-pointer' : '')} onClick={() => { !otptime ? sendOtp() : '' }}><span>{otpLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {otptime ? 'Resend after ' : 'Resend OTP'} <span className="text-primary"    >{otptime}</span></span></div>
                                            </div>
                                        </div> :
                                        <div className="col-md-12 mb-2">
                                            <div className="form-group">
                                                <label className="mb-1">Mobile OTP</label>
                                                <div className='input-icon'>
                                                    <i className='fa fa-phone'></i>
                                                    <input type="text" onKeyDown={e => e.key === 'Enter' && verify()} value={otp} onChange={(e) => setOtp(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\.$/g, '$1'))} maxLength={6} className="form-control" placeholder="Mobile OTP" />
                                                </div>
                                                <div className={"mt-1 text-end text-custom " + (!otptime ? 'cursor-pointer' : '')} onClick={() => { !otptime ? sendOtp() : '' }}><span>{otpLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {otptime ? 'Resend after ' : 'Resend OTP'} <span className="text-primary">{otptime}</span></span></div>
                                            </div>
                                        </div>
                                    }
                                    <div className="col-md-12 mt-3">
                                        <button className="btn-theme" onClick={() => verify()} disabled={signInLoader}> {signInLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Submit"}</button>
                                    </div>
                                </div>
                            </>
                            :
                            <>
                                <AuthHeader text="Two-Factor Authentication" />
                                <div className="row mt-3">
                                    <div className="col-md-12 mb-2">
                                        <div className="form-group">
                                            <label className="mb-1">Two-Factor Authentication</label>
                                            <input type="text" onKeyDown={e => e.key === 'Enter' && verify_twofa()} value={twofaotp} onChange={(e) => setTwofaotp(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\.$/g, '$1'))} maxLength={6} className="form-control" placeholder="Enter 2Fa Code" />
                                        </div>
                                    </div>
                                    <div className="text-center mt-3 mb-2">
                                        <button className="btn-theme" onClick={() => verify_twofa()} disabled={signInLoader}> {signInLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Submit"}</button>
                                    </div>
                                </div>
                            </>
                        )
                    }
                </div>
            }
            <ReCAPTCHA sitekey={process.env.SITE_KEY} size="invisible" ref={reRef} />
        </>
    )
}
