import {getAuth} from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import Flatpickr from "react-flatpickr";
const InrDepositRequest = (props) =>{
    const {authData,setIsLogout} = useContext(ContextData)
    const [isTwoFaon,setIsTwoFaon] = useState(false)
    const [depReqLoader,setDepReqLoader] = useState(false)
    const [bankData,setBankData] = useState({account:'', accountName:'',payAccountData:{},mindeposit:0})
    const [mobileOtptime,setMobileOtptime] = useState('')
    const [emailOtptime,setEmailOtptime] = useState('')
    const [mobileLoader,setMobileLoader] = useState(false)
    const [emailLoader,setEmailLoader] = useState(false)
    const [inrDepMdl,setInrDepMdl] = useState(false)
    const [aknDepMdl,setAknDepMdl] = useState(false)
    const [inrDepData,setInrDepData] = useState({modeOfPayment:'',amount:0,utr_transactionId:'',transactionOn:'',emailOtp:'',mtOtp:''})
    const [akApp,setAkApp] = useState(false)
    const [terms,setTerms] = useState(false)
    
    useEffect(()=>{
        setBankData({
            account:props?.bankData?.account, 
            accountName:props?.bankData?.accountName,
            payAccountData:props?.bankData?.payAccountData,
            mindeposit:props?.bankData?.mindeposit
        })
    },[props?.bankData])
    useEffect(()=>{
        if(authData?.istwofa == 1){
         setIsTwoFaon(true)
        }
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
                type:"DEPOSIT"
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
    const handleDepData = (t = 0) =>{
        setEmailOtptime('')
        clearInterval(emailstinterval);
        setEmailstinterval('')
        setMobileOtptime('')
        clearInterval(mobilestinterval)
        setMobilestinterval('')
        setInrDepData({modeOfPayment:'',amount:0,utr_transactionId:'',transactionOn:'',emailOtp:'',mtOtp:''})
        setDepReqLoader(false)
        setTerms(false)
        if(t==1){
            props.getInrdepData()
        }
    }
    const submitDepositReq = async() =>{
        console.log("inrDepData.transactionOn",inrDepData.transactionOn)
        if(depReqLoader){
           return false
        }
        if(!inrDepData.modeOfPayment){
            toast.error("Select Payment Mode")
            return false
         }
        if(!inrDepData.amount){
            toast.error("Enter Deposited Amount")
            return false
        }
        if(parseFloat(inrDepData.amount) < parseFloat(bankData.mindeposit)){
            toast.error("You can deposit Min ₹"+bankData.mindeposit+" per transaction")
            return false
        }
        if(!inrDepData.utr_transactionId){
            toast.error("Enter Transaction Id")
            return false
         }
        
        if(!inrDepData.transactionOn){
           toast.error("Select Transaction Date")
           return false
        }
        if(!inrDepData.emailOtp){
            toast.error("Enter Email OTP")
            return false
        }
        if(inrDepData.emailOtp.length != 6){
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if(!inrDepData.mtOtp){
            toast.error("Enter "+(isTwoFaon ? '2FA Code' : 'Mobile OTP'))
            return false
        }
        if(inrDepData.mtOtp.length != 6){
            toast.error((isTwoFaon ? '2FA Code' : 'Mobile OTP')+" length must be 6 digit")
            return false
        }
        if(!terms){
            toast.error("Please Accept Terms & Condition")
            return false
        }
        setDepReqLoader(true)
        let authTkn = getAuth()
        console.log("authTkn",authTkn)
        let response = await fetch(process.env.API_URL+"send-inr-deposit-request", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                amount:inrDepData.amount,
                utr_transactionId:inrDepData.utr_transactionId,
                modeOfPayment:inrDepData.modeOfPayment,
                transactionOn:inrDepData.transactionOn,
                mtOtp:inrDepData.mtOtp,
                emailOtp:inrDepData.emailOtp,
                isTwofa:isTwoFaon
            })
        });
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
               setDepReqLoader(false)
               toast.error(response.message)
            }
        }else{
            setDepReqLoader(false)
            response = await response.json()
            toast.success(response.message)
            setInrDepMdl(false)
            handleDepData(1)
            
        }
    } 
    return <>
           <button className="btn btn-sm btn-success ml-11" onClick={()=>{handleDepData();setInrDepMdl(true);(!akApp ? setAknDepMdl(true) : '')}}>Deposit INR</button>

        <Modal show={inrDepMdl} size="xl" backdrop="static" centered onHide={()=>{handleDepData();setInrDepMdl(false)}}>
			<Modal.Header closeButton>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50 text-primary">Standard Deposits</h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
				<div className={"row "+(aknDepMdl ? 'op2' : '')}>
					<div className="col-md-6">
                        <p class="mb-1 deposit-warning"><span class="text-warning font-12"><i class="fa fa-bullhorn"></i> Please deposit funds only from your own account. Third party deposits will be rejected and refunded back after 15 days.</span></p>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">MODE OF PAYMENT</label>
                            <select className="form-control" value={inrDepData.modeOfPayment} onChange={(e)=>setInrDepData({...inrDepData,modeOfPayment:e.target.value})}>
                                <option value="">Select</option>
                                <option value="IMPS">IMPS</option>
                                <option value="NEFT">NEFT</option>
                                <option value="RTGS">RTGS</option>
                            </select>
                        </div>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">TRANSFERRED FROM BANK ACCOUNT</label>
                            <input type="text" readOnly className="form-control" value={bankData.account+(bankData.accountName ? ' ('+bankData.accountName+')' : '')}/>
                        </div>
                        <p>Once you make the payment to the payee details mentioned above, fill the below form with the correct details to complete the deposit process.</p>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black w-100">AMOUNT DEPOSITED <span className="float-end text-success"><b>Min ₹{bankData?.mindeposit}</b></span></label>
                            <input type="text" className="form-control" placeholder="Enter Deposited Amount" onKeyDown={e => e.key === 'Enter' &&  submitDepositReq()} value={inrDepData.amount} onChange={(e)=>setInrDepData({...inrDepData,amount:e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')})}/>
                        </div>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">UTR / TRANSACTION ID</label>
                            <input type="text"  className="form-control" placeholder="Enter Utr / Transaction Id" onKeyDown={e => e.key === 'Enter' &&  submitDepositReq()} value={inrDepData.utr_transactionId} onChange={(e)=>setInrDepData({...inrDepData,utr_transactionId:e.target.value})}/>
                        </div>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">TRANSACTION DATE</label>
                            <Flatpickr className="form-control" data-enable-time placeholder="Y-m-d" dateFormat="Y-m-d" onChange={(e)=>setInrDepData({...inrDepData,transactionOn:Math.floor(new Date(e[0]).getTime() / 1000)})}/>
                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="form-group mb-0">
                                    <label className="mb-1 text-black">Email OTP</label>
                                    <input type="text" onKeyDown={e => e.key === 'Enter' &&  submitDepositReq()} maxLength={6} className="form-control" placeholder="Email OTP" value={inrDepData.emailOtp} onChange={(e)=>setInrDepData({...inrDepData,emailOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                    <div className={"mt-1 text-end text-custom "+(!emailOtptime ? 'cursor-pointer' : '')} onClick={()=>{!emailOtptime ? sendEmailOtp() : ''}}><span>{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime  ? 'Resend after ' : 'Send OTP'} {emailOtptime}</span></div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-group">
                                    <label className="mb-1 text-black">{isTwoFaon ? '2FA Code' : 'Mobile OTP'}</label>
                                    <input type="text" onKeyDown={e => e.key === 'Enter' &&  submitDepositReq()} maxLength={6} className="form-control" placeholder={isTwoFaon ? '2FA Code' : 'Mobile OTP'} value={inrDepData.mtOtp} onChange={(e)=>setInrDepData({...inrDepData,mtOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                    {!isTwoFaon ?
                                    <div className={"mt-1 text-end text-custom "+(!mobileOtptime ? 'cursor-pointer' : '')} onClick={()=>{!mobileOtptime ? sendMobileOtp() : ''}}><span>{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime  ? 'Resend after ' : 'Send OTP'} {mobileOtptime}</span></div>
                                    :''}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <p className="mb-2 text-info">PAY TO</p>
                        <div className="paybox">
                            <div>
                                <label>Beneficiary Name</label>
                                <p className="text-black font-w600 mb-2">{bankData?.payAccountData?.beneficiaryName}</p>
                            </div>
                            <div>
                                <label>Bank Name</label>
                                <p className="text-black font-w600 mb-2">{bankData?.payAccountData?.bankName}</p>
                            </div>
                            <div>
                                <label>Account Number</label>
                                <p className="text-black font-w600 mb-2">{bankData?.payAccountData?.accountNumber}</p>
                            </div>
                            <div>
                                <label>IFSC Code</label>
                                <p className="text-black font-w600 mb-2">{bankData?.payAccountData?.IfscCode}</p>
                            </div>
                            <div>
                                <label>Account Type</label>
                                <p className="text-black font-w600 mb-2">{bankData?.payAccountData?.accountType}</p>
                            </div>
                        </div>
                        <div className="form-group mb-2">
							<div className="form-check custom-checkbox mt-3 checkbox-info">
								<input type="checkbox" checked={terms}  class="form-check-input" onChange={(e)=>setTerms(e.target.checked)}  id="customCheckBox3" required/>
								<label className="form-check-label cursor-pointer" for="customCheckBox3">I have transferred funds from my own account held in my name and verified on Infliv. These funds have been acquired by me through legitimate sources.</label>
							</div>
						</div>
                        
                        <div className="col-md-8 m-auto">
                            <button className="btn btn-success btn-sm btn-block" onClick={()=>submitDepositReq()} disabled={depReqLoader}><i className={(depReqLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit</button>
                        </div>
                        <p className="mt-2">Please submit the exact amount, and the Transaction ID from the bank statement to complete the deposit process.</p>
                        <p className="alert alert-info pt-2 pb-2">Add your Infliv registered phone no in transaction remarks for faster verification.</p>
                    </div>
				</div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
			</Modal.Footer>
        </Modal>
        <Modal show={aknDepMdl} centered>
			<Modal.Body className="pb-1 pt-3">
				<div className="row">
					<div className="col-md-12 text-center">
                        <div class="mb-5 mt-5">
                            <span className="wardi"><i class="fa-exclamation-triangle fas text-black font-23"></i></span>
                        </div>
                        <h3>Do not pay via UPI for this deposit</h3>
                        <p className="font-17 mt-3">Please deposit funds only via NEFT, RTGS or IMPS. DO NOT use UPI apps such as GooglePay, PhonePe, Paytm, BHIM, etc.</p>
                        <p className="font-17 mt-3">Note: UPI deposits will be rejected and refunded within 15 days.  Infliv will not be responsible for any loss of funds sent via UPI.</p>
                    </div>
                    <div className="col-md-8 m-auto mb-3">
                        <button className="btn btn-success btn-sm btn-block" onClick={()=>{setAknDepMdl(false);setAkApp(true)}}>I ACKNOWLEDGE THIS</button>
                    </div>
				</div>
			</Modal.Body>
        </Modal>
    </>
 }
 export default InrDepositRequest