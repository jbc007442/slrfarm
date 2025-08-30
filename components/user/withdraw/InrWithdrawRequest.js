import {getAuth, toFloat } from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import Link from "next/link";
const InrWithdrawRequest = (props) =>{
    const {authData,setIsLogout,setAuthData} = useContext(ContextData)
    const [showMdl,setShowMdl] = useState(false)
    const [isTwoFaon,setIsTwoFaon] = useState(false)
    const [withPinSt,setWithPinSt] = useState(false)
    const [addWAddLoader,setAddWAddLoader] = useState(false)
    const [withdata,setWithdata] = useState({amount:'',pin:'',emailOtp:'',mtOtp:'',remark:''})
    const [bankData,setBankData] = useState({account:'', accountName:'',ifsc:'',type:'',payAccountData:{},mindeposit:0})
    const [mobileOtptime,setMobileOtptime] = useState('')
    const [emailOtptime,setEmailOtptime] = useState('')
    const [mobileLoader,setMobileLoader] = useState(false)
    const [emailLoader,setEmailLoader] = useState(false)
   
    useEffect(()=>{
        setBankData({
            account:props?.bankData?.account, 
            accountName:props?.bankData?.accountName,
            type:props?.bankData?.type,
            ifsc:props?.bankData?.ifsc,
            payAccountData:props?.bankData?.payAccountData,
            mindeposit:props?.bankData?.mindeposit,
        })
    },[props?.bankData])

    useEffect(()=>{
        setWithdata({...withdata,type:props?.tokenType})
    },[props?.tokenType])
    useEffect(()=>{
        if(props.isWithPinSet){
            setWithPinSt(props.isWithPinSet)
        }
    },[props])
    useEffect(()=>{
        setIsTwoFaon(authData?.istwofa ? true : false)
    },[authData])
    const mobileDuration = 120;
    let stinterval = ''
    const [mobilestinterval,setMobilestinterval] = useState()
    const nextMobileResendOtp=()=>{
        let countdown = mobileDuration
        const minutes = Math.floor(mobileDuration / 60);
        const seconds = countdown % 60;
        setMobileOtptime(minutes+' : '+seconds+'s')
        if(stinterval){
            clearInterval(stinterval);
            setMobilestinterval('')
        }
        stinterval = setInterval(function(){
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setMobileOtptime(minutes+' : '+seconds+'s')      
            if (countdown <= 0) {
              clearInterval(stinterval);
              setMobilestinterval('')

              setMobileOtptime('')

            }
        }, 1000);
        setMobilestinterval(stinterval)
        
    };
    const sendMobileOtp = async() =>{
        if(mobileLoader || mobileOtptime){
            return false
        }
        setMobileLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"send-usermobile-otp", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                a:0
            })
        });
        if(response.status != 200){
            response = await response.json()
            setMobileLoader(false)
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
               toast.error(response.message)
            }
        }else{
            setMobileLoader(false)
            nextMobileResendOtp()
        }
    }
    const emailDuration = 120;
    let eint = ''
    const [emailstinterval,setEmailstinterval] = useState()
    const nextEmailResendOtp=()=>{
        let countdown = emailDuration
        const minutes = Math.floor(emailDuration / 60);
        const seconds = countdown % 60;
        setEmailOtptime(minutes+' : '+seconds+'s')
        if(eint){
            clearInterval(eint);
            setEmailstinterval('')
        }
        eint = setInterval(function(){
            countdown--;
            const minutes = Math.floor(countdown / 60);
            const seconds = countdown % 60;
            setEmailOtptime(minutes+' : '+seconds+'s')      
            if (countdown <= 0) {
              clearInterval(eint);
              setEmailstinterval('')
              setEmailOtptime('')

            }
        }, 1000);
        setEmailstinterval(eint)

        
    };
    const sendEmailOtp = async() =>{
        if(emailLoader || emailOtptime){
            return false
        }
        if(!withdata.amount){
            toast.error("Enter Amount")
            return false
        }
        if(parseFloat(withdata.amount) > parseFloat(authData?.balance?.INR)){
            toast.error("Your INR balance is insufficient")
            return false
        }
        setEmailLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"send-useremail-otp", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:"INR_WITHDRAW",
                otherData:{amount:toFloat(withdata.amount)}
            })
        });
        if(response.status != 200){
            response = await response.json()
            setEmailLoader(false)
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
               toast.error(response.message)
            }
        }else{
            setEmailLoader(false)
            nextEmailResendOtp()
        }
    }
    const handleWithMdl = (t) =>{
        setShowMdl(t ? true : false)
        setEmailOtptime('')
        clearInterval(emailstinterval);
        setEmailstinterval('')
        setMobileOtptime('')
        clearInterval(mobilestinterval)
        setMobilestinterval('')
        setWithdata({...withdata,remark:'',amount:'',pin:'',emailOtp:'',mtOtp:''})
        setAddWAddLoader(false)
    }
    
    const sendWithReq = async() =>{
        if(addWAddLoader){
           return false
        }
        if(authData?.kycStatus!=1){
            toast.error("Please complete your KYC")
            return false 
        }
        if(!withdata.amount){
            toast.error("Enter Amount")
            return false
        }
        if(parseFloat(withdata.amount) > parseFloat(authData?.balance?.INR)){
            toast.error("Your INR balance is insufficient")
            return false
        }
        if(!withdata.remark){
            toast.error("Enter Remark")
            return false
        }
        if(!withdata.pin){
            toast.error("Enter Pin")
            return false
        }
        if(withdata.pin.length != 4){
            toast.error("Pin length must be 4 digit")
            return false
        }
        if(!withdata.emailOtp){
            toast.error("Enter Email OTP")
            return false
        }
        if(withdata.emailOtp.length != 6){
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if(!withdata.mtOtp){
            toast.error("Enter "+(isTwoFaon ? '2FA Code' : 'Mobile OTP'))
            return false
        }
        if(withdata.mtOtp.length != 6){
            toast.error((isTwoFaon ? '2FA Code' : 'Mobile OTP')+" length must be 6 digit")
            return false
        }
        setAddWAddLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"send-inr-withdrawal-request", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                remark:withdata.remark,
                amount:withdata.amount,
                pin:withdata.pin,
                emailOtp:withdata.emailOtp,
                mtOtp:withdata.mtOtp,
                isTwofa:isTwoFaon
            })
        });
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
               setAddWAddLoader(false)
               toast.error(response.message)
            }
        }else{
            response = await response.json()
            if(response?.remainBal){
                setAuthData({...authData,balance:{...authData.balance,INR:response.remainBal}})
                
            }
            toast.success(response.message)
            props.refreshWithHis()
            handleWithMdl(false)
            
        }
    }
    
    return <>
        <button className="btn btn-sm btn-light" onClick={()=>handleWithMdl(true)}>Withdraw INR</button>
        <Modal show={showMdl} centered className="cusmdl" >
			<Modal.Header>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50">
                    {(authData?.kycStatus!=1 ? <span className="text-warning"><i className="fa fa-info-circle"></i> Complete Your KYC first <a href="/kyc"><b className="text-warning">Click Here</b></a></span> : (bankData.account=='' ? <span className="text-warning"><i className="fa fa-info-circle"></i> Please verify your Bank Account details first. <Link href="/profile"><b className="text-warning">Click Here</b></Link></span> : "Send INR Withdraw Request" )) }
                    </h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
                {!withPinSt || !authData?.state ?
                <p className="mb-2 deposit-warning">
                    <span className="text-warning">
                        <i className="fa fa-info-circle"></i> {!authData?.state ? "Please fillup your state in profile section." : "Withdrawal password required to make your INR withdrawals more secure."}  <Link href="/profile"><b className="text-warning">Click Here</b></Link>
                    </span>
                </p>
                :''}
                <div className={"col-md-12 "+(!withPinSt ? 'position-relative' : '')}>
                    {!withPinSt  || bankData.account=='' || authData?.kycStatus!=1 || !authData?.state ? 
                        <div className="withoverlay"></div>
                    : ''}
                    <div className={"row text-start "+(!withPinSt || bankData.account=='' || authData?.kycStatus!=1 || !authData?.state ? "withopecity" : "")}>
                        <div className="col-md-12">
                            <p className="text-danger mb-2"><b>Withdraw to this bank account</b></p>
                        </div>
                        <div className="col-md-12">
                            <div className="bankda mb-3">
                                <p className="mb-1"><b>Account Number :</b> <span className="lp-3">{bankData.account}</span></p>
                                <p className="mb-1"><b>IFSC Code :</b> <span className="lp-3">{bankData.ifsc}</span></p>
                                <p className="mb-1"><b>Account Type :</b> <span className="lp-3">{bankData.type}</span></p>
                            </div>
                        </div>
                        <div  className="col-md-12 text-center">
                            <p>Min ₹500 per transaction | Max ₹5L per transaction | Total ₹20 Lakhs per day | Processing time - upto 24 hours (during banking hours and weekdays) | Won't be processed on weekends and banking holidays | Fee (inclusive of all taxes): ₹30 per transaction</p>
                        </div>
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1"><strong>INR Amount</strong></label><span className="float-end"><b className="text-success">AVAILABLE BALANCE : ₹{authData?.balance?.INR}</b></span>
                                <div className="input-group">
                                    <input type="text" onKeyDown={e => e.key === 'Enter' &&  sendWithReq()}  className="form-control border-end-0" placeholder="Enter Amount" value={withdata.amount} onChange={(e)=>setWithdata({...withdata,amount:e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                    <div className="input-group-text cursor-pointer text-primary" onClick={()=>setWithdata({...withdata,amount:authData?.balance?.INR})}><b>Max</b></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1"><strong>Remark</strong></label>
                                <input type="text" className="form-control" onKeyDown={e => e.key === 'Enter' &&  sendWithReq()}  placeholder="Enter Remark" value={withdata.remark} onChange={(e)=>setWithdata({...withdata,remark:e.target.value})}/>
                            </div>
                        </div>
                        
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1"><strong>Pin</strong></label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' &&  sendWithReq()} maxLength={4} className="form-control" placeholder="Enter Pin" value={withdata.pin} onChange={(e)=>setWithdata({...withdata,pin:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group mb-0">
                                <label className="mb-1"><strong>Email OTP</strong></label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' &&  sendWithReq()} maxLength={6} className="form-control" placeholder="Email OTP" value={withdata.emailOtp} onChange={(e)=>setWithdata({...withdata,emailOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                <div className={"mt-1 text-end text-custom "+(!emailOtptime ? 'cursor-pointer' : '')} onClick={()=>{!emailOtptime ? sendEmailOtp() : ''}}><span>{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime  ? 'Resend after ' : 'Send OTP'} {emailOtptime}</span></div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group">
                                <label className="mb-1"><strong>{isTwoFaon ? '2FA Code' : 'Mobile OTP'}</strong></label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' &&  sendWithReq()} maxLength={6} className="form-control" placeholder={isTwoFaon ? '2FA Code' : 'Mobile OTP'} value={withdata.mtOtp} onChange={(e)=>setWithdata({...withdata,mtOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                {!isTwoFaon ?
                                <div className={"mt-1 text-end text-custom "+(!mobileOtptime ? 'cursor-pointer' : '')} onClick={()=>{!mobileOtptime ? sendMobileOtp() : ''}}><span>{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime  ? 'Resend after ' : 'Send OTP'} {mobileOtptime}</span></div>
                                :''}
                            </div>
                        </div>
                    </div>
                </div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
				<button className="btn btn-dark light btn-sm" onClick={()=>!addWAddLoader ? handleWithMdl(0) : ''}>
					Close
				</button>
                
                {withPinSt && bankData.account!='' && authData?.kycStatus==1  ? 
				<button className="btn btn-success btn-sm" onClick={()=>sendWithReq()} disabled={addWAddLoader}>
				<i className={(addWAddLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit
				</button>
                :''}
			</Modal.Footer>
        </Modal>
    </>
 }
 export default InrWithdrawRequest