import {checkIfscCode, getAuth } from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
const BankDetails = (props) =>{
    const {authData,setIsLogout} = useContext(ContextData)
    const [isTwoFaon,setIsTwoFaon] = useState(false)
    const [addBankLoader,setAddBankLoader] = useState(false)
    const [showBankSubBtn,setShowBankSubBtn] =useState()
    const [bankData,setBankData] = useState({bankname:'',account:'', accountType:'',ifsc:'',emailOtp:'',mtOtp:''})
    const [mobileOtptime,setMobileOtptime] = useState('')
    const [emailOtptime,setEmailOtptime] = useState('')
    const [mobileLoader,setMobileLoader] = useState(false)
    const [emailLoader,setEmailLoader] = useState(false)
   
    useEffect(()=>{
        setShowBankSubBtn(props?.bankData?.isEdit ? false : true)
        setPreBankData()
    },[props?.bankData])
    const setPreBankData = ()=>{
        setBankData({bankname:props?.bankData?.bankname,
            account:props?.bankData?.account, 
            accountType:props?.bankData?.type,
            ifsc:props?.bankData?.ifsc,
            emailOtp:'',
            mtOtp:''})
    }
    useEffect(()=>{
        if(authData?.istwofa == 1){
         setIsTwoFaon(true)
        }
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
        setEmailLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"send-useremail-otp", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:"BANK_DETAILS"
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
    const handlebankData = () =>{
        setEmailOtptime('')
        clearInterval(emailstinterval);
        setEmailstinterval('')
        setMobileOtptime('')
        clearInterval(mobilestinterval)
        setMobilestinterval('')
        setBankData({bankname:'',account:'', accountType:'',ifsc:'',emailOtp:'',mtOtp:''})
        setAddBankLoader(false)
        props.getProfileData()
    }
    const submitBankDetails = async() =>{
        if(addBankLoader || authData?.kycStatus!=1){
           return false
        }
        if(!bankData.bankname){
            toast.error("Enter bank name")
            return false
        }
        if(!bankData.account){
            toast.error("Enter account number")
            return false
        }
        if(!bankData.accountType){
            toast.error("Select account type")
            return false
         }
        if(!bankData.ifsc){
           toast.error("Enter IFSC code")
           return false
        }
        if(!checkIfscCode(bankData.ifsc)){
            toast.error("Invalid IFSC Code")
            return false
        }
        if(!bankData.emailOtp){
            toast.error("Enter Email OTP")
            return false
        }
        if(bankData.emailOtp.length != 6){
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if(!bankData.mtOtp){
            toast.error("Enter "+(isTwoFaon ? '2FA Code' : 'Mobile OTP'))
            return false
        }
        if(bankData.mtOtp.length != 6){
            toast.error((isTwoFaon ? '2FA Code' : 'Mobile OTP')+" length must be 6 digit")
            return false
        }
        setAddBankLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"add-bank-details", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({bankname:bankData.bankname,
                account:bankData.account,
                ifsc:bankData.ifsc,
                type:bankData.accountType,
                mtOtp:bankData.mtOtp,
                emailOtp:bankData.emailOtp,
                isTwofa:isTwoFaon
            })
        });
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
               setAddBankLoader(false)
               toast.error(response.message)
            }
        }else{
            setAddBankLoader(false)
            response = await response.json()
            toast.success(response.message)
            handlebankData()
            
        }
    } 
    return <>
        <div className="card h-auto">
            <div className="card-header pb-2 d-block  flex-wrap border-0">
           
                <div className="row">
                    
                    <div className="col-md-6 col-6">
                        <h4 className="fs-20 text-black banktitsm">Bank Account</h4>
                    </div>
                    {props.bankData?.isEdit && !showBankSubBtn && props.bankData?.isShowBtn && authData?.kycStatus==1 ?
                        <div className="col-md-6 col-6 text-right">
                            <button className="btn btn-success btn-snbank btn-sm" onClick={()=>setShowBankSubBtn(true)}>Edit Bank Account</button>
                        </div>
                    :''}
                </div>
                {authData?.kycStatus!=1 ?
                    <div className="col-md-12">
                        <h4 className="mb-0 text-black-50"><span className="text-warning"><i className="fa fa-info-circle"></i> Complete Your KYC first <a href="/kyc"><b className="text-warning">Click Here</b></a></span></h4>
                    </div>
                :''}
            </div>
           
            <div className={"card-body pt-2 "+(authData?.kycStatus!=1 ? "position-relative" : "")}>
                
                {authData?.kycStatus!=1 ? 
                    <div className="withoverlay"></div>
                : ''}
                {props.bankData?.status ?
                <div className="col-md-12 mb-2">
                    <div className="alert alert-success pt-3 pb-3">
                        <h5 className="text-success">Bank account verified</h5>
                        <p className="text-dark mb-1">You can now make deposits & withdrawals</p>
                    </div>
                </div>
                :''}
                <div className="row mt-3">
                
                    <div className="col-md-6">
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>Bank Name</strong></label>
                            <input type="text" className="form-control" readOnly={!showBankSubBtn ? true : false} placeholder="Bank Name" onChange={(e)=>setBankData({...bankData,bankname:e.target.value})} value={bankData.bankname} onKeyDown={e => (showBankSubBtn ? e.key === 'Enter' &&  submitBankDetails() : '')}/>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>Account Number</strong></label>
                            <input type="text" className="form-control" readOnly={!showBankSubBtn ? true : false} placeholder="Account Number" onChange={(e)=>setBankData({...bankData,account:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})} value={bankData.account} onKeyDown={e => (showBankSubBtn ? e.key === 'Enter' &&  submitBankDetails() : '')}/>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>Account Type</strong></label>
                            {showBankSubBtn ? 
                            <select className="form-control"  onChange={(e)=>setBankData({...bankData,accountType:e.target.value})} value={bankData.accountType}>
                                <option value="">Select Account Type</option>
                                <option value="Savings">Savings</option>
                                <option value="Salary">Salary</option>
                                <option value="Current">Current</option>
                            </select>
                            : <input type="text" className="form-control" readOnly value={bankData.accountType} />
                            }
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>IFSC Code</strong></label>
                            <input type="text" className="form-control" readOnly={!showBankSubBtn ? true : false} placeholder="IFSC Code" onChange={(e)=>setBankData({...bankData,ifsc:e.target.value})} value={bankData.ifsc} maxLength={11} onKeyDown={e => (showBankSubBtn ? e.key === 'Enter' &&  submitBankDetails() : '')}/>
                        </div>
                    </div>
                    {showBankSubBtn ? <>
                    <div className="col-md-6">
                        <div className="form-group mb-0">
                            <label className="mb-1"><strong>Email OTP</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  submitBankDetails()} maxLength={6} className="form-control" placeholder="Email OTP" value={bankData.emailOtp} onChange={(e)=>setBankData({...bankData,emailOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                            <div className={"mt-1 text-end text-custom "+(!emailOtptime ? 'cursor-pointer' : '')} onClick={()=>{!emailOtptime ? sendEmailOtp() : ''}}><span>{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime  ? 'Resend after ' : 'Send OTP'} {emailOtptime}</span></div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-group">
                            <label className="mb-1"><strong>{isTwoFaon ? '2FA Code' : 'Mobile OTP'}</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  submitBankDetails()} maxLength={6} className="form-control" placeholder={isTwoFaon ? '2FA Code' : 'Mobile OTP'} value={bankData.mtOtp} onChange={(e)=>setBankData({...bankData,mtOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                            {!isTwoFaon ?
                            <div className={"mt-1 text-end text-custom "+(!mobileOtptime ? 'cursor-pointer' : '')} onClick={()=>{!mobileOtptime ? sendMobileOtp() : ''}}><span>{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime  ? 'Resend after ' : 'Send OTP'} {mobileOtptime}</span></div>
                            :''}
                        </div>
                    </div>
                    <div className="col-md-12 text-center">
                        {!props.bankData?.isShowBtn || showBankSubBtn  && <button className="btn btn-common-cancel mr-2" onClick={()=>{setPreBankData(), setShowBankSubBtn(false)}}>Cancel</button>}
                        <button className="btn btn-common" onClick={()=>submitBankDetails()} disabled={addBankLoader}><i className={(addBankLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit</button>
                    </div></>
                    :''}
                </div>
            </div>
        </div>
    </>
 }
 export default BankDetails