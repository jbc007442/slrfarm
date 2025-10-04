'use client'
import {getAuth, setAuth, setCookieData} from "@/utils/comman";
import { useRouter } from "next/navigation";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import 'react-phone-input-2/lib/style.css'
import WithdrawalPin from "@/components/user/profile/WithdrawalPin";
export default function Security() {
    const {setPageLoader,setIsLogout,authData} = useContext(ContextData)
    useEffect(()=>{
		setPageLoader(false)
	},[])
	const router = useRouter()
	const [passTlg,setPassTlg] = useState(true)
	const [newPassTlg,setNewPassTlg] = useState(true)
	const [cfmPassTlg,setCfmPassTlg] = useState(true)
	const [withPinSt,setWithPinSt] = useState(false)
	const [passData,setPassData] =useState({oldPass:'',newPass:'',cfmPass:''})
	const [changeLoader,setChangeLoader] =useState(false)

    const getProfileData = async() =>{
            let authTkn = getAuth()
            let response = await fetch(`${process.env.API_URL}get-profile-data`,{
                method:"POST",
                headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                body: JSON.stringify({
                    a:1
                })
              })
            if(response.status != 200){
                response = await response.json()
                if(response.message == 'Unauthorized'){
                    setIsLogout(true)
                }else{
                    toast.error(response.message)
                }
            }else{
                response = await response.json()
                setWithPinSt(response?.isWithPinSet || false)
            }
    }
    useEffect(()=>{
       getProfileData()
    },[])
	let passerror = '';
    const chk_psw = () =>{
        let v = passData.newPass,
            cap = /[A-Z]/,
            lower = /[a-z]/,
            digit = /[0-9]/,
            spchar = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
        
            if(v == '' || v == undefined){
                $("#er1").addClass('text-danger').removeClass('text-success');
                $("#er2").addClass('text-danger').removeClass('text-success');
                $("#er3").addClass('text-danger').removeClass('text-success');
                $("#er4").addClass('text-danger').removeClass('text-success');
                $("#er5").addClass('text-danger').removeClass('text-success');
                
            }else {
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
	const changePass = async() =>{
		if(changeLoader){
			return true
		}
		if(passData.oldPass == ''){
            toast.error("Enter current password")
            return false
        }
		if(passData.newPass == ''){
            toast.error("Enter new password")
            return false
        }
        if(passerror != ''){
            toast.error(passerror)
            return false
        }
        if(passData.cfmPass == ''){
            toast.error("Enter confirm password")
            return false
        }
        if(passData.newPass != passData.cfmPass){
            toast.error("New password & Confirm password not match")
            return false
        }
		setChangeLoader(true)
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"change-password", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                currentPass:passData.oldPass,
                newPass:passData.newPass,
            })
        });
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                setChangeLoader(false)
                toast.error(response.message)
            }
        }else{
            response = await response.json()
            setAuth('')
            setCookieData("openAirdropPopup",'false')
            toast.success("Password has been reset successfully")
            setTimeout(()=>{
                router.push('/auth/login')
            },3000)
        }
     
	}
    
    const [isOnOff,setIsonoff] = useState(false)
    const [isUserOnOff,setIsUseronoff] = useState(false)
    const [qrLoader,setQrLoader] = useState(false)
    const [submitLoader,setSubmitLoader] = useState(false)
    const [qrc,setQrc] = useState()
    const [skey,setskey] = useState()
    const [qrcbox,setQrcbox] = useState(false)
    const [otp,setOtp] = useState('')
    useEffect(()=>{
        setIsonoff(authData?.istwofa ? true : false)
        setIsUseronoff(authData?.istwofa ? true : false)
    },[authData])
    const getQrcode = async(e) =>{
        if(!qrLoader){
            setIsonoff(e.target.checked)
            setQrLoader(true)
            if(e.target.checked){
                let authTkn = getAuth()
                let response = await fetch(`${process.env.API_URL}getuser-twofa-code`,{
                    method:"POST",
                    headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                    body: JSON.stringify({
                      a:1
                    })
                  })
                if(response.status != 200){
                    response = await response.json()
                    if(response.message == 'Unauthorized'){
                        setIsLogout(true)
                    }else{
                        setQrLoader(false)
                        toast.error(response.message)
                    }
                }else{
                    response = await response.json()
                    setQrLoader(false)
                    setQrcbox(!qrcbox)
                    setQrc(response.data.qrcode);
                    setskey(response.data.key);
                }
            }else{
                setQrLoader(false)
                setQrcbox(!qrcbox)
            }
            
        }
    }
    const verifyOTP = async() =>{
        if(!submitLoader){
            if(otp == '' || typeof otp === undefined){
                toast.error("Enter OTP")
                return false
            }
            setSubmitLoader(true)
            let authTkn = getAuth()
            let response = await fetch(`${process.env.API_URL}verify-twofa`,{
                method:"POST",
                headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                body: JSON.stringify({
                  otp:otp,
                  status:isOnOff
                })
              })
            if(response.status != 200){
                response = await response.json()
                if(response.message == 'Unauthorized'){
                    setIsLogout(true)
                }else{
                    setSubmitLoader(false)
                    toast.error(response.message)
                }
            }else{
                response = await response.json()
                setSubmitLoader(false)
                setQrc(false);
                setQrcbox(false);
                setOtp('');
                setIsUseronoff(response.data)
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
   
   
    return (
		<>
		 
        <div className='mainPage'>
			<div className="container">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">Security</h3>
				</div>
				<div className="row">
					<div className="col-xl-6">
						<div className="card">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="section-title section-title-center">
                                        <h3 className="wow fadeInUp text-grediant mb-2"  data-wow-delay="0.2s">Change Password</h3>
                                    </div>
                                </div>
                            </div>
							<div className="pt-2">
                                <div className="form-group mb-3">
                                    <label className="mb-1"><strong>Current Password</strong></label>
                                    <div className="input-group">
                                        <input type={passTlg ? "password" : "text"} className="form-control" value={passData.oldPass} onKeyDown={e => e.key === 'Enter' &&  changePass()} onChange={(e) => setPassData({...passData,oldPass:e.target.value})} placeholder="Enter Current Password"/>
                                        <div className="input-group-text" onClick={()=>setPassTlg(!passTlg)}><i className={"fa fa-"+(!passTlg ? 'eye': 'eye-slash')+""}></i></div>
                                    </div>
                                </div>
                                <div className="form-group mb-3">
                                    <label className="mb-1"><strong>New Password</strong></label>
                                    <div className="input-group">
                                        <input type={newPassTlg ? "password" : "text"} onKeyUp={chk_psw} className="form-control" value={passData.newPass} onKeyDown={e => e.key === 'Enter' &&  changePass()} onChange={(e) => setPassData({...passData,newPass:e.target.value})} placeholder="Enter New Password"/>
                                        <div className="input-group-text" onClick={()=>setNewPassTlg(!newPassTlg)}><i className={"fa fa-"+(!newPassTlg ? 'eye': 'eye-slash')+""}></i></div>
                                    </div>
                                    <div className="mt-2">
                                        <p className="text-light-cyan">
                                        At least <span id="er4">8 to 32 characters </span> long with <span id="er5">one uppercase letter</span>, <span id="er2">one lowercase letter</span>, <span id="er3">one special character</span>, and <span id="er1">one number</span>.
                                        </p>
                                    </div>
                                </div>
                                <div className="form-group mb-3">
                                    <label className="mb-1"><strong>Confirm Password</strong></label>
                                    <div className="input-group">
                                        <input type={cfmPassTlg ? "password" : "text"} className="form-control" value={passData.cfmPass} onKeyDown={e => e.key === 'Enter' &&  changePass()} onChange={(e) => setPassData({...passData,cfmPass:e.target.value})} placeholder="Enter Confirm Password"/>
                                        <div className="input-group-text" onClick={()=>setCfmPassTlg(!cfmPassTlg)}><i className={"fa fa-"+(!cfmPassTlg ? 'eye': 'eye-slash')+""}></i></div>
                                    </div>
                                </div>
                                <div className="form-group mb-0 text-center m-auto">
                                        <button className="btn-primary-grediant" onClick={()=>changePass()} disabled={changeLoader}>{changeLoader ? <i className={"fa spinner-border fa-spin"}></i> : ""} Change</button>
                                </div>
							</div>
							
						</div>
					</div>
                    {/* <div className="col-xl-6">
						<div className="card">
                            <div className="card-header pb-2 d-block d-sm-flex flex-wrap border-0">
                                <div className="col-md-12">
                                    <div className="row">
                                        <div className="col-md-10">
                                            <h4 className="fs-20  ">Two Factor Authentication</h4>
                                        </div>
                                        <div className="col-md-2 text-right">
                                            <div className="custom-control custom-switch">
                                                <input type="checkbox" className="custom-control-input" checked={isOnOff} id="customSwitch1" onChange={(e) => getQrcode(e)}/>
                                                <label className="custom-control-label" htmlFor="customSwitch1"></label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
							</div>
                            <div className="card-body">
                                <div className="col-md-12">
                                    
                                    {qrcbox &&
                                    <div className="row">
                                        {qrcbox && !isUserOnOff ? 
                                        <div className="col-md-12 text-center">
                                        <img src={qrc} width="140" alt="" />
                                        </div>
                                        : ''}
                                        <div className="col-md-12">
                                        {skey ? 
                                            <div className="text-center mb-4">
                                                <p className="font-weight-bold mb-3 text-content">
                                                    Save this below key, This will useful in future if you loss 2FA
                                                </p>
                                                <div className="col-md-12 m-auto">
                                                    <span className="g-secret"><span className="twof-eli">{skey}</span> <span className="cursor-pointer" onClick={()=>copyToClipboard(skey)}><i className="fa fa-copy pl-3 font-weight-bold font-15"></i></span></span>
                                                    
                                                </div>
                                            </div>
                                            : ''}
                                            <div className="row form-group">
                                                <div className="col-md-2 col-sm-2"></div>
                                                <div className="col-md-6 col-sm-6 col-8">
                                                    <input type="text" maxLength="6" value={otp} onChange={(e)=>setOtp(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} placeholder="Enter OTP" onKeyDown={e => e.key === 'Enter' &&  verifyOTP()} className="form-control font-weight-bold text-muted"/>
                                                </div>
                                                <div className="col-md-4 col-sm-4  col-4 ">
                                                    <button className="btn  btn-common" disabled={submitLoader} onClick={()=>verifyOTP()}>{submitLoader && (<i className="spinner-border"></i>)} Submit</button>
                                                </div>
                                                <div className="col-md-2 col-sm-2 "></div>
                                            </div>
                                            
                                        </div>
                                    </div>
                                    }
                                    <p className="text-muted mt-3">Download Two-Factor authentication app in your device, this is to help keep your account secure.</p>
                                    <p className="text-muted">Emergency Backup Code Make a note of this code and keep it somewhere safe. If you lose access to your device you will need this code to register a new device.</p>
                                </div>
                            </div>
                        </div>
                    </div> */}
                    <div className="col-xl-6">
                         <WithdrawalPin isWithPinSet={withPinSt}/>
                    </div>
				</div>
			</div>
		</div></>	 
    )
}