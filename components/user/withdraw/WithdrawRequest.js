import {getAuth, isValidWalletAddress } from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import Link from "next/link";
const WithdrawRequest = (props) =>{
    const {authData,setIsLogout,setAuthData} = useContext(ContextData)
    const [showMdl,setShowMdl] = useState(false)
    const [isTwoFaon,setIsTwoFaon] = useState(false)
    const [withPinSt,setWithPinSt] = useState(false)
    const [addWAddLoader,setAddWAddLoader] = useState(false)
    const [withdata,setWithdata] = useState({address:'',amount:'',pin:'',emailOtp:'',mtOtp:'',type:''})
    const [mobileOtptime,setMobileOtptime] = useState('')
    const [emailOtptime,setEmailOtptime] = useState('')
    const [mobileLoader,setMobileLoader] = useState(false)
    const [emailLoader,setEmailLoader] = useState(false)
    useEffect(()=>{
        console.log("props",props)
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
        console.log("start time")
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
        console.log('mobileOtpStatus',mobileOtptime)
        if(mobileLoader || mobileOtptime){
            return false
        }
        setMobileLoader(true)
        let authTkn = getAuth()
        console.log("authTkn",authTkn)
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
        console.log('emailOtptime',emailOtptime)
        if(emailLoader || emailOtptime){
            return false
        }
        setEmailLoader(true)
        let authTkn = getAuth()
        console.log("authTkn",authTkn)
        let response = await fetch(process.env.API_URL+"send-useremail-otp", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                a:0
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
        setWithdata({address:'',amount:'',pin:'',emailOtp:'',mtOtp:'',type:''})
        setAddWAddLoader(false)
    }
    useEffect(()=>{
        console.log("emailOtptime ",emailOtptime)
    },[emailOtptime])
    const sendWithReq = async() =>{
        if(addWAddLoader){
           return false
        }
        if(withdata.type == ''){
            toast.error("Select Token Type")
            return false
         }
        if(!withdata.address){
           toast.error("Enter Wallet Address")
           return false
        }
        if(!isValidWalletAddress(withdata.address)){
           toast.error("Invalid Wallet Address")
           return false
        }
        if(!withdata.amount){
            toast.error("Enter Amount")
            return false
        }
        if(parseFloat(withdata.amount) > (withdata.type == '0' ? parseFloat(authData?.balance?.IFV) : parseFloat(authData?.balance?.USDT))){
            toast.error("Your "+(withdata.type == '0' ? 'IFV' : 'USDT')+" balance is insufficiant")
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
        console.log("authTkn",authTkn)
        let response = await fetch(process.env.API_URL+"send-withdrawal-request", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                address:withdata.address,
                amount:withdata.amount,
                pin:withdata.pin,
                emailOtp:withdata.emailOtp,
                mtOtp:withdata.mtOtp,
                type:withdata.type,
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
            if(response?.remainIFVBal){
                if(type == 0){
                    setAuthData({...authData,balance:{...authData.balance,IFV:response.remainBal}})
                }else{
                    setAuthData({...authData,balance:{...authData.balance,USDT:response.remainBal}})

                }
            }
            toast.success(response.message)
            props.refreshWithHis()
            handleWithMdl(false)
            
        }
    }
    return <>
        <button className="btn btn-success p-2 mt-4" onClick={()=>handleWithMdl(true)}>Withdraw Request</button>
        <Modal show={showMdl} centered>
			<Modal.Header>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50">Send Withdraw Request</h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
                <div className="col-md-12">
                    <p><span className="badge badge-cyan">IFV Balance : {authData?.balance?.IFV || 0} IFV</span>  <span className="badge badge-cyan">USDT balance : {authData?.balance?.USDT || 0} USDT</span></p>
                </div>
                {!withPinSt ?
                <p className="mb-2 deposit-warning">
                    <span className="text-warning">
                        <i className="fa fa-info-circle"></i> Withdrawal password required to make your crypto withdrawals more secure.  <Link href="/profile"><b className="text-warning">Click Here</b></Link>
                    </span>
                </p>
                :''}
                <div className={"col-md-12 "+(!withPinSt ? 'position-relative' : '')}>
                    {!withPinSt ? 
                        <div className="withoverlay"></div>
                    : ''}
                    <div className={"row text-start "+(!withPinSt ? "withopecity" : "")}>
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1"><strong>Token Type</strong></label>
                                <select className="form-control" placeholder="Enter Wallet Address" value={withdata.type} onChange={(e)=>setWithdata({...withdata,type:e.target.value})}>
                                    <option value="">All</option>
                                    <option value="1">USDT</option>
                                    <option value="0">IFV</option>
                                </select>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1"><strong>Address</strong></label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' &&  sendWithReq()} className="form-control" placeholder="Enter Wallet Address" value={withdata.address} onChange={(e)=>setWithdata({...withdata,address:e.target.value})}/>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="form-group mb-3">
                                <label className="mb-1"><strong>{withdata.type == '0' ? 'IFV' : 'USDT'} Amount</strong></label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' &&  sendWithReq()}  className="form-control" placeholder="Enter Amount" value={withdata.amount} onChange={(e)=>setWithdata({...withdata,amount:e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')})}/>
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
					Cancel
				</button>
                
                {withPinSt ? 
				<button className="btn btn-success btn-sm" onClick={()=>sendWithReq()} disabled={addWAddLoader}>
				<i className={(addWAddLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit
				</button>
                :''}
			</Modal.Footer>
        </Modal>
    </>
 }
 export default WithdrawRequest