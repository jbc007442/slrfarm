import {getAuth, isValidWalletAddress } from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import {CopyToClipboard} from 'react-copy-to-clipboard';
import Modal from 'react-bootstrap/Modal';
const WhitelistAddress = () =>{
    const {setPageLoader,setIsLogout} = useContext(ContextData)
    const [whiteAddress,setWhiteAddress] = useState([])
    const [showMdl,setShowMdl] = useState(false)
    const [isTwoFaon,setIsTwoFaon] = useState(false)
    const [addWAddLoader,setAddWAddLoader] = useState(false)
    const [whitelistData,setWhitelistData] = useState({name:'', source:'',address:'',emailOtp:'',mtOtp:''})
    const [mobileOtptime,setMobileOtptime] = useState('')
    const [emailOtptime,setEmailOtptime] = useState('')
    const [mobileLoader,setMobileLoader] = useState(false)
    const [emailLoader,setEmailLoader] = useState(false)
    const getWhiteListAddress = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-whitelist-address", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			a:1
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setWhiteAddress(response.data)
		  setIsTwoFaon(response.istwofa ? true : false)
          setPageLoader(false)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	}
    useEffect(()=>{
        getWhiteListAddress()
    },[])
   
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
    const handleWhiteListMdl = (t) =>{
        setShowMdl(t ? true : false)
        setEmailOtptime('')
        clearInterval(emailstinterval);
        setEmailstinterval('')
        setMobileOtptime('')
        clearInterval(mobilestinterval)
        setMobilestinterval('')
        setWhitelistData({name:'', source:'',address:'',emailOtp:'',mtOtp:''})
        setAddWAddLoader(false)
    }
    useEffect(()=>{
        console.log("emailOtptime ",emailOtptime)
    },[emailOtptime])
    const SubmitAddress = async() =>{
        if(addWAddLoader){
           return false
        }
        if(!whitelistData.name){
           toast.error("Enter Name Of Owner")
           return false
        }
        if(!whitelistData.source){
           toast.error("Enter Source Name")
           return false
        }
        if(!whitelistData.address){
           toast.error("Enter Wallet Address")
           return false
        }
        if(!isValidWalletAddress(whitelistData.address)){
           toast.error("Invalid Wallet Address")
           return false
        }
        if(!whitelistData.emailOtp){
            toast.error("Enter Email OTP")
            return false
        }
        if(whitelistData.emailOtp.length != 6){
            toast.error("Email OTP length must be 6 digit")
            return false
        }
        if(!whitelistData.mtOtp){
            toast.error("Enter "+(isTwoFaon ? '2FA Code' : 'Mobile OTP'))
            return false
        }
        if(whitelistData.mtOtp.length != 6){
            toast.error((isTwoFaon ? '2FA Code' : 'Mobile OTP')+" length must be 6 digit")
            return false
        }
        setAddWAddLoader(true)
        let authTkn = getAuth()
        console.log("authTkn",authTkn)
        let response = await fetch(process.env.API_URL+"add-whitelist-address", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                name:whitelistData.name,
                source:whitelistData.source,
                address:whitelistData.address,
                emailOtp:whitelistData.emailOtp,
                mtOtp:whitelistData.mtOtp,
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
            toast.success(response.message)
            getWhiteListAddress()
            handleWhiteListMdl(false)
            
        }
    }
    return <>
        <div className="card">
            <div className="card-header pb-2 d-block  flex-wrap border-0">
                <div className="row ">
                    <div className="col-md-7">
                        <h4 className="fs-20 text-black">Whitelist Addresses</h4>
                    </div>
                    {whiteAddress.length < 5 ?
                    <div className="col-md-5 text-right">
                        <button className="btn btn-common p-2" onClick={()=>handleWhiteListMdl(true)}>Add Address</button>
                    </div>
                    :''}
                </div>
            </div>
            <div className="card-body pt-2 mt-3">
                <div className="row">
                    {whiteAddress.map((a,k)=>{
                        return <div className="col-md-12  mb-3" key={k}>
                            <span className="whitelistbox d-flex">
                                <span className="whitelistadd">{a.address + " - " + a.name}</span>
                                <CopyToClipboard text={a.address} onCopy={() => toast.success("Address Copied")}><span className="whitelistcpy"><i className="fa fa-copy pl-3 cursor-pointer"></i></span></CopyToClipboard></span>
                        </div>
                    })}
                    {whiteAddress.length <= 0 ?
                        <div className="col-md-12 text-center">
                            <img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
                            <p><b className="text-black">Whitelist Addresses Not Found</b></p>
                        </div>
                    :''}
                </div>
            </div>
        </div>
        <Modal show={showMdl} centered>
			<Modal.Header>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50">Add Whitelist Address</h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
				<div className="row text-start">
					<div className="col-md-12">
                        <p class="mb-1 deposit-warning"><span class="text-warning font-12"><i class="fa fa-info-circle"></i> You can add personal web3 wallet addresses only, Exchange wallet addresses are not allowed.</span></p>
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>Name Of Owner</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  SubmitAddress()} className="form-control" placeholder="Enter Name Of Owner" value={whitelistData.name} onChange={(e)=>setWhitelistData({...whitelistData,name:e.target.value})}/>
                        </div>
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>Source <small>(Ex. Metamask, Trust wallet, OKX, etc...)</small></strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  SubmitAddress()} className="form-control" placeholder="Enter Source Name" value={whitelistData.source} onChange={(e)=>setWhitelistData({...whitelistData,source:e.target.value})}/>
                        </div>
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>Address</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  SubmitAddress()} className="form-control" placeholder="Enter Wallet Address" value={whitelistData.address} onChange={(e)=>setWhitelistData({...whitelistData,address:e.target.value})}/>
                        </div>
                        
                        <div className="form-group mb-0">
                            <label className="mb-1"><strong>Email OTP</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  SubmitAddress()} maxLength={6} className="form-control" placeholder="Email OTP" value={whitelistData.emailOtp} onChange={(e)=>setWhitelistData({...whitelistData,emailOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                            <div className={"mt-1 text-end text-custom "+(!emailOtptime ? 'cursor-pointer' : '')} onClick={()=>{!emailOtptime ? sendEmailOtp() : ''}}><span>{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime  ? 'Resend after ' : 'Send OTP'} {emailOtptime}</span></div>
                        </div>
                        <div className="form-group">
                            <label className="mb-1"><strong>{isTwoFaon ? '2FA Code' : 'Mobile OTP'}</strong></label>
                            <input type="text" onKeyDown={e => e.key === 'Enter' &&  SubmitAddress()} maxLength={6} className="form-control" placeholder={isTwoFaon ? '2FA Code' : 'Mobile OTP'} value={whitelistData.mtOtp} onChange={(e)=>setWhitelistData({...whitelistData,mtOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                            {!isTwoFaon ?
                            <div className={"mt-1 text-end text-custom "+(!mobileOtptime ? 'cursor-pointer' : '')} onClick={()=>{!mobileOtptime ? sendMobileOtp() : ''}}><span>{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime  ? 'Resend after ' : 'Send OTP'} {mobileOtptime}</span></div>
                            :''}
                        </div>
					</div>
				</div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
				<button className="btn btn-dark light btn-sm" onClick={()=>!addWAddLoader ? handleWhiteListMdl(0) : ''}>
					Cancel
				</button>
				<button className="btn btn-success btn-sm" onClick={()=>SubmitAddress()} disabled={addWAddLoader}>
				<i className={(addWAddLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit
				</button>
			</Modal.Footer>
        </Modal>
    </>
 }
 export default WhitelistAddress