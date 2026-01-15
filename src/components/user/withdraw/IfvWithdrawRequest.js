
"use client"
import { getAuth, isValidWalletAddress, toFloat } from "@/utils/comman";
import { useState, useContext, useEffect } from "react"
import toast, { Toaster } from 'react-hot-toast';
import { ContextData } from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import Link from "next/link";


const IfvWithdrawRequest = (props) => {
    const { authData, setIsLogout, setAuthData } = useContext(ContextData)
    const [showMdl, setShowMdl] = useState(false)
    const [isTwoFaon, setIsTwoFaon] = useState(false)
    const [withPinSt, setWithPinSt] = useState(false)
    const [addWAddLoader, setAddWAddLoader] = useState(false)
    const [withdata, setWithdata] = useState({ address: '', amount: '', pin: '', emailOtp: '', mtOtp: '', type: '', terms: false })
    const [mobileOtptime, setMobileOtptime] = useState('')
    const [emailOtptime, setEmailOtptime] = useState('')
    const [mobileLoader, setMobileLoader] = useState(false)
    const [emailLoader, setEmailLoader] = useState(false)
    const [whiteAddressList, setWhiteAddressList] = useState([])
    const [withFee, setWithFee] = useState(0)
    const [ifvUsdtPrice, setIfvUsdtPrice] = useState(0)
    const [ifvWithRule, setIfvWithRule] = useState({})
    const getWhiteListAddress = async () => {
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "get-whitelist-address", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                a: 1
            })
        });

        if (response.status == 200) {
            response = await response.json()
            setWhiteAddressList(response.data)
        } else {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            }
        }
    }
    useEffect(() => {
        getWhiteListAddress()
    }, [])

    useEffect(() => {
        setWithFee(props?.withFee || 0)
        props?.ifvUsdtPrice ? setIfvUsdtPrice(props?.ifvUsdtPrice) : ''
        props?.ifvWithRule ? setIfvWithRule({ ...props?.ifvWithRule, isIfvReqPending: ifvWithRule?.isIfvReqPending == 1 ? 1 : props?.ifvWithRule.isIfvReqPending }) : ''

    }, [props])
    useEffect(() => {
        if (authData?.isSetWithPin) {
            setWithPinSt(authData?.isSetWithPin)
        } else {
            setWithPinSt(false)
        }
        setIsTwoFaon(authData?.istwofa ? true : false)
    }, [authData])
    const mobileDuration = 120;
    let stinterval = ''
    const [mobilestinterval, setMobilestinterval] = useState()
    const nextMobileResendOtp = () => {
        if (authData?.kycStatus != 1) {
            toast.error("Please complete your KYC")
            return false
        }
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
        if (authData?.kycStatus != 1) {
            toast.error("Please complete your KYC")
            return false
        }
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
        if (authData?.kycStatus != 1) {
            toast.error("Please complete your KYC")
            return false
        }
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
    const withdrawalValidation = () => {
        if (!withdata.address) {
            toast.error("Select Wallet Address")
            return false
        }
        if (!isValidWalletAddress(withdata.address)) {
            toast.error("Invalid Wallet Address")
            return false
        }
        if (!withdata.amount) {
            toast.error("Enter Amount")
            return false
        }

        if (parseFloat(ifvWithRule.minAmt) > parseFloat(withdata.amount)) {
            toast.error("You can withdrwal Min " + ifvWithRule.minAmt + " IFV per transaction")
            return false
        }
        if (parseFloat(ifvWithRule.maxAmt) < parseFloat(withdata.amount)) {
            toast.error("You can withdrwal Max " + ifvWithRule.maxAmt + " IFV per transaction")
            return false
        }
        if (parseFloat(authData?.balance?.IFV) < parseFloat(ifvWithRule.minBalance)) {
            toast.error("IFV balance is insufficient")
            return false
        }
        if (parseFloat(authData?.balance?.USDT) < parseFloat(withFee)) {
            toast.error("Your USDT balance is insufficient for fee")
            return false
        }

        if (parseFloat(withdata.amount) > (parseFloat(authData?.balance?.IFV))) {
            toast.error("Your IFV balance is insufficient")
            return false
        }
        return true
    }
    const sendEmailOtp = async () => {
        if (authData?.kycStatus != 1) {
            toast.error("Please complete your KYC")
            return false
        }
        if (emailLoader || emailOtptime) {
            return false
        }

        let isSuccess = withdrawalValidation()
        if (!isSuccess) {
            return false
        }

        setEmailLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "send-useremail-otp", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                type: "IFV_WITHDRAW",
                otherData: { amount: toFloat(withdata.amount), address: withdata.address }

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
    const handleWithMdl = (t) => {
        let address = []
        if (props?.whiteAddressList) {
            address = props?.whiteAddressList.filter((a) => a.isWithdrawPrimary == 1)
        }
        setShowMdl(t ? true : false)
        setEmailOtptime('')
        clearInterval(emailstinterval);
        setEmailstinterval('')
        setMobileOtptime('')
        clearInterval(mobilestinterval)
        setMobilestinterval('')
        setWithdata({ ...withdata, address: address[0]?.address || '', amount: '', pin: '', emailOtp: '', mtOtp: '', terms: false })
        setAddWAddLoader(false)
    }

    const sendWithReq = async () => {
        if (authData?.kycStatus != 1) {
            toast.error("Please complete your KYC")
            return false
        }
        if (addWAddLoader) {
            return false
        }
        let isSuccess = withdrawalValidation()
        if (!isSuccess) {
            return false
        }
        if (!withdata.terms) {
            toast.error("Please accept Withdrawals condition for approval")
            return false
        }
        if (!withdata.pin) {
            toast.error("Enter Pin")
            return false
        }
        if (withdata.pin.length != 4) {
            toast.error("Pin length must be 4 digit")
            return false
        }
        if (!withdata.emailOtp) {
            toast.error("Enter Email OTP")
            return false
        }
        if (withdata.emailOtp.length != 6) {
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if (!withdata.mtOtp) {
            toast.error("Enter " + (isTwoFaon ? '2FA Code' : 'Mobile OTP'))
            return false
        }
        if (withdata.mtOtp.length != 6) {
            toast.error((isTwoFaon ? '2FA Code' : 'Mobile OTP') + " length must be 6 digit")
            return false
        }
        setAddWAddLoader(true)
        let authTkn = getAuth()
        let bodyData = {
            address: withdata.address,
            amount: withdata.amount,
            pin: withdata.pin,
            emailOtp: withdata.emailOtp,
            mtOtp: withdata.mtOtp,
            isTwofa: isTwoFaon

        }
        bodyData.ifvUsdtPrice = ifvUsdtPrice

        let response = await fetch(process.env.API_URL + "send-ifv-withdrawal-request", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify(bodyData)
        });
        if (response.status != 200) {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            } else {
                setAddWAddLoader(false)
                toast.error(response.message)
            }
        } else {
            response = await response.json()
            if (response?.remainBal) {
                setIfvWithRule({ ...ifvWithRule, isIfvReqPending: 1 })
                setAuthData({ ...authData, balance: { ...authData.balance, IFV: response.remainBal, USDT: response.remainUsdt } })
            }

            toast.success(response.message)
            props?.type != 1 && props.refreshWithHis()
            handleWithMdl(false)

        }
    }

    return <>
        {props?.type == 1 ?
            <button className='btn-red' onClick={() => handleWithMdl(true)}>Withdraw</button>
            : <button className='btn-dark-orange w-100' onClick={() => handleWithMdl(true)}>Withdraw IFV</button>}
        <Modal show={showMdl} centered>
            <Modal.Header>
                <div className="text-center">
                    <h6>
                        {authData?.kycStatus != 1 ?
                            <span className="text-warning"><i className="fa fa-info-circle"></i> Complete Your KYC first <a href="/kyc" className="text-warning">Click Here</a></span> :
                            (!authData?.state ? <span className="text-warning"><i className="fa fa-info-circle"></i> Please fillup your state in profile section.</span> :
                                (!withPinSt ? <span className="text-warning"><i className="fa fa-info-circle"></i> Withdrawal password required to make your crypto withdrawals more secure. <Link href="/profile" className="text-warning">Click Here</Link></span> :
                                    (ifvWithRule?.isIfvReqPending ? <span className="text-warning"><i className="fa fa-info-circle"></i> Your IFV withdrawal request is currently pending</span> :
                                        "Send IFV Withdraw Request")))}</h6>
                </div>
            </Modal.Header>
            <Modal.Body>
                <div className={"col-md-12 position-relative"}>
                    {!withPinSt || authData?.kycStatus != 1 || !authData?.state || ifvWithRule?.isIfvReqPending == 1 ?
                        <div className="withoverlay"></div>
                        : ''}
                    <div className={"row text-start " + (!withPinSt || !authData?.state || authData?.kycStatus != 1 || ifvWithRule?.isIfvReqPending == 1 ? "withopecity" : "")}>
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1">Select Withdraw Address</label>
                                <select className="form-control" value={withdata.address} onChange={(e) => setWithdata({ ...withdata, address: e.target.value })}>
                                    <option value="">Whitelisted Withdraw Address</option>
                                    {whiteAddressList.map((a, k) => {
                                        return <option key={k} value={a.address}>{a.address}</option>
                                    })}
                                </select>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1 w-100">IFV Amount <span className="float-end text-success"><b>Min {ifvWithRule?.minAmt + ' IFV'}</b></span></label>
                                <div className="input-group">
                                    <input type="text" onKeyDown={e => e.key === 'Enter' && sendWithReq()} className="form-control border-end-0" placeholder="Enter Amount" value={withdata.amount} onChange={(e) => setWithdata({ ...withdata, amount: e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1') })} />
                                    <div className="input-group-text cursor-pointer text-primary" onClick={() => setWithdata({ ...withdata, amount: (ifvWithRule?.maxAmt < authData?.balance?.IFV ? ifvWithRule?.maxAmt : authData?.balance?.IFV) })}><b>Max</b></div>
                                </div>
                                <p className="float-end text-primary mb-0">Fee : ${withFee}</p>
                            </div>
                            <div className="form-group">
                                <div className="form-check custom-checkbox mb-3 checkbox-info">
                                    <input type="checkbox" checked={withdata.terms ? true : false} onChange={(e) => setWithdata({ ...withdata, terms: e.target.checked })} className="br-primary cursor-pointer form-check-input mt-3" id="customCheckBox3" required />
                                    <label className="form-check-label cursor-pointer text-green" htmlFor="customCheckBox3">Withdrawals are approved within a 30-minute cycle, between 9am to 9pm.</label>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1">Pin</label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' && sendWithReq()} maxLength={4} className="form-control" placeholder="Enter Pin" value={withdata.pin} onChange={(e) => setWithdata({ ...withdata, pin: e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1') })} />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group mb-0">
                                <label className="mb-1">Email OTP</label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' && sendWithReq()} maxLength={6} className="form-control" placeholder="Email OTP" value={withdata.emailOtp} onChange={(e) => setWithdata({ ...withdata, emailOtp: e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1') })} />
                                <div className={"mt-1 text-end text-custom " + (!emailOtptime ? 'cursor-pointer' : '')} onClick={() => { !emailOtptime ? sendEmailOtp() : '' }}><span className="text-primary">{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime ? 'Resend after ' : 'Send OTP'} {emailOtptime}</span></div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group">
                                <label className="mb-1">{isTwoFaon ? '2FA Code' : 'Mobile OTP'}</label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' && sendWithReq()} maxLength={6} className="form-control" placeholder={isTwoFaon ? '2FA Code' : 'Mobile OTP'} value={withdata.mtOtp} onChange={(e) => setWithdata({ ...withdata, mtOtp: e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1') })} />
                                {!isTwoFaon ?
                                    <div className={"mt-1 text-end text-custom " + (!mobileOtptime ? 'cursor-pointer' : '')} onClick={() => { !mobileOtptime ? sendMobileOtp() : '' }}><span className="text-primary">{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime ? 'Resend after ' : 'Send OTP'} {mobileOtptime}</span></div>
                                    : ''}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mt-4">
                    {withPinSt && authData?.kycStatus == 1 && authData?.state && ifvWithRule?.isIfvReqPending != 1 ?
                        <div className="col-md-6"><button className="btn-dark-orange w-100" onClick={() => sendWithReq()} disabled={addWAddLoader}>
                            <i className={(addWAddLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit
                        </button></div>
                        : ''}
                    <div className="col-md-6 m-auto">
                        <button className="btn-outline-secondary w-100" onClick={() => !addWAddLoader ? handleWithMdl(0) : ''}>Cancel</button>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    </>
}
export default IfvWithdrawRequest