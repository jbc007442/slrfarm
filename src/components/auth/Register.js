'use client'
import Modal from 'react-bootstrap/Modal';
import { useState, useEffect, useContext, useRef } from "react"
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import toast from 'react-hot-toast';
import { checkEmail, setAccountVerifyToken } from "@/utils/comman";
import { useRouter } from "next/navigation";
import AuthHeader from './AuthHeader';
import Login from './Login';
import VerifyEmail from './VerifyEmail';
import { ContextData } from "@/context/authcontext"
import ReCAPTCHA from "react-google-recaptcha";

export default function Register(props) {
    const { authData } = useContext(ContextData)
    const router = useRouter()
    const reffer = (router?.query?.ref ? router.query.ref : '');

    const [ref, setRef] = useState('');
    const [signUpLoader, setSignUpLoader] = useState(false)
    const [passTlg, setPassTlg] = useState(true)
    const [cfmpassTlg, setCfmpassTlg] = useState(true)
    const [capchaTkn, setCapchaTkn] = useState('')
    const [signUpData, setSignUpData] = useState({ username: '', email: props?.details?.email || "", mobile: '', code: 'in', password: '', cfmPassword: '', terms: false })
    const [showRegMdl, setShowRegMdl] = useState(props.openMdl)
    const [openLogin, setOpenLogin] = useState(false)
    const [openVerifyMdl, setOpenVerifyMdl] = useState(false)
    useEffect(() => {
        setShowRegMdl(props.openMdl)
        setSignUpData({ ...signUpData, email: props?.details?.email || "" })
    }, [props])
    const getphoneData = (e) => {

        setSignUpData({ ...signUpData, mobile: e })
    }
    let passerror = '';
    const chk_psw = () => {
        let v = signUpData.password,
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
    useEffect(() => {
        setRef(reffer)
    }, [reffer]);
    const reRef = useRef(null);
    const signFirstStep = async () => {
        if (signUpLoader) {
            return false
        }
        if (signUpData.username == '') {
            toast.error("Enter Full Name")
            return false
            // }else if(!checkUserName(signUpData.username)){
            //     toast.error("Username must be 5-15 character contains alphabets number and underscore")
            //     return false
        } else if (signUpData.email == '') {
            toast.error("Enter email")
            return false
        } else if (!checkEmail(signUpData.email)) {
            toast.error("Invalid email")
            return false
        } else if (signUpData.mobile == '' || signUpData.mobile.length < 10) {
            toast.error("Enter mobile number")
            return false
        } else if (signUpData.password == '') {
            toast.error("Enter password")
            return false
        } else if (passerror != '') {
            toast.error(passerror)
            return false
        } else if (signUpData.cfmPassword == '') {
            toast.error("Enter confirm password")
            return false
        } else if (signUpData.password != signUpData.cfmPassword) {
            toast.error("Password & Confirm password not match")
            return false

        } else if (!signUpData.terms) {
            toast.error("Please accept Term and Condition")
            return false
        }
        const re_token = await reRef.current.executeAsync();
        signUpData.re_token = re_token
        reRef.current.reset();
        setSignUpLoader(true)
        let response = await fetch(process.env.API_URL + "register", {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                data: { ...signUpData, refCode: reffer ? reffer : ref }
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setSignUpLoader(false)
            toast.error(response.message)
        } else {
            response = await response.json()
            toast.success("Registration successfully")
            setAccountVerifyToken(response.data)
            setTimeout(() => {
                setShowRegMdl(false)
                setOpenVerifyMdl(true)
            }, 1000)
        }
    }
    const handleModel = (type) => {
        if (!type && props.closeRegMdl) {
            props.closeRegMdl()
        }
        setShowRegMdl(type)
        setSignUpData({ username: '', email: '', mobile: '', code: 'in', password: '', cfmPassword: '', terms: false })
    }
    useEffect(() => {
        console.log(openLogin)
    }, [openLogin])
    return <>
        {!authData?.email ?
            <><Modal show={showRegMdl} backdrop="static" centered onHide={() => handleModel(false)}>
                <Modal.Body>
                    <Modal.Header closeButton>
                    </Modal.Header>
                    <AuthHeader text="Create Your Account" subtext="Join Infliv and start trading today" />
                    <div className="row mt-3">
                        <div className="col-md-12 mb-3">
                            <div className="form-group">
                                <label className="mb-1">Full Name</label>
                                <div className='input-icon'>
                                    <i className='fa fa-user'></i>
                                    <input type="text" className="form-control" value={signUpData.username} onKeyDown={e => e.key === 'Enter' && signFirstStep()} onChange={(e) => setSignUpData({ ...signUpData, username: e.target.value })} placeholder="Enter full name as on PAN card" />
                                </div>
                            </div>
                        </div>
                        <div className="col-md-12 mb-3">
                            <div className="form-group">
                                <label className="mb-1">Email</label>
                                <div className='input-icon'>
                                    <i className='fa fa-envelope'></i>
                                    <input type="text" className="form-control" value={signUpData.email} onKeyDown={e => e.key === 'Enter' && signFirstStep()} onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })} placeholder="Enter your email" />
                                </div>
                            </div>
                        </div>
                        <div className="col-md-12 mb-3">
                            <div className="form-group">
                                <label className="mb-1">Mobile Number</label>
                                <PhoneInput countryCodeEditable={false} searchclass={true} className="w-100" onKeyDown={e => e.key === 'Enter' && signFirstStep()} value={signUpData.mobile} country={signUpData.code}
                                    onChange={(e) => getphoneData(e)} />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group">
                                <label className="mb-1">Password</label>
                                <div className="input-group">
                                    <input type={passTlg ? "password" : "text"} className="form-control" value={signUpData.password} onKeyDown={e => e.key === 'Enter' && signFirstStep()} onKeyUp={chk_psw} onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })} placeholder="Password" />
                                    <div className="input-group-text" onClick={() => setPassTlg(!passTlg)}><i className={"fa fa-" + (!passTlg ? 'eye' : 'eye-slash') + ""}></i></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group">
                                <label className="mb-1">Confirm Password</label>
                                <div className="input-group">
                                    <input type={cfmpassTlg ? "password" : "text"} className="form-control" value={signUpData.cfmPassword} onKeyDown={e => e.key === 'Enter' && signFirstStep()} onChange={(e) => setSignUpData({ ...signUpData, cfmPassword: e.target.value })} placeholder="Confirm Password" />
                                    <div className="input-group-text" onClick={() => setCfmpassTlg(!cfmpassTlg)}>
                                        <i className={"fa fa-" + (!cfmpassTlg ? 'eye' : 'eye-slash') + ""}></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-12 mt-2 mb-3">
                            <p className="pass-valid-info mb-0 ">
                                At least <span id="er4">8 to 32 characters </span> long with <span id="er5">one uppercase letter</span>, <span id="er2">one lowercase letter</span>, <span id="er3">one special character</span>, and <span id="er1">one number</span>.
                            </p>
                        </div>

                        <div className="col-md-12 mb-2">
                            <div className="form-group">
                                <label className="mb-1">Referral code (Optional)</label>
                                <div className='input-icon'>
                                    <i className='fa fa-gift'></i>
                                    <input type="text" className="form-control" value={ref} onKeyDown={e => e.key === 'Enter' && signFirstStep()} readOnly={reffer ? true : false} onChange={(e) => setRef(e.target.value)} placeholder="Enter referral code" />
                                </div>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="form-group">
                                <input type="checkbox" checked={signUpData.terms ? true : false} onChange={(e) => setSignUpData({ ...signUpData, terms: e.target.checked })} className="form-check-input" id="customCheckBox3" required />
                                <label className="form-check-label" htmlFor="customCheckBox3">I agree to the <a target="_blank" href={"/assets/terms-condition.pdf"}>Terms of use, Privacy Policy</a> and <a target="_blank" href={"/assets/kyc-condition.pdf"}>KYC policy</a></label>
                            </div>
                        </div>
                        <div className="col-md-12 mt-3">
                            <button className="btn-theme" disabled={signUpLoader} onClick={() => signFirstStep()}>{signUpLoader ? <i className={"fa spinner-border fa-spin"}></i> : "Create Account"}</button>
                        </div>
                        <div className="col-md-12 mt-3 text-right">
                            <p className="mb-0 auth-info">Already have an account? <span onClick={() => {
                                if (props.openLoginMdl) { props.openLoginMdl() } else { handleModel(false); setOpenLogin(true); }
                            }} className='text-primary cursor-pointer'>Login</span></p>

                        </div>
                    </div>
                </Modal.Body>
            </Modal>
                {!props.openLoginMdl && openLogin ? <Login openMdl={openLogin} /> : ''}
                {openVerifyMdl ? <VerifyEmail openMdl={openVerifyMdl} /> : ''}
                <ReCAPTCHA sitekey={process.env.SITE_KEY} size="invisible" ref={reRef} />
            </>

            : ''}
    </>
}