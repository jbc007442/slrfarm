import {getAuth, isValidWalletAddress } from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import {CopyToClipboard} from 'react-copy-to-clipboard';
import Modal from 'react-bootstrap/Modal';
const WhitelistAddress = (props) =>{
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
    const [withPrimaryAdd,setWithPrimaryAdd] = useState('')
    const [depositPrimaryAdd,setDepositPrimaryAdd] = useState('')
    const [primaryAddresses,setPrimaryAddresses] = useState({deposit:'',withdraw:''})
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
          let depAdd = response.data?.filter((a)=>a.isDepositPrimary == 1)
          let withAdd = response.data?.filter((a)=>a.isWithdrawPrimary == 1)
          setPrimaryAddresses({deposit:(depAdd.length > 0 ? depAdd[0]['address'] : ''),withdraw:(withAdd.length > 0 ? withAdd[0]['address'] : '')})
          setDepositPrimaryAdd((depAdd.length > 0 ? depAdd[0]['address'] : ''))
          setWithPrimaryAdd((withAdd.length > 0 ? withAdd[0]['address'] : ''))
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
        if(!whitelistData.address){
            toast.error("Enter web3 or Hardware wallet address ONLY")
            return false
        }
        if(!isValidWalletAddress(whitelistData.address)){
            toast.error("Invalid Wallet Address")
            return false
         }
        setEmailLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"send-useremail-otp", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:"WHITELIST",
                otherData:{address:whitelistData.address}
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
    },[emailOtptime])
    const SubmitAddress = async() =>{
        if(addWAddLoader){
           return false
        }
        if(!whitelistData.address){
            toast.error("Enter web3 or Hardware wallet address ONLY")
            return false
        }
        if(!isValidWalletAddress(whitelistData.address)){
            toast.error("Invalid Wallet Address")
            return false
         }
        if(!whitelistData.source){
           toast.error("Select Wallet Type")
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
    const [depPriLoader,setDepPriLoader] = useState(false)
    const setDepositPrimary = async() =>{
        if(depPriLoader) return false
        if(!depositPrimaryAdd){
            toast.error("Select Address")
            return false
        }
        setDepPriLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"set-primary-address", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:1,
                address:depositPrimaryAdd
            })
        });
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                setDepPriLoader(false)
               toast.error(response.message)
            }
        }else{
            getWhiteListAddress()
            setDepositPrimaryAdd('')
            response = await response.json()
            toast.success(response.message)
            setDepPriLoader(false)
            
        }
    }
    const [withPriLoader,setWithPriLoader] = useState(false)
    const setWithdPrimary = async() =>{
        if(depPriLoader) return false
        if(!withPrimaryAdd){
            toast.error("Select Address")
            return false
        }
        setWithPriLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"set-primary-address", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:2,
                address:withPrimaryAdd
            })
        });
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                setWithPriLoader(false)
               toast.error(response.message)
            }
        }else{
            getWhiteListAddress()
            setWithPrimaryAdd('')
            response = await response.json()
            toast.success(response.message)
            setWithPriLoader(false)
            
        }
    }
    return <>
        <div className="col-xl-6">
            <div className="card">
                <div className="card-header pb-2 d-block  flex-wrap border-0">
                    <div className="row ">
                        <div className="col-md-7">
                            <h4 className="fs-20 text-black">Whitelist Addresses</h4>
                        </div>
                        {whiteAddress.length < 10 ?
                        <div className="col-md-5 text-right">
                            <button className="btn btn-common p-2" onClick={()=>handleWhiteListMdl(true)}>Add Address</button>
                        </div>
                        :''}
                        {whiteAddress.length <= 0 ?
                        <div className="col-md-12">
                            <p className="text-danger"><i className="fa fa-info-circle mb-0"></i> You need to whitelist your crypto wallet address to deposit.</p>
                        </div>: ''}
                    </div>
                </div>
                <div className="card-body pt-2 mt-3">
                    <div className="row">
                       
                        {whiteAddress.map((a,k)=>{
                            return <div className="col-md-12  mb-3" key={k}>
                                <span className="whitelistbox d-flex">
                                    <span className="whitelistadd">{a.address}</span>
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
        </div>
        <div className="col-xl-6">
            <div className="card">
                <div className="card-header pb-2 d-block  flex-wrap border-0">
                    <div className="row ">
                        <div className="col-md-12">
                            <h4 className="fs-20 text-black">Set Primary Wallet  Address</h4>
                            {!primaryAddresses?.deposit || !primaryAddresses?.withdraw ?
                               <p className="text-danger"><i className="fa fa-info-circle mb-0"></i> You need to set a primary wallet address before {!primaryAddresses?.deposit && !primaryAddresses?.withdraw ? 'deposit & withdrawal' : (!primaryAddresses?.deposit ? 'deposit' : 'withdrawal')}.</p>
                            : ''}
                        </div>
                    </div>
                </div>
                <div className="card-body pt-2 mt-3">
                    <div className="row">
                        <div className="form-group mb-3">
                            <label className="mb-1"><strong>Deposit Primary {primaryAddresses?.deposit ? '('+primaryAddresses?.deposit.substr(0,5)+'.....'+primaryAddresses?.deposit.substr(-5)+')' : ''}</strong></label>
                            
                            <select className="form-control" value={depositPrimaryAdd} onChange={(e)=>setDepositPrimaryAdd(e.target.value)}>
                                <option value="">Select Address</option>
                                {whiteAddress.map((a)=>{
                                return <option value={a.address}>{a.address}</option>
                                })}
                            </select>
                        </div>
                        <div className="text-right">
                            <button className=" btn  btn-common" onClick={()=>setDepositPrimary()} disabled={depPriLoader || primaryAddresses?.deposit == depositPrimaryAdd}><i className={(depPriLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Set</button>
                        </div>
                    </div>
                    <div className="row mt-2">
                           <div className="form-group mb-3">
                                <label className="mb-1"><strong>Withdraw Primary {primaryAddresses?.withdraw ? '('+primaryAddresses?.withdraw.substr(0,5)+'.....'+primaryAddresses?.withdraw.substr(-5)+')' : ''}</strong></label>
                                <select className="form-control" value={withPrimaryAdd} onChange={(e)=>setWithPrimaryAdd(e.target.value)}>
                                    <option value="">Select Address</option>
                                    {whiteAddress.map((a)=>{
                                    return <option value={a.address}>{a.address}</option>
                                    })}
                                </select>
                            </div>
                            <div className="text-right">
                            <button className=" btn  btn-common" onClick={()=>setWithdPrimary()} disabled={withPriLoader ||  primaryAddresses?.withdraw == withPrimaryAdd}><i className={(withPriLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Set</button>
                            </div>
                    </div>
                </div>     
            </div>
        </div>
        <Modal show={showMdl} size="" centered>
			<Modal.Header>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50">Add Whitelist Address</h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
				<div className="row text-start">
					<div className="col-md-12">
                        <p className="mb-1 deposit-warning"><span className="text-warning font-12"><i className="fa fa-info-circle"></i> You can add personal web3 wallet addresses only, Exchange wallet addresses are not allowed.</span></p>
                        <div className="row mt-3">
                            <div className="col-md-12">
                                <div className="form-group mb-3">
                                    <label className="mb-1"><strong>Enter Your WEB3 Wallet Address</strong></label>
                                    <input type="text" onKeyDown={e => e.key === 'Enter' &&  SubmitAddress()} className="form-control" placeholder="Enter web3 or Hardware wallet address ONLY" value={whitelistData.address} onChange={(e)=>setWhitelistData({...whitelistData,address:e.target.value})}/>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-group mb-3">
                                    <label className="mb-1"><strong>Full Name</strong></label>
                                    <input type="text" readOnly className="form-control"  value={props?.userData?.username}/>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-group mb-3">
                                    <label className="mb-1"><strong>Mobile Number</strong></label>
                                    <input type="text" readOnly className="form-control"  value={props?.userData?.mobile}/>
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-group mb-3">
                                    <label className="mb-1"><strong>Select Wallet Type</strong></label>
                                    <select  className="form-control"  value={whitelistData.source} onChange={(e)=>setWhitelistData({...whitelistData,source:e.target.value})}>
                                    <option value="">Select Wallet</option>
                                    <option value="TrustWallet">TrustWallet</option>
                                    <option value="MetaMask">MetaMask</option>
                                    <option value="Hardware Wallet">Hardware Wallet</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-group mb-0">
                                    <label className="mb-1"><strong>Email OTP</strong></label>
                                    <input type="text" onKeyDown={e => e.key === 'Enter' &&  SubmitAddress()} maxLength={6} className="form-control" placeholder="Email OTP" value={whitelistData.emailOtp} onChange={(e)=>setWhitelistData({...whitelistData,emailOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                    <div className={"mt-1 text-end text-custom "+(!emailOtptime ? 'cursor-pointer' : '')} onClick={()=>{!emailOtptime ? sendEmailOtp() : ''}}><span>{emailLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {emailOtptime  ? 'Resend after ' : 'Send OTP'} {emailOtptime}</span></div>
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-group">
                                    <label className="mb-1"><strong>{isTwoFaon ? '2FA Code' : 'Mobile OTP'}</strong></label>
                                    <input type="text" onKeyDown={e => e.key === 'Enter' &&  SubmitAddress()} maxLength={6} className="form-control" placeholder={isTwoFaon ? '2FA Code' : 'Mobile OTP'} value={whitelistData.mtOtp} onChange={(e)=>setWhitelistData({...whitelistData,mtOtp:e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1')})}/>
                                    {!isTwoFaon ?
                                    <div className={"mt-1 text-end text-custom "+(!mobileOtptime ? 'cursor-pointer' : '')} onClick={()=>{!mobileOtptime ? sendMobileOtp() : ''}}><span>{mobileLoader ? <i className="fa fa-spin spinner-border otpSpin"></i> : ''} {mobileOtptime  ? 'Resend after ' : 'Send OTP'} {mobileOtptime}</span></div>
                                    :''}
                                </div>
                            </div>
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