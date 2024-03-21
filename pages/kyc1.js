import { getAuth} from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
var _ = require('lodash');

export default function Kyc() {
    /* START OF EXCEL */
    const downloadExcelFile = () => {
        fetch(process.env.API_URL+'/download')
          .then(response => {
            const filename = response.headers.get('Content-Disposition').split('filename=')[1];
            response.blob().then(blob => {
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = filename;
              document.body.appendChild(a);
              a.click();
              window.URL.revokeObjectURL(url);
            });
          })
          .catch(error => console.error('Error downloading Excel file:', error));
      };

/* END OF EXCEL */

    const {setPageLoader,authData} = useContext(ContextData)
    const [userInfo, setUserInfo] = useState({
        "name":authData?.username ? authData?.username : "",
        "email":authData?.email ? authData?.email : "",
        "kycStatus":-1,
        "banknumber":'',
        "bankaddress":'',
        "city":'',
        "ifsccode":'',
        "state":'',
        "country":"India",
        "pan_number":'',
        "adhar_number":'',
        "kycRejectReason":'',
     });
    
     const [upload_pan_pic, setUpload_pan_pic] = useState('');
     const [upload_adhar_pic, setUpload_adhar_pic] = useState('');
     const [upload_adhar_back_pic, setUpload_adhar_back_pic] = useState('');
     const [upload_selfie_pic, setUpload_selfie_pic] = useState('');
     const [submitLoader, setSubmitLoader] = useState(false);
     const getKycData = async() =>{
		let authTkn = getAuth()
       let response = await fetch(process.env.API_URL+"get-kycdata", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			a:1
		})
		});
		if(response.status == 200){
		    response = await response.json()
            console.log("authData",authData)
            setPageLoader(false)
            setUserInfo({
                "name":authData?.username ? authData?.username : "",
                "email":authData?.email ? authData?.email : "",
                "kycStatus":response?.data ? response?.data?.kycStatus : -1,
                "banknumber":response?.data?.banknumber ?response?.data?.banknumber : '',
                "bankaddress":response?.data?.bankaddress ? response?.data?.bankaddress : '',
                "city":response?.data?.city ? response?.data?.city : '',
                "ifsccode":response?.data?.ifsccode ? response?.data?.ifsccode : '',
                "state":response?.data?.state ? response?.data?.state : '',
                "country":response?.data?.country ? response?.data?.country :"India",
                "pan_number":response?.data?.pan_number ? response?.data?.pan_number :'',
                "adhar_number":response?.data?.adhar_number ? response?.data?.adhar_number :'',
                "kycRejectReason":response?.data?.kycRejectReason ? response?.data?.kycRejectReason :'',
            })
            setUpload_pan_pic(response?.data?.panCardImg ? "/kyc/pancard/"+response?.data?.panCardImg : '')
            setUpload_adhar_back_pic(response?.data?.adharCardBackImg ? "/kyc/adharcardback/"+response?.data?.adharCardBackImg : '')
            setUpload_adhar_pic(response?.data?.adharCardFrontImg ? "/kyc/adharcardfront/"+response?.data?.adharCardFrontImg : '')
            setUpload_selfie_pic(response?.data?.selfieImg ? "/kyc/selfie/"+response?.data?.selfieImg : '')
		}else{
		response = await response.json()
		if(response.message == 'Unauthorized'){
			setIsLogout(true)
		}
		}
	}
    const submitKyc = async () => {
        console.log("userInfo",userInfo)
        if(submitLoader || userInfo.kycStatus == 1 || userInfo.kycStatus == 0){
            return false
        }
     if (userInfo.banknumber=='') { toast.error("Enter Bank Number");return false}
     if (userInfo.bankaddress=='') { toast.error("Enter Bank Address"); return false }
     if (userInfo.ifsccode=='') { toast.error("Enter IFSC Code"); return false }
     if (userInfo.city=='') { toast.error("Enter city"); return false }
     if (userInfo.state=='') { toast.error("Enter state"); return false }
     if (userInfo.country=='') { toast.error("Enter country"); return false }
     if (userInfo.pan_number=='') { toast.error("Enter PAN Number"); return false }
     if (userInfo.pan_number.length!=10) { toast.error("Enter Valid PAN Number"); return false }
     if (userInfo.adhar_number=='') { toast.error("Enter ADHAAR Number"); return false }
     if (userInfo.adhar_number.length!=12) { toast.error("Enter Valid ADHAAR Number"); return false }
     if (upload_pan_pic=='') { toast.error("Choose Pancard"); return false }
     if (upload_adhar_pic=='') { toast.error("Choose Adhar Frontside");return false}
     if (upload_adhar_back_pic=='') { toast.error("Choose Adhar Backside");return false}
     if (upload_selfie_pic=='') { toast.error("Choose Adhar with selfie");return false}
      if (submitLoader != true) {
        setSubmitLoader(true);
  
        const formData = new FormData();
        if (document.getElementById('upload_pan_pic')?.files.length == 1) {
           formData.append("pancard", document.getElementById('upload_pan_pic').files[0])
        }
        if (document.getElementById('upload_adhar_pic')?.files.length == 1) {
           formData.append("adharcardfront", document.getElementById('upload_adhar_pic').files[0])
        }
        if (document.getElementById('upload_adhar_back_pic')?.files.length == 1) {
           formData.append("adharcardback", document.getElementById('upload_adhar_back_pic').files[0])
        }
        if (document.getElementById('upload_selfie_pic')?.files.length == 1) {
           formData.append("selfie", document.getElementById('upload_selfie_pic').files[0])
        }
        formData.append("kycData", JSON.stringify(userInfo))
        let authTkn = getAuth()
        let response = await fetch(`${process.env.API_URL}submit-kyc`, {
          method: "POST",
          headers: {
              Accept: "Multipart/form-data",
              Authentication:'Bearer '+authTkn,
          },
          body: formData
        })
        if(response.status == 200){
            setSubmitLoader(false);
            response = await response.json()
            toast.success(response.message);
            setUserInfo({...userInfo,"kycStatus":0})
            getKycData()
        }else{
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                setSubmitLoader(false);
                toast.error(response.message);
            }
            
        }
        
      }
    };
    let mimeTypes = [
     'image/jpeg',
     'image/png',
    ]
    const selectItemImage = (e, type) => {
        if (e.target.files && e.target.files.length > 0) {
            if (!_.includes(mimeTypes, e.target.files[0].type)) {
                toast.error('Only JPG, PNG files are allowed')
            } else if (e.target.files[0].size > (2097152 * 2)) {
                toast.error('File size is not valid choose less than or 2MB')
            } else {
                if (type == 1) {
                    setUpload_pan_pic(URL.createObjectURL(e.target.files[0]))
                } else
                if (type == 2) {
                    setUpload_adhar_pic(URL.createObjectURL(e.target.files[0]))
                } else if (type == 3) {
                    setUpload_adhar_back_pic(URL.createObjectURL(e.target.files[0]))
                } else {
                    setUpload_selfie_pic(URL.createObjectURL(e.target.files[0]))
                }
            }
        }
    }
   
	useEffect(()=>{
        if(authData?.email){
		getKycData()
        }
	},[authData])
	
    return (
		<>
		  <Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">KYC Verification</h3>
				</div>
				<div className="row">
					<div className="col-xl-12">
                    <div className="row page-titles mx-0">
                        <div className="col-sm-6 p-md-0">
                            <div className="welcome-text">
                                <h5 className="text-black m-0">KYC Status : <span className={"text-"+(userInfo.kycStatus == 0 ? 'warning' : (userInfo.kycStatus == 1 ? 'success' : (userInfo.kycStatus == 2 ? 'danger' : 'info')))}>{userInfo.kycStatus == 0 ? 'Pending' : (userInfo.kycStatus == 1 ? 'Verified' : (userInfo.kycStatus == 2 ? 'Rejected' : 'Not Applied'))}</span> </h5>
                                {userInfo?.kycRejectReason ? <span className="mt-2">{userInfo.kycRejectReason}</span> : ''}
                               
                            </div>
                        </div>
                    </div>
						<div className={"card "+([0,1].includes(userInfo?.kycStatus) ? 'pos-relative' : '')}>
                            {([0,1].includes(userInfo?.kycStatus) ? <div className="kycover"></div> : '')}
							<div className={"card-body "+([0,1].includes(userInfo?.kycStatus) ? 'op8' : '')}>
							    <div className="basic-form">
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>Your Name</strong></label>
                                            <input type="text" placeholder="Enter Name" value={userInfo.username} className="form-control" readOnly disabled />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>Email</strong></label>
                                            <input type="text" placeholder="Enter Email" value={userInfo.email} className="form-control" readOnly disabled />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>Bank Number</strong></label>
                                            <input type="text" placeholder="Enter Bank Number" className="form-control" value={userInfo.banknumber} onChange={(e) => setUserInfo({...userInfo,"banknumber":e.target.value})} />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>Bank Address</strong></label>
                                            <input type="text" placeholder="Enter Bank Address" className="form-control" value={userInfo.bankaddress} onChange={(e) => setUserInfo({...userInfo,"bankaddress":e.target.value})} />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>IFSC Code</strong></label>
                                            <input type="text" placeholder="Enter IFSC Code" className="form-control" value={userInfo.ifsccode} onChange={(e) => setUserInfo({...userInfo,"ifsccode":e.target.value})} />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>City</strong></label>
                                            <input type="text" placeholder="Enter City" className="form-control" value={userInfo.city} onChange={(e) => setUserInfo({...userInfo,"city":e.target.value})} />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>State</strong></label>
                                            <input type="text" placeholder="Enter State" className="form-control" value={userInfo.state} onChange={(e) => setUserInfo({...userInfo,"state":e.target.value})} />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>Country</strong></label>
                                            <input type="text"  placeholder="Enter Country" className="form-control" value={userInfo.country} onChange={(e) => setUserInfo({...userInfo,"country":e.target.value})} />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <hr />
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>PAN Number</strong></label>
                                            <input type="text"  placeholder="Enter PAN Number" className="form-control" value={userInfo.pan_number} minlength="11" maxLength="11"  onChange={(e) => setUserInfo({...userInfo,"pan_number":e.target.value})} />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label><strong>ADHAAR Number</strong></label>
                                            <input type="text"  placeholder="Enter ADHAAR Number" className="form-control" value={userInfo.adhar_number}minlength="16" maxLength="16" onChange={(e) => setUserInfo({...userInfo,"adhar_number":e.target.value})} />
                                        </div>
                                    </div>

                                    <div className="col-md-12"><hr /></div>
                                    <div className="col-md-3 mt-2">
                                        <div className="form-group text-center">
                                            <label className="mb-1 text-black"><strong>Upload Pancard</strong></label>
                                        </div>
                                        <div className="form-group">
                                            <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                            <div className={upload_pan_pic ? "pos-relative" : ""}>
                                                    {upload_pan_pic && userInfo.kycStatus != 0 && userInfo.kycStatus != 1 ? <div className="remove-img"><span className="text-center cursor-pointer" onClick={() => { setUpload_pan_pic(''), document.getElementById('upload_pan_pic').value = "" }}><i className="fa fa-times c-close"></i></span></div> : ''}
                                                    <div className={"file-upload-ico p-1 " + (upload_pan_pic ? "wh-uploader mb-0" : '')}>
                                                        <label htmlFor="upload_pan_pic" className={"bkg-image-set " + (upload_pan_pic ? '' : 'wh-uploader')} style={{ "backgroundImage": "url('" + (upload_pan_pic ? upload_pan_pic : "/assets/user/images/add-folder-icon.svg") + "')", "backgroundSize": (upload_pan_pic ? "cover" : "auto") }}>
                                                        </label>
                                                    </div>
                                                    <input type="file" id="upload_pan_pic" name="upload_pan_pic" className="d-none" onChange={(e) => selectItemImage(e, 1)} accept="image/jpeg,image/png" />
                                            </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mt-2">
                                        <div className="form-group text-center">
                                             <label className="mb-1 text-black"><strong>Upload Adhar Frontside</strong></label>
                                        </div>
                                        <div className="form-group">
                                            <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                            <div className={upload_adhar_pic ? "pos-relative" : ""}>
                                                    {upload_adhar_pic && userInfo.kycStatus != 0 && userInfo.kycStatus != 1 ? <div className="remove-img"><span className="text-center cursor-pointer" onClick={() => { setUpload_adhar_pic(''), document.getElementById('upload_adhar_pic').value = "" }}><i className="fa fa-times c-close"></i></span></div> : ''}
                                                    <div className={"file-upload-ico p-1 " + (upload_adhar_pic ? "wh-uploader mb-0" : '')}>
                                                        <label htmlFor="upload_adhar_pic" className={"bkg-image-set " + (upload_adhar_pic ? '' : 'wh-uploader')} style={{ "backgroundImage": "url('" + (upload_adhar_pic ? upload_adhar_pic : "/assets/user/images/add-folder-icon.svg") + "')", "backgroundSize": (upload_adhar_pic ? "cover" : "auto") }}>
                                                        </label>
                                                    </div>
                                                    <input type="file" id="upload_adhar_pic" name="upload_adhar_pic" className="d-none" onChange={(e) => selectItemImage(e, 2)} accept="image/jpeg,image/png" />
                                            </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mt-2">
                                        <div className="form-group text-center">
                                            <label className="mb-1 text-black"><strong>Upload Adhar Backside</strong></label>
                                        </div>
                                        <div className="form-group">
                                            <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                            <div className={upload_adhar_back_pic ? "pos-relative" : ""}>
                                                    {upload_adhar_back_pic && userInfo.kycStatus != 0 && userInfo.kycStatus != 1 ? <div className="remove-img"><span className="text-center cursor-pointer" onClick={() => { setUpload_adhar_back_pic(''), document.getElementById('upload_adhar_back_pic').value = "" }}><i className="fa fa-times c-close"></i></span></div> : ''}
                                                    <div className={"file-upload-ico p-1 " + (upload_adhar_back_pic ? "wh-uploader mb-0" : '')}>
                                                        <label htmlFor="upload_adhar_back_pic" className={"bkg-image-set " + (upload_adhar_back_pic ? '' : 'wh-uploader')} style={{ "backgroundImage": "url('" + (upload_adhar_back_pic ? upload_adhar_back_pic : "/assets/user/images/add-folder-icon.svg") + "')", "backgroundSize": (upload_adhar_back_pic ? "cover" : "auto") }}>
                                                        </label>
                                                    </div>
                                                    <input type="file" id="upload_adhar_back_pic" name="upload_adhar_back_pic" className="d-none" onChange={(e) => selectItemImage(e, 3)} accept="image/jpeg,image/png" />
                                            </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mt-2">
                                        <div className="form-group text-center">
                                        <label className="mb-1 text-black"><strong>Upload Adhar with selfie</strong></label>
                                        </div>
                                        <div className="form-group">
                                            <div className="fie-upload-cover wh-uploader text-center mt-2 mb-1">
                                            <div className={upload_selfie_pic ? "pos-relative" : ""}>
                                                    {upload_selfie_pic && userInfo.kycStatus != 0 && userInfo.kycStatus != 1? <div className="remove-img"><span className="text-center cursor-pointer" onClick={() => { setUpload_selfie_pic(''), document.getElementById('upload_selfie_pic').value = "" }}><i className="fa fa-times c-close"></i></span></div> : ''}
                                                    <div className={"file-upload-ico p-1 " + (upload_selfie_pic ? "wh-uploader mb-0" : '')}>
                                                        <label htmlFor="upload_selfie_pic" className={"bkg-image-set " + (upload_selfie_pic ? '' : 'wh-uploader')} style={{ "backgroundImage": "url('" + (upload_selfie_pic ? upload_selfie_pic : "/assets/user/images/add-folder-icon.svg") + "')", "backgroundSize": (upload_selfie_pic ? "cover" : "auto") }}>
                                                       </label>
                                                    </div>
                                                    <input type="file" id="upload_selfie_pic" name="upload_selfie_pic" className="d-none" onChange={(e) => selectItemImage(e, 4)} accept="image/jpeg,image/png" />
                                            </div>
                                            </div>
                                        </div>
                                    </div>
                                    {(userInfo.kycStatus != 0 && userInfo.kycStatus != 1) && <div className="col-md-12 text-center">
                                        <div className="profile-btn">
                                            <button className="btn  btn-common" onClick={submitKyc} disabled={submitLoader}>
                                            {submitLoader ? <i className="fa fa-spin spinner-border"></i> :''} Submit
                                            </button>
                                        </div>
                                    </div>}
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