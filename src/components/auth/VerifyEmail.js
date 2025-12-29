'use client'
import { useEffect, useState, useContext } from "react"
import Link from "next/link"
import 'react-phone-input-2/lib/style.css'
import toast from 'react-hot-toast';
import { getAccountVerifyToken, setAccountVerifyToken } from "@/utils/comman";
import { useRouter } from "next/navigation";
import Modal from 'react-bootstrap/Modal';
import AuthHeader from "./AuthHeader";
import ContextData from "@/context/authcontext";
export default function VerifyEmail({ openMdl }) {
    const { authData } = useContext(ContextData)
    const router = useRouter()
    const [mobileLoader, setMobileLoader] = useState(false)
    const [emailLoader, setEmailLoader] = useState(false)
    const [verifyLoader, setVerifyLoader] = useState(false)
    const [otpData, setOtpData] = useState({ mobileOtp: '', emailOtp: '' })
    const [mobileOtptime, setMobileOtptime] = useState('')
    const [emailOtptime, setEmailOtptime] = useState('')
    const mobileDuration = 120;
    const [capchaTkn, setCapchaTkn] = useState('')
    const [showMdl, setShowMdl] = useState(openMdl)
    useEffect(() => {
        setShowMdl(openMdl)
    }, [openMdl])
    let stinterval = ''
    const nextMobileResendOtp = () => {
        let countdown = mobileDuration
        const minutes = Math.floor(mobileDuration / 60);
        const seconds = countdown % 60;
        setMobileOtptime(minutes + ' : ' + seconds + 's')
        if (stinterval) {
            clearInterval(stinterval);
        }
        stinterval = setInterval(function () {
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setMobileOtptime(minutes + ' : ' + seconds + 's')
            if (countdown <= 0) {
                clearInterval(stinterval);
                setMobileOtptime('')

            }
        }, 1000);

    };
    const sendMobileOtp = async () => {
        if (mobileLoader || mobileOtptime) {
            return false
        }
        setMobileLoader(true)
        let authTkn = getAccountVerifyToken()
        let response = await fetch(process.env.API_URL + "send-mobile-otp", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                a: 0
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setMobileLoader(false)
            toast.error(response.message)
        } else {
            setMobileLoader(false)
            nextMobileResendOtp()
        }
    }

    const emailDuration = 120;
    let emailstinterval = ''
    const nextEmailResendOtp = () => {
        let countdown = emailDuration
        const minutes = Math.floor(emailDuration / 60);
        const seconds = countdown % 60;
        setEmailOtptime(minutes + ' : ' + seconds + 's')
        if (emailstinterval) {
            clearInterval(emailstinterval);
        }
        emailstinterval = setInterval(function () {
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setEmailOtptime(minutes + ' : ' + seconds + 's')
            if (countdown <= 0) {
                clearInterval(emailstinterval);
                setEmailOtptime('')

            }
        }, 1000);

    };
    useEffect(() => {
        nextMobileResendOtp()
        nextEmailResendOtp()
    }, [])
    const sendEmailOtp = async () => {
        if (emailLoader || emailOtptime) {
            return false
        }
        setEmailLoader(true)
        let authTkn = getAccountVerifyToken()
        let response = await fetch(process.env.API_URL + "send-email-otp", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                type: "VERIFY-ACCOUNT"
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setEmailLoader(false)
            toast.error(response.message)
        } else {
            setEmailLoader(false)
            nextEmailResendOtp()
        }
    }

    const verify = async () => {
        if (verifyLoader) {
            return false
        }
        if (!otpData.mobileOtp) {
            toast.error("Enter mobile OTP")
            return false
        }
        if (otpData.mobileOtp.length != 6) {
            toast.error("Mobile OTP length must be 6 digit")
            return false
        }
        if (!otpData.emailOtp) {
            toast.error("Enter email OTP")
            return false
        }
        if (otpData.emailOtp.length != 6) {
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if (capchaTkn == '') {
            toast.error("Please verify you are human");
            return false
        }
        setVerifyLoader(true)
        let authTkn = getAccountVerifyToken()

        let response = await fetch(process.env.API_URL + "verify-account", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                mobileOtp: otpData.mobileOtp, emailOtp: otpData.emailOtp
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setVerifyLoader(false)
            toast.error(response.message)
            if (response.data == 2) {
                setTimeout(() => {
                    router.push('/')
                }, 2000)
            }
        } else {
            setAccountVerifyToken('')
            toast.success("Your account has been verified successfully")
            setTimeout(() => {
                router.push('/')
            }, 2000)
        }
    }
    const handleOrderModel = () => {

    }
    return (
        <>
            {!authData?.email && <>
                <Modal show={showMdl} centered onHide={() => handleOrderModel(false)}>
                    <Modal.Body>
                        <AuthHeader text="OTP Verification" subtext="Having trouble? Click 'Resend OTP' to get another verification code. Enter both to verify and activate your account." />
                        <div className="row mt-3">
                            <div className="col-md-12">
                                <div className="form-group">
                                    <label className="mb-1">Mobile OTP</label>
                                    <div className='input-icon'>
                                        <i className='fa fa-mobile'></i>
                                        <input type="text" onKeyDown={e => e.key === 'Enter' && verify()} maxLength={6} className="form-control" placeholder="Enter 6-digit Mobile OTP" value={otpData.mobileOtp} onChange={(e) => setOtpData({ ...otpData, mobileOtp: e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1') })} />
                                    </div>
                                    <div className={"mt-1 auth-info text-right " + (!mobileOtptime ? 'cursor-pointer' : '')} onClick={() => { !mobileOtptime ? sendMobileOtp() : '' }}><span>{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime ? 'Resend after ' : 'Resend OTP'} <span className="text-primary">{mobileOtptime}</span></span></div>
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-group mb-3">
                                    <label className="mb-1">Email OTP</label>
                                    <div className='input-icon'>
                                        <i className='fa fa-envelope'></i>
                                        <input type="text" onKeyDown={e => e.key === 'Enter' && verify()} maxLength={6} className="form-control" placeholder="Enter 6-digit Email OTP" value={otpData.emailOtp} onChange={(e) => setOtpData({ ...otpData, emailOtp: e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1') })} />
                                    </div>
                                    <div className={"mt-1 auth-info text-right " + (!emailOtptime ? 'cursor-pointer' : '')} onClick={() => { !emailOtptime ? sendEmailOtp() : '' }}><span>{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime ? 'Resend after ' : 'Resend OTP'} <span className="text-primary">{emailOtptime}</span></span></div>
                                </div>
                            </div>
                            <div className="col-md-12 mt-2">
                                <button className="btn-theme" disabled={verifyLoader} onClick={() => verify()}>{verifyLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Submit"}</button>
                            </div>
                            <div className="col-md-12 mt-3 text-right">
                                <p className="mb-0 auth-info">Already have an account? <Link href="/auth/login" className="text-primary">Login</Link></p>
                            </div>
                        </div>
                    </Modal.Body>
                </Modal></>
            }
        </>
    )
}