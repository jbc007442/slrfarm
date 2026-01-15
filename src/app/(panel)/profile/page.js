"use client"
import { checkNickname, getAuth, setAuth, checkEmail, checkFullname, setCookieData } from "@/utils/comman";
import { useRouter } from "next/navigation";
import { useState, useContext, useEffect } from "react"
import toast, { Toaster } from 'react-hot-toast';
import { ContextData } from "@/context/authcontext"
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import WhitelistAddress from "@/components/user/profile/WhitelistAddress";
import WithdrawalPin from "@/components/user/profile/WithdrawalPin";
import BankDetails from "@/components/user/profile/Bankdetails";
import Image from "next/image";
import { RELATIONTYPE, VERIFICATIONDOCTYPE } from "@/utils/constants"
import { Modal } from 'react-bootstrap';
export default function Profile() {
    const { setPageLoader, setIsLogout, authData, setAuthData } = useContext(ContextData)
    const router = useRouter()
    const [gstno, setGstno] = useState('')
    const [nickname, setNickname] = useState('')
    const [passTlg, setPassTlg] = useState(true)
    const [newPassTlg, setNewPassTlg] = useState(true)
    const [cfmPassTlg, setCfmPassTlg] = useState(true)
    const [withPinSt, setWithPinSt] = useState(false)
    const [passData, setPassData] = useState({ oldPass: '', newPass: '', cfmPass: '', emailOtp: '', mtOtp: '' })
    const [changeLoader, setChangeLoader] = useState(false)
    const [nomineeData, setNomineeData] = useState({ email: '', fullname: '', mobile: '+91', code: '', countryDialCode: '', documentType: '', documentNumber: '', relation: '', dob: '' })
    const [userData, setUserData] = useState()
    const [bankData, setBankData] = useState()
    const [stateList, setStateList] = useState()
    const [stateName, setStateName] = useState()
    const getProfileData = async () => {
        let authTkn = getAuth()
        let response = await fetch(`${process.env.API_URL}get-profile-data`, {
            method: "POST",
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                a: 1
            })
        })
        if (response.status != 200) {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            } else {
                toast.error(response.message)
            }
        } else {
            setPageLoader(false)
            response = await response.json()
            setUserData({ username: response?.username, mobile: response?.mobile, email: response?.email, stateName: response?.state })
            setStateName(response?.state)
            setStateList(response?.stateList || [])
            setNickname(response?.nickname || '')
            setBankData(response?.bankData || {})
            setGstno(response?.gstNo || '')
            setWithPinSt(response?.isWithPinSet || false)
            if (response?.nomineeData) {
                setNomineeData({
                    email: response?.nomineeData?.email || '',
                    fullname: response?.nomineeData?.fullname || '',
                    mobile: response?.nomineeData?.mobile || '',
                    code: '',
                    documentType: response?.nomineeData?.verificationType.toString() || '',
                    documentNumber: response?.nomineeData?.documentNumber || '',
                    relation: response?.nomineeData?.relation.toString() || '',
                    countryDialCode: response?.nomineeData?.countryDialCode || '',
                    dob: response?.nomineeData?.dob || ''
                })
            }
        }
    }
    useEffect(() => {
        getProfileData()
    }, [])
    let passerror = '';
    const chk_psw = () => {
        let v = passData.newPass,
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
    const [mobileOtptime, setMobileOtptime] = useState('')
    const [emailOtptime, setEmailOtptime] = useState('')
    const [mobileLoader, setMobileLoader] = useState(false)
    const [emailLoader, setEmailLoader] = useState(false)
    const mobileDuration = 120;
    let stinterval = ''
    const [mobilestinterval, setMobilestinterval] = useState()
    const nextMobileResendOtp = () => {
        let countdown = mobileDuration
        const minutes = Math.floor(mobileDuration / 60);
        const seconds = countdown % 60;
        setMobileOtptime(minutes + ' : ' + seconds + 's')
        if (stinterval) {
            clearInterval(stinterval);
            setMobilestinterval('')
        }
        stinterval = setInterval(function () {
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setMobileOtptime(minutes + ' : ' + seconds + 's')
            if (countdown <= 0) {
                clearInterval(stinterval);
                setMobilestinterval('')

                setMobileOtptime('')

            }
        }, 1000);
        setMobilestinterval(stinterval)

    };
    const sendMobileOtp = async () => {
        if (mobileLoader || mobileOtptime) {
            return false
        }
        setMobileLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "send-usermobile-otp", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                a: 0
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setMobileLoader(false)
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            } else {
                toast.error(response.message)
            }
        } else {
            setMobileLoader(false)
            nextMobileResendOtp()
        }
    }
    const emailDuration = 120;
    let eint = ''
    const [emailstinterval, setEmailstinterval] = useState()
    const nextEmailResendOtp = () => {
        let countdown = emailDuration
        const minutes = Math.floor(emailDuration / 60);
        const seconds = countdown % 60;
        setEmailOtptime(minutes + ' : ' + seconds + 's')
        if (eint) {
            clearInterval(eint);
            setEmailstinterval('')
        }
        eint = setInterval(function () {
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setEmailOtptime(minutes + ' : ' + seconds + 's')
            if (countdown <= 0) {
                clearInterval(eint);
                setEmailstinterval('')
                setEmailOtptime('')

            }
        }, 1000);
        setEmailstinterval(eint)


    };
    const sendEmailOtp = async () => {
        if (emailLoader || emailOtptime) {
            return false
        }
        setEmailLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "send-useremail-otp", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                type: "CHANGE_PASSWORD"
            })
        });
        if (response.status != 200) {
            response = await response.json()
            setEmailLoader(false)
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            } else {
                toast.error(response.message)
            }
        } else {
            setEmailLoader(false)
            nextEmailResendOtp()
        }
    }
    const changePass = async () => {
        if (changeLoader) {
            return true
        }
        if (passData.oldPass == '') {
            toast.error("Enter current password")
            return false
        }
        if (passData.newPass == '') {
            toast.error("Enter new password")
            return false
        }
        if (passerror != '') {
            toast.error(passerror)
            return false
        }
        if (passData.cfmPass == '') {
            toast.error("Enter confirm password")
            return false
        }
        if (passData.newPass != passData.cfmPass) {
            toast.error("New password & Confirm password not match")
            return false
        }
        if (!passData.emailOtp) {
            toast.error("Enter Email OTP")
            return false
        }
        if (passData.emailOtp.length != 6) {
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if (!passData.mtOtp) {
            toast.error("Enter " + (isUserOnOff ? '2FA Code' : 'Mobile OTP'))
            return false
        }
        if (passData.mtOtp.length != 6) {
            toast.error((isUserOnOff ? '2FA Code' : 'Mobile OTP') + " length must be 6 digit")
            return false
        }
        setChangeLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "change-password", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                currentPass: passData.oldPass,
                newPass: passData.newPass,
                mtOtp: passData.mtOtp,
                emailOtp: passData.emailOtp,
                isTwofa: isUserOnOff,
            })
        });
        if (response.status != 200) {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            } else {
                setChangeLoader(false)
                toast.error(response.message)
            }
        } else {
            response = await response.json()
            setAuth('')
            setCookieData("openAirdropPopup", 'false')
            toast.success("Password has been reset successfully")
            setEmailOtptime('')
            clearInterval(emailstinterval);
            setEmailstinterval('')
            setMobileOtptime('')
            clearInterval(mobilestinterval)
            setMobilestinterval('')
            setTimeout(() => {
                router.push('/')
            }, 3000)
        }

    }

    const [isOnOff, setIsonoff] = useState(false)
    const [isUserOnOff, setIsUseronoff] = useState(false)
    const [qrLoader, setQrLoader] = useState(false)
    const [submitLoader, setSubmitLoader] = useState(false)
    const [submitStateLoader, setSubmitStateLoader] = useState(false)
    const [qrc, setQrc] = useState()
    const [skey, setskey] = useState()
    const [qrcbox, setQrcbox] = useState(false)
    const [otp, setOtp] = useState('')
    const [itrFileData, setItrFileData] = useState({})
    useEffect(() => {
        setIsonoff(authData?.istwofa ? true : false)
        setIsUseronoff(authData?.istwofa ? true : false)
        setItrFileData({
            itrFile: authData?.amlData?.itrFile || "",
            itrStatus: authData?.amlData?.itrFile ? authData?.amlData?.itrStatus : -1,
            itrRejectReason: authData?.amlData?.itrStatus == 2 ? (authData?.amlData?.itrRejectReason || '') : ''
        })
    }, [authData])

    const updateState = async () => {
        if (!submitStateLoader) {
            if (stateName == '' || typeof stateName === undefined) {
                toast.error("Select State Name")
                return false
            }
            setSubmitStateLoader(true)
            let authTkn = getAuth()
            let response = await fetch(`${process.env.API_URL}update-user-state`, {
                method: "POST",
                headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                body: JSON.stringify({
                    stateName: stateName
                })
            })
            if (response.status != 200) {
                response = await response.json()
                if (response.message == 'Unauthorized') {
                    setIsLogout(true)
                } else {
                    setSubmitStateLoader(false)
                    toast.error(response.message)
                }
            } else {
                response = await response.json()
                setUserData({ ...userData, stateName })
                setStateName('')
                setSubmitStateLoader(false)
                toast.success(response.message)
                setTimeout(() => {
                    router.push('/kyc')
                }, 2000)
            }
        }
    }

    const getQrcode = async (e) => {
        if (!qrLoader) {
            setIsonoff(e.target.checked)
            setQrLoader(true)
            if (e.target.checked) {
                let authTkn = getAuth()
                let response = await fetch(`${process.env.API_URL}getuser-twofa-code`, {
                    method: "POST",
                    headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                    body: JSON.stringify({
                        a: 1
                    })
                })
                if (response.status != 200) {
                    response = await response.json()
                    if (response.message == 'Unauthorized') {
                        setIsLogout(true)
                    } else {
                        setQrLoader(false)
                        toast.error(response.message)
                    }
                } else {
                    response = await response.json()
                    setQrLoader(false)
                    setQrcbox(!qrcbox)
                    setQrc(response.data.qrcode);
                    setskey(response.data.key);
                }
            } else {
                setQrLoader(false)
                setQrcbox(!qrcbox)
            }

        }
    }
    const verifyOTP = async () => {
        if (!submitLoader) {
            if (otp == '' || typeof otp === undefined) {
                toast.error("Enter OTP")
                return false
            }
            setSubmitLoader(true)
            let authTkn = getAuth()
            let response = await fetch(`${process.env.API_URL}verify-twofa`, {
                method: "POST",
                headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                body: JSON.stringify({
                    otp: otp,
                    status: isOnOff
                })
            })
            if (response.status != 200) {
                response = await response.json()
                if (response.message == 'Unauthorized') {
                    setIsLogout(true)
                } else {
                    setSubmitLoader(false)
                    toast.error(response.message)
                }
            } else {
                response = await response.json()
                setSubmitLoader(false)
                setQrc(false);
                setQrcbox(false);
                setOtp('');
                setIsUseronoff(response.data)
                setMobileOtptime('')
                clearInterval(mobilestinterval)
                setMobilestinterval('')
                toast.success(response.message)
            }
        }
    }
    function copyToClipboard(str) {
        let el = document.createElement('textarea');
        el.value = str;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        toast.success("Copied to Clipboard")
    };
    const [gstLoader, setGstLoader] = useState(false)
    const changeGstno = async () => {
        if (!gstLoader) {
            if (gstno.trim() == '') {
                toast.error("Enter Your GST No.")
                return false
            }
            if (gstno.trim().length != 15) {
                toast.error("GST No. length must be 15 digit")
                return false
            }
            setGstLoader(true)
            let authTkn = getAuth()
            let response = await fetch(`${process.env.API_URL}change-gstno`, {
                method: "POST",
                headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                body: JSON.stringify({
                    gstno: gstno.trim()
                })
            })
            if (response.status != 200) {
                response = await response.json()
                if (response.message == 'Unauthorized') {
                    setIsLogout(true)
                } else {
                    setGstLoader(false)
                    toast.error(response.message)
                }
            } else {
                response = await response.json()
                setGstLoader(false)
                toast.success(response.message)
            }
        }
    }
    const [nicknameLoader, setNicknameLoader] = useState(false)
    const addnickname = async () => {
        if (!nicknameLoader) {
            if (nickname.trim() == '') {
                toast.error("Enter Your Nickname")
                return false
            }
            if (!checkNickname(nickname.trim())) {
                toast.error("Nickname should contain only letters")
                return false
            }
            setNicknameLoader(true)
            let authTkn = getAuth()
            let response = await fetch(`${process.env.API_URL}add-nickname`, {
                method: "POST",
                headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                body: JSON.stringify({
                    nickname: nickname.trim()
                })
            })
            if (response.status != 200) {
                response = await response.json()
                if (response.message == 'Unauthorized') {
                    setIsLogout(true)
                } else {
                    setNicknameLoader(false)
                    toast.error(response.message)
                }
            } else {
                response = await response.json()
                setNicknameLoader(false)
                setAuthData({ ...authData, nickname: nickname })
                toast.success(response.message)
            }
        }
    }
    const [nomineeLoader, setNomineeLoader] = useState(false)
    let reletives = RELATIONTYPE
    let docType = VERIFICATIONDOCTYPE
    const changeNominee = async () => {
        if (nomineeLoader || authData?.kycStatus != 1) {
            return false
        }
        if (nomineeData.fullname == '') {
            toast.error("Enter Fullname")
            return false
        } else if (!checkFullname(nomineeData.fullname)) {
            toast.error("Please enter a valid full name (letters, spaces only)")
            return false
        } else if (nomineeData.email == '') {
            toast.error("Enter email")
            return false
        } else if (!checkEmail(nomineeData.email)) {
            toast.error("Invalid email")
            return false
        } else if (nomineeData.relation == '') {
            toast.error("Select Relation")
            return false
        } else if (nomineeData.mobile == '' || nomineeData.mobile.length < 10) {
            toast.error("Enter Mobile")
            return false
        } else if (nomineeData.mobile == nomineeData.countryDialCode) {
            toast.error("Enter Mobile")
            return false
        } else if (nomineeData.documentType == '') {
            toast.error("Select Document Type")
            return false

        } else if (nomineeData.documentNumber == '') {
            toast.error("Select Document Number")
            return false
        } else if (nomineeData.documentType == '0' && nomineeData.documentNumber.length != 12) {
            toast.error("Enter Valid Aadharcard  Number");
            return false
        } else if (nomineeData.documentType == '1' && nomineeData.documentNumber.length != 10) {
            toast.error("Enter Valid Pancard Number");
            return false
        } else if (nomineeData.dob == '') {
            toast.error("Select Date Of Birth")
            return false
        }
        setNomineeLoader(true)
        let authTkn = getAuth()
        let response = await fetch(`${process.env.API_URL}update-nominee`, {
            method: "POST",
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                fullname: nomineeData.fullname,
                email: nomineeData.email,
                relation: parseInt(nomineeData.relation),
                documentType: parseInt(nomineeData.documentType),
                documentNumber: nomineeData.documentNumber,
                dob: nomineeData.dob,
                code: nomineeData.code,
                countryDialCode: nomineeData.countryDialCode,
                mobile: nomineeData.mobile
            })
        })
        if (response.status != 200) {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            } else {
                setNomineeLoader(false)
                toast.error(response.message)
            }
        } else {
            response = await response.json()
            setNomineeLoader(false)
            toast.success(response.message)
            getProfileData()
        }
    }
    const handlePhonNumber = (mobile, code) => {
        let n = { ...nomineeData, mobile: mobile, code: code?.countryCode, countryDialCode: code?.dialCode }
        setNomineeData({ ...n })
    }

    const [file, setFile] = useState(null);
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.type !== "application/pdf") {
            toast.error("Only PDF files are allowed.");
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            toast.error("File size must be less than 10 MB.");
            return;
        }
        setFile(file);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const droppedFile = e.dataTransfer.files[0];
        if (!droppedFile) return;

        if (droppedFile.type !== "application/pdf") {
            toast.error("Only PDF files are allowed.");
            return;
        }
        if (droppedFile.size > 10 * 1024 * 1024) {
            toast.error("File size must be less than 10 MB.");
            return;
        }
        setFile(droppedFile);
    };
    const [itrFileLoader, setItrFileLoader] = useState(false)
    const [showUpgradeModal, setShowUpgradeModal] = useState(false)

    const handleSubmit = async () => {
        if (authData?.kycStatus != 1) {
            toast.error("Please complete your KYC first.");
            return false
        }
        if (!file) return toast.error("Please select a file.");
        setItrFileLoader(true)
        const formData = new FormData();
        formData.append("itrFile", file);
        let authTkn = getAuth()
        try {
            let response = await fetch(`${process.env.API_URL}upload-itr-file`, {
                method: "POST",
                headers: { 'Authentication': 'Bearer ' + authTkn },
                body: formData,
            });

            if (response.status != 200) {
                response = await response.json()
                if (response.message == 'Unauthorized') {
                    setIsLogout(true)
                } else {
                    toast.error(response.message)
                }
            } else {
                response = await response.json()
                toast.success(response.message)
                setFile(null)
                setItrFileData({
                    itrFile: response?.data?.itrFile || "",
                    itrStatus: 0
                })
                setShowUpgradeModal(false)
            }
        } catch (err) {
            console.error(err);
        } finally {
            setItrFileLoader(false)
        }
    };
    return (
        <>
            <div className='inner-section'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12'>
                            <p className='page-title'>Profile</p>
                        </div>
                    </div>
                    <div className='row mb-5'>
                        <div className='col-md-12'>
                            <div className='card'>
                                <div className="row">
                                    <div className="col-md-8 col-xl-10">
                                        <div className="d-flex align-content-center profile-img-box">
                                            <div>
                                                <Image src="/assets/images/user.jpg" className="profile-img" alt="profile" width={100} height={100} />
                                            </div>

                                            <div className="profile-sub align-content-center">
                                                <p className="profilesub-title mb-0">{authData?.username}</p>
                                                <p className="profilesub-subtitle">{authData?.email}</p>
                                                {authData?.kycStatus == 1 ?
                                                    <><button className="btn-light-success mr-10">✓ Verified</button>
                                                        <button className="btn-light-orange">KYC Completed</button></>
                                                    : ''}
                                            </div>


                                        </div>
                                    </div>
                                    <div className="col-md-4 col-xl-2 badge-box">
                                        {authData?.userRole == 2 ?
                                            <button className="btn-trademark btn-supertrader">
                                                <Image src="/assets/images/trademark.png" width={16} height={16} alt="trademark" /> Super Trader
                                            </button>
                                            : (authData?.userRole == 1 ?
                                                <button className="btn-trademark btn-retailer">
                                                    <Image src="/assets/images/trademark.png" width={16} height={16} alt="trademark" /> Retailer
                                                </button>
                                                :
                                                <button className="btn-trademark btn-trader">
                                                    <Image src="/assets/images/trademark.png" width={16} height={16} alt="trademark" /> Trader
                                                </button>
                                            )}
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xl-6 col-md-6">
                            <div className="card mb-4">
                                <div className="mb-3">
                                    <h4>Personal Details</h4>
                                </div>
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="form-group mb-3">
                                            <label className="mb-1">Full Name</label>
                                            <input type="text" className="form-control" value={userData?.username} readOnly disabled />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-group mb-3">
                                            <label className="mb-1">Email</label>
                                            <input type="text" className="form-control" value={userData?.email} readOnly disabled />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group mb-3">
                                            <label className="mb-1">Mobile No.</label>
                                            <input type="text" className="form-control" value={'+' + userData?.mobile} readOnly disabled />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        {!userData?.stateName ?
                                            <div className="form-group">
                                                <label className="mb-1">State</label>
                                                <div className="row">
                                                    <div className="col-md-8 col-sm-8  col-6">
                                                        <select className="form-control" value={stateName} onChange={(e) => setStateName(e.target.value)}>
                                                            <option value="">Select...</option>
                                                            {stateList?.map((r, k) => {
                                                                return <option key={k} value={r}>{r}</option>
                                                            })}
                                                        </select>
                                                    </div>
                                                    <div className="col-md-4 col-sm-4  col-6 mt-1">
                                                        <button className="btn-dark-orange" disabled={submitStateLoader} onClick={() => updateState()}>{submitStateLoader && (<i className="spinner-border"></i>)} Submit</button>
                                                    </div>
                                                </div>
                                            </div> :
                                            <div className="form-group">
                                                <label className="mb-1">State</label>
                                                <input type="text" className="form-control" value={userData?.stateName} readOnly disabled />
                                            </div>}
                                    </div>
                                </div>
                            </div>
                            <div className="card mb-4">
                                <div className="mb-3">
                                    <h4>Security Settings</h4>
                                </div>
                                <div className="col-md-12">
                                    <div className="security-icon-profile">
                                        <div className="row">
                                            <div className="col-md-10 d-flex">
                                                <div className="security-box">
                                                    <Image src="/assets/images/landing/shield.png" alt='shield' width={16} height={16} />
                                                </div>
                                                <div className="pl-3">
                                                    <p className="text-14 text-white mb-0">Two Factor Authentication</p>
                                                    <p className="text-12 mb-0 text-gray">Add an extra layer of security</p>
                                                </div>
                                            </div>
                                            <div className="col-md-2 align-items-center col-md-2 d-flex justify-content-end">
                                                <div className="custom-control custom-switch">
                                                    <input type="checkbox" className="custom-control-input" checked={isOnOff} id="customSwitch1" onChange={(e) => getQrcode(e)} />
                                                    <label className="custom-control-label" htmlFor="customSwitch1"></label>
                                                </div>
                                            </div>
                                        </div>
                                        {qrcbox &&
                                            <div className="row mt-5">
                                                <div className="col-md-12">
                                                    <div className="row">
                                                        {qrcbox && !isUserOnOff ?
                                                            <div className="col-md-12 text-center">
                                                                <Image src={qrc} width={140} height={140} alt="" />
                                                            </div>
                                                            : ''}
                                                        <div className="col-md-12">
                                                            {skey ?
                                                                <div className="text-center mb-4">
                                                                    <p className="font-weight-bold mb-3 text-content">
                                                                        Save this below key, This will useful in future if you loss 2FA
                                                                    </p>
                                                                    <div className="col-md-12 m-auto">
                                                                        <span className="g-secret"><span className="twof-eli">{skey}</span> <span className="cursor-pointer" onClick={() => copyToClipboard(skey)}><i className="fa fa-copy pl-3 font-weight-bold font-15"></i></span></span>

                                                                    </div>
                                                                </div>
                                                                : ''}
                                                            <div className="row form-group">
                                                                <div className="col-md-2 col-sm-2"></div>
                                                                <div className="col-md-6 col-sm-6 col-8">
                                                                    <input type="text" maxLength="6" value={otp} onChange={(e) => setOtp(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} placeholder="Enter OTP" onKeyDown={e => e.key === 'Enter' && verifyOTP()} className="form-control font-weight-bold text-muted" />
                                                                </div>
                                                                <div className="col-md-4 col-sm-4  col-4 mt-1">
                                                                    <button className="btn-dark-orange" disabled={submitLoader} onClick={() => verifyOTP()}>{submitLoader && (<i className="spinner-border"></i>)} Submit</button>
                                                                </div>
                                                                <div className="col-md-2 col-sm-2 "></div>
                                                            </div>

                                                        </div>
                                                    </div>
                                                    <p className="text-gray text-14 mt-3 mb-2">Download Two-Factor authentication app in your device, this is to help keep your account secure.</p>
                                                    <p className="text-gray text-14">Emergency Backup Code Make a note of this code and keep it somewhere safe. If you lose access to your device you will need this code to register a new device.</p>
                                                </div>
                                            </div>
                                        }
                                    </div>
                                    <div className="security-icon-profile mt-3">
                                        <div className="row">
                                            <div className="col-md-12 d-flex">
                                                <div className="security-box">
                                                    <i className="fa fa-lock text-16 text-primary"></i>
                                                </div>
                                                <div className="pl-3">
                                                    <p className="text-14 text-white mb-0">Withdrawal Password</p>
                                                    <p className="text-12 mb-0 text-gray">Set a password for withdrawals</p>
                                                </div>
                                            </div>
                                            <div className="col-md-12 mt-3">
                                                <WithdrawalPin isWithPinSet={withPinSt} />

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <BankDetails bankData={bankData} getProfileData={() => getProfileData()} />
                            <WhitelistAddress userData={userData} />
                        </div>
                        <div className="col-xl-6 col-md-6">
                            {authData?.amlData?.status == 1 ?
                                <div className="card mb-4">
                                    {authData?.amlData?.itrStatus == 1 && itrFileData?.itrFile ?
                                        <>
                                            <div className="col-md-12">
                                                <h4>ITR File</h4>
                                            </div>
                                            <div className="col-md-12 text-center">
                                                <embed src={"liveness/kyc/itrfile/" + itrFileData?.itrFile} type="application/pdf" class="w-100 h-64 rounded border" />
                                            </div>
                                            <div className="col-md-12 text-center mt-2">
                                                <a href={"liveness/kyc/itrfile/" + itrFileData?.itrFile} download>
                                                    <button className="btn-dark-orange"><i className="fa fa-download"></i> Download</button>
                                                </a>
                                            </div></>
                                        :
                                        <>
                                            <>
                                                <div className="col-md-12 d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <h4 className="fs-20 text-black">Upgrade Super Trader {[0, 2].includes(itrFileData?.itrStatus) ? <small className={"font-13 " + (itrFileData?.itrStatus == 0 ? 'text-warning' : 'text-danger')}>{itrFileData?.itrStatus == 0 ? '(Pending)' : '(Rejected)'}</small> : ""}</h4>
                                                        <p className={"mb-0 mt-1 " + (itrFileData?.itrStatus == 0 ? 'text-gray' : (itrFileData?.itrStatus == 2 ? "text-danger" : "text-gray"))}>{itrFileData?.itrStatus == 0 ? 'Waiting for aprroval.' : itrFileData?.itrStatus == 2 ? itrFileData.itrRejectReason : "Upload your ITR file for become super trader."}</p>
                                                    </div>
                                                    <button className="btn-dark-orange" onClick={() => setShowUpgradeModal(true)}>
                                                        {itrFileData?.itrStatus == 2 || itrFileData?.itrStatus == 0 ? "Update ITR File" : "Upgrade Super Trade"}
                                                    </button>
                                                </div>
                                            </></>
                                    }
                                </div> : ''}
                            <div className="card mb-4">
                                <div className="col-md-12 mb-3">
                                    <h4>Change Password</h4>
                                </div>
                                <div className="col-md-12 mb-3">
                                    <div className="form-group">
                                        <label className="mb-1">Current Password</label>
                                        <div className="input-group">
                                            <input type={passTlg ? "password" : "text"} className="form-control" value={passData.oldPass} onKeyDown={e => e.key === 'Enter' && changePass()} onChange={(e) => setPassData({ ...passData, oldPass: e.target.value })} placeholder="Enter Current Password" />
                                            <div className="input-group-text" onClick={() => setPassTlg(!passTlg)}><i className={"fa fa-" + (!passTlg ? 'eye' : 'eye-slash') + ""}></i></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-group">
                                        <label className="mb-1">New Password</label>
                                        <div className="input-group">
                                            <input type={newPassTlg ? "password" : "text"} onKeyUp={chk_psw} className="form-control" value={passData.newPass} onKeyDown={e => e.key === 'Enter' && changePass()} onChange={(e) => setPassData({ ...passData, newPass: e.target.value })} placeholder="Enter New Password" />
                                            <div className="input-group-text" onClick={() => setNewPassTlg(!newPassTlg)}><i className={"fa fa-" + (!newPassTlg ? 'eye' : 'eye-slash') + ""}></i></div>
                                        </div>
                                        <div className="mt-2">
                                            <p className="text-gray text-14 mb-3">
                                                At least <span id="er4">8 to 32 characters </span> long with <span id="er5">one uppercase letter</span>, <span id="er2">one lowercase letter</span>, <span id="er3">one special character</span>, and <span id="er1">one number</span>.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-12 mb-3">
                                    <div className="form-group">
                                        <label className="mb-1">Confirm Password</label>
                                        <div className="input-group">
                                            <input type={cfmPassTlg ? "password" : "text"} className="form-control" value={passData.cfmPass} onKeyDown={e => e.key === 'Enter' && changePass()} onChange={(e) => setPassData({ ...passData, cfmPass: e.target.value })} placeholder="Enter Confirm Password" />
                                            <div className="input-group-text" onClick={() => setCfmPassTlg(!cfmPassTlg)}><i className={"fa fa-" + (!cfmPassTlg ? 'eye' : 'eye-slash') + ""}></i></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-group">
                                        <label className="mb-1">Email OTP</label>
                                        <input type="text" onKeyDown={e => e.key === 'Enter' && changePass()} maxLength={6} className="form-control" placeholder="Email OTP" value={passData.emailOtp} onChange={(e) => setPassData({ ...passData, emailOtp: e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1') })} />
                                        <div className={"mt-1 text-end text-custom " + (!emailOtptime ? 'cursor-pointer' : '')} onClick={() => { !emailOtptime ? sendEmailOtp() : '' }}><span className="text-primary">{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime ? 'Resend after ' : 'Send OTP'} {emailOtptime}</span></div>
                                    </div>
                                </div>
                                <div className="col-md-12 mb-3">
                                    <div className="form-group">
                                        <label className="mb-1">{isUserOnOff ? '2FA Code' : 'Mobile OTP'}</label>
                                        <input type="text" onKeyDown={e => e.key === 'Enter' && changePass()} maxLength={6} className="form-control" placeholder={isUserOnOff ? '2FA Code' : 'Mobile OTP'} value={passData.mtOtp} onChange={(e) => setPassData({ ...passData, mtOtp: e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1') })} />
                                        {!isUserOnOff ?
                                            <div className={"mt-1 text-end text-custom " + (!mobileOtptime ? 'cursor-pointer' : '')} onClick={() => { !mobileOtptime ? sendMobileOtp() : '' }}><span className="text-primary">{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime ? 'Resend after ' : 'Send OTP'} {mobileOtptime}</span></div>
                                            : ''}
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <button className="btn-dark-orange w-100" onClick={() => changePass()} disabled={changeLoader}>{changeLoader ? <i className={"fa spinner-border fa-spin"}></i> : ""} Change</button>
                                </div>
                            </div>
                            <div className="card mb-4">
                                <div className="col-md-12 mb-3">
                                    <h4>MY GST No.</h4>
                                </div>
                                <div className="row">
                                    <div className="col-md-8 col-xl-10">
                                        <div className="form-group mb-2">
                                            <input type="text" className="form-control" value={gstno} onKeyDown={e => e.key === 'Enter' && changeGstno()} onChange={(e) => setGstno(e.target.value)} placeholder="Enter Your GST No." />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-xl-2 align-items-center d-flex">
                                        <button className="w-100  btn-dark-orange" onClick={() => changeGstno()} disabled={gstLoader}>{gstLoader ? <i className={"fa spinner-border fa-spin"}></i> : ""} Save</button>
                                    </div>
                                </div>
                                <div className="col-md-12 mb-3 mt-2">
                                    <h4>Your Nickname</h4>
                                </div>
                                <div className="row">
                                    <div className="col-md-8 col-xl-10">
                                        <div className="form-group mb-2">
                                            <input type="text" className="form-control" value={nickname} onKeyDown={e => e.key === 'Enter' && addnickname()} onChange={(e) => setNickname(e.target.value)} placeholder="Enter Your Nickname" />
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-xl-2 align-items-center d-flex">
                                        <button className="w-100 btn-dark-orange" onClick={() => addnickname()} disabled={nicknameLoader}>{nicknameLoader ? <i className={"fa spinner-border fa-spin"}></i> : ""} Save</button>
                                    </div>
                                </div>
                            </div>
                            <div className="card">
                                <div className="mb-3">
                                    <h4>Nominee Details</h4>
                                    {authData?.kycStatus != 1 ?
                                        <div className="col-md-12">
                                            <p className="mb-0 text-black-50"><span className="text-warning"><i className="fa fa-info-circle"></i> Complete Your KYC first <a href="/kyc"><b className="text-warning">Click Here</b></a></span></p>
                                        </div> : ''}
                                </div>
                                <div className={(authData?.kycStatus != 1 ? "position-relative" : "")}>
                                    {authData?.kycStatus != 1 ?
                                        <div className="withoverlay"></div>
                                        : ''}
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <div className="form-group">
                                                <label className="mb-1">Full Name</label>
                                                <input type="text" className="form-control" value={nomineeData.fullname} onKeyDown={e => e.key === 'Enter' && changeNominee()} onChange={(e) => setNomineeData({ ...nomineeData, fullname: e.target.value })} placeholder="Enter Fullname" />
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div className="form-group">
                                                <label className="mb-1">Relation</label>
                                                <select className="form-control" value={nomineeData.relation} onChange={(e) => setNomineeData({ ...nomineeData, relation: e.target.value })}>
                                                    <option value="">Select...</option>
                                                    {reletives.map((r, k) => {
                                                        return <option key={k} value={k}>{r}</option>
                                                    })}
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div className="form-group">
                                                <label className="mb-1">Email</label>
                                                <input type="text" className="form-control" value={nomineeData.email} onKeyDown={e => e.key === 'Enter' && changeNominee()} onChange={(e) => setNomineeData({ ...nomineeData, email: e.target.value })} placeholder="Enter Email" />
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div className="form-group">
                                                <label className="mb-1">Mobile</label>
                                                <PhoneInput countryCodeEditable={false} searchclass={true} className="w-100" onKeyDown={e => e.key === 'Enter' && signFirstStep()} value={nomineeData.mobile}
                                                    onChange={(value, country) => handlePhonNumber(value, country)} />
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div className="form-group">
                                                <label className="mb-1">Document Type</label>
                                                <select className="form-control" value={nomineeData.documentType} onChange={(e) => setNomineeData({ ...nomineeData, documentType: e.target.value })}>
                                                    <option value="">Select...</option>
                                                    {docType.map((d, k) => {
                                                        return <option key={k} value={k}>{d}</option>
                                                    })}

                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <div className="form-group">
                                                <label className="mb-1">Document Number</label>
                                                <input type="text" className="form-control" value={nomineeData.documentNumber} onKeyDown={e => e.key === 'Enter' && changeNominee()} onChange={(e) => setNomineeData({ ...nomineeData, documentNumber: e.target.value })} placeholder="Enter Document Number" />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label className="mb-1">Date Of Birth</label>
                                                <input type="date" className="form-control" value={nomineeData.dob} onKeyDown={e => e.key === 'Enter' && changeNominee()} onChange={(e) => setNomineeData({ ...nomineeData, dob: e.target.value })} placeholder="Select..." />
                                            </div>
                                        </div>
                                        <div className="col-md-12 mt-3">
                                            <button className="btn-dark-orange w-100" onClick={() => changeNominee()} disabled={nomineeLoader}>{nomineeLoader ? <i className={"fa spinner-border fa-spin"}></i> : ""} Change</button>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={showUpgradeModal} onHide={() => setShowUpgradeModal(false)} centered className="upload-modal">
                <Modal.Header closeButton>
                    <div>
                        <Modal.Title className="text-white">Upgrade Super Trader</Modal.Title>
                        <p className="text-gray mb-0 font-14">Upload your ITR file for become super trader.</p>
                    </div>
                </Modal.Header>
                <Modal.Body>
                    <div className="upload-container text-center">
                        <label
                            htmlFor="file-upload-modal"
                            className="upload-area cursor-pointer w-100 p-5 d-block mb-0"
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                        >
                            <div className="upload-icon-circle mb-3">
                                <i className="fa fa-upload text-white" style={{ fontSize: '24px' }}></i>
                            </div>
                            <p className="text-white mb-2 font-w400 font-17">Click to upload or drag and drop</p>
                            <p className="text-gray mb-0 font-14">PDF (Max. 10MB)</p>
                            <input
                                id="file-upload-modal"
                                type="file"
                                onChange={handleFileChange}
                                style={{ display: "none" }}
                                accept=".pdf"
                            />
                        </label>
                        {file && (
                            <div className="mt-3 text-white">
                                <i className="fa fa-file-pdf-o mr-2 text-warning"></i>
                                {file.name}
                            </div>
                        )}
                    </div>
                    <div className="col-md-12 mt-4">
                        <button className="btn-dark-orange w-100 py-2 rounded-8" onClick={() => handleSubmit()} disabled={itrFileLoader}>
                            {itrFileLoader ? <i className={'p-1 fa fa-spin spinner-border'}></i> : ''} Upgrade super trade
                        </button>
                    </div>
                </Modal.Body>

            </Modal>
        </>
    )
}