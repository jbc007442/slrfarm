import {getAuth} from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
const WithdrawalPin = (props) =>{
    const {authData,setIsLogout} = useContext(ContextData)
    const [showMdl,setShowMdl] = useState(false)
    const [isTwoFaon,setIsTwoFaon] = useState(false)
    const [addWAddLoader,setAddWAddLoader] = useState(false)
    const [withPinData,setWithPinData] = useState({pin:'',emailOtp:'',mtOtp:'',isChangePin:false,oldPin:''})
    const [mobileOtptime,setMobileOtptime] = useState('')
    const [emailOtptime,setEmailOtptime] = useState('')
    const [mobileLoader,setMobileLoader] = useState(false)
    const [emailLoader,setEmailLoader] = useState(false)
    const mobileDuration = 120;
    let stinterval = ''
    const [mobilestinterval,setMobilestinterval] = useState()
    useEffect(()=>{
       if(authData?.istwofa == 1){
        setIsTwoFaon(true)
       }
    },[authData])
    useEffect(()=>{
        console.log("props",props)
        if(props.isWithPinSet){
            console.log("props -->",props.isWithPinSet)
            setWithPinData({...withPinData,isChangePin:props.isWithPinSet})
        }
    },[props])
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
                type:"WIITHDRAWAL_PIN"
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
    const handleWithpinMdl = (t,c=0) =>{
        setShowMdl(t ? true : false)
        setEmailOtptime('')
        clearInterval(emailstinterval);
        setEmailstinterval('')
        setMobileOtptime('')
        clearInterval(mobilestinterval)
        setMobilestinterval('')
        setWithPinData({...withPinData,isChangePin:(c == 1 ? true : withPinData.isChangePin),pin:'',emailOtp:'',mtOtp:'',oldPin:''})
        setAddWAddLoader(false)
    }
    useEffect(()=>{
        console.log("emailOtptime ",emailOtptime)
    },[emailOtptime])
    const setWithPin = async() =>{
        if(addWAddLoader){
           return false
        }
        if(withPinData.isChangePin){
            if(!withPinData.oldPin){
                toast.error("Enter Old Pin")
                return false
             }
             if(withPinData.oldPin.length != 4){
                 toast.error("Withdraw Old Pin length must be 4 digit")
                 return false
             }
        }
        if(!withPinData.pin){
           toast.error("Enter "+(withPinData.isChangePin ? 'New ' : '')+"Pin")
           return false
        }
        if(withPinData.pin.length != 4){
            toast.error("Withdraw "+(withPinData.isChangePin ? 'New ' : '')+"Pin length must be 4 digit")
            return false
        }
        if(!withPinData.emailOtp){
            toast.error("Enter Email OTP")
            return false
        }
        if(withPinData.emailOtp.length != 6){
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if(!withPinData.mtOtp){
            toast.error("Enter "+(isTwoFaon ? '2FA Code' : 'Mobile OTP'))
            return false
        }
        if(withPinData.mtOtp.length != 6){
            toast.error((isTwoFaon ? '2FA Code' : 'Mobile OTP')+" length must be 6 digit")
            return false
        }
        setAddWAddLoader(true)
        let authTkn = getAuth()
        console.log("authTkn",authTkn)
        let response = await fetch(process.env.API_URL+"set-withdraw-pin", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                pin:withPinData.pin,
                emailOtp:withPinData.emailOtp,
                mtOtp:withPinData.mtOtp,
                isTwofa:isTwoFaon,
                isChangePin:withPinData.isChangePin,
                oldPin:withPinData.oldPin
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
            toast.success(response.message)
            handleWithpinMdl(false,1)
            
        }
    }
    return <>
        <div className="card h-auto">
            <div className="card-header pb-2 d-block  flex-wrap border-0">
                <div className="row ">
                    <div className="col-md-12">
                        <h4 className="fs-20 text-black">Set a withdrawal password to continue</h4>
                    </div>
                </div>
            </div>
            <div className="card-body pt-2">
                <div className="row">
                    <div className="col-md-12">
                        <p>This is required to make your inr and crypto withdrawals more secure.</p>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12 text-center">
                        <button className="btn btn-common" onClick={()=>handleWithpinMdl(1)}>{withPinData.isChangePin ? 'Change' : 'Set'} Pin</button>
                    </div>
                </div>
            </div>
        </div>
        <Modal show={showMdl} centered>
			<Modal.Header>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50">{withPinData.isChangePin ? 'Change' : 'Set'} a withdrawal password</h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
				<div className="row text-start">
					<div className="col-md-12">
                        {withPinData.isChangePin ? 
                           <div className="form-group mb-3">
                                <label className="mb-1"><strong>Old Pin</strong></label>
                                <input type="text" onKeyDown={e => e.key === 'Enter' &&  setWithPin()} maxLength={4} className="form-control" placeholder="Enter Old Pin" value={withPinData.oldPin} onChange={(e)=>setWithPinData({...withPinData,oldPin:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                            </div>
                        : ''}
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>{withPinData.isChangePin ? 'New' : ''} Pin</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  setWithPin()} maxLength={4} className="form-control" placeholder={"Enter "+(withPinData.isChangePin ? 'New ' : '')+"Pin"} value={withPinData.pin} onChange={(e)=>setWithPinData({...withPinData,pin:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                        </div>
                        <div className="form-group mb-0">
                            <label className="mb-1"><strong>Email OTP</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  setWithPin()} maxLength={6} className="form-control" placeholder="Email OTP" value={withPinData.emailOtp} onChange={(e)=>setWithPinData({...withPinData,emailOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                            <div className={"mt-1 text-end text-custom "+(!emailOtptime ? 'cursor-pointer' : '')} onClick={()=>{!emailOtptime ? sendEmailOtp() : ''}}><span>{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime  ? 'Resend after ' : 'Send OTP'} {emailOtptime}</span></div>
                        </div>
                        <div className="form-group">
                            <label className="mb-1"><strong>{isTwoFaon ? '2FA Code' : 'Mobile OTP'}</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  setWithPin()} maxLength={6} className="form-control" placeholder={isTwoFaon ? '2FA Code' : 'Mobile OTP'} value={withPinData.mtOtp} onChange={(e)=>setWithPinData({...withPinData,mtOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                            {!isTwoFaon ?
                            <div className={"mt-1 text-end text-custom "+(!mobileOtptime ? 'cursor-pointer' : '')} onClick={()=>{!mobileOtptime ? sendMobileOtp() : ''}}><span>{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime  ? 'Resend after ' : 'Send OTP'} {mobileOtptime}</span></div>
                            :''}
                        </div>
					</div>
				</div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
				<button className="btn btn-dark light btn-sm" onClick={()=>!addWAddLoader ? handleWithpinMdl(0) : ''}>
					Cancel
				</button>
				<button className="btn btn-success btn-sm" onClick={()=>setWithPin()} disabled={addWAddLoader}>
				<i className={(addWAddLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit
				</button>
			</Modal.Footer>
        </Modal>
    </>
 }
 export default WithdrawalPin