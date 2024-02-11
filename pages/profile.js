import { getAuth, setAuth } from "@/utils/comman";
import { useRouter } from "next/router";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
export default function Profile() {
    const {setPageLoader} = useContext(ContextData)
    useEffect(()=>{
		setPageLoader(false)
	},[])
	const router = useRouter()
	const [passTlg,setPassTlg] = useState(true)
	const [newPassTlg,setNewPassTlg] = useState(true)
	const [cfmPassTlg,setCfmPassTlg] = useState(true)
	const [passData,setPassData] =useState({oldPass:'',newPass:'',cfmPass:''})
	const [changeLoader,setChangeLoader] =useState(false)
	let passerror = '';
    const chk_psw = () =>{
        let v = passData.newPass,
            cap = /[A-Z]/,
            lower = /[a-z]/,
            digit = /[0-9]/,
            spchar = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
            console.log('v',v)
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
            setChangeLoader(false)
            toast.error(response.message)
        }else{
            response = await response.json()
            setAuth('')
            toast.success("Password has been reset successfully")
            setTimeout(()=>{
                router.push('/auth/signin')
            },3000)
        }
     
	}
	
    return (
		<>
		  <Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid pt-0">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">Profile</h3>
				</div>
				<div className="row">
					<div className="col-xl-6">
						<div className="card">
							<div className="card-header pb-2 d-block d-sm-flex flex-wrap border-0">
								<div>
									<h4 className="fs-20 text-black">Change Password</h4>
								</div>
							</div>
							<div className="card-body pt-2">
							    <div className="basic-form">
								    <div className="form-group">
										<label className="mb-1"><strong>Current Password</strong></label>
										<div className="input-group">
											<input type={passTlg ? "password" : "text"} className="form-control" value={passData.oldPass} onKeyDown={e => e.key === 'Enter' &&  changePass()} onChange={(e) => setPassData({...passData,oldPass:e.target.value})} placeholder="Enter Current Password"/>
											<div className="input-group-text" onClick={()=>setPassTlg(!passTlg)}><i className={"fa fa-"+(passTlg ? 'eye': 'eye-slash')+""}></i></div>
										</div>
									</div>
									<div className="form-group">
										<label className="mb-1"><strong>New Password</strong></label>
										<div className="input-group">
											<input type={newPassTlg ? "password" : "text"} onKeyUp={chk_psw} className="form-control" value={passData.newPass} onKeyDown={e => e.key === 'Enter' &&  changePass()} onChange={(e) => setPassData({...passData,newPass:e.target.value})} placeholder="Enter New Password"/>
											<div className="input-group-text" onClick={()=>setNewPassTlg(!newPassTlg)}><i className={"fa fa-"+(newPassTlg ? 'eye': 'eye-slash')+""}></i></div>
										</div>
										<div className="mt-2">
											<p>
											At least <span id="er4">8 to 32 characters </span> long with <span id="er5">one uppercase letter</span>, <span id="er2">one lowercase letter</span>, <span id="er3">one special character</span>, and <span id="er1">one number</span>.
											</p>
										</div>
									</div>
									<div className="form-group">
										<label className="mb-1"><strong>Confirm Password</strong></label>
										<div className="input-group">
											<input type={cfmPassTlg ? "password" : "text"} className="form-control" value={passData.cfmPass} onKeyDown={e => e.key === 'Enter' &&  changePass()} onChange={(e) => setPassData({...passData,cfmPass:e.target.value})} placeholder="Enter Confirm Password"/>
											<div className="input-group-text" onClick={()=>setCfmPassTlg(!cfmPassTlg)}><i className={"fa fa-"+(cfmPassTlg ? 'eye': 'eye-slash')+""}></i></div>
										</div>
									</div>
									<div className="form-group mb-0 text-center m-auto">
									     <button className="btn  btn-common" onClick={()=>changePass()} disabled={changeLoader}>{changeLoader ? <i className={"fa fa-circle-notch fa-spin"}></i> : ""} Change</button>
									</div>
                                </div>
							</div>
							
						</div>
					</div>
				</div>
			</div>
		</div></>	 
    )
}