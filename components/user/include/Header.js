import { useContext,useEffect,useState } from "react";
import {ContextData} from "@/context/authcontext"
import Link from "next/link";
import { setAuth, setCookieData } from "@/utils/comman";
import { useRouter } from "next/router";
import Modal from 'react-bootstrap/Modal';
import copy from 'copy-text-to-clipboard';
import toast, { Toaster } from 'react-hot-toast';
import RetailerForm from "../amlFormData/RetailerForm";
const Header = () =>{
	const {authData,setAuthData} = useContext(ContextData);
    const [showMdl, setShowMdl] = useState(false);
    const router = useRouter()
    const logout = () =>{
        setShowMdl(true)
    }
    const handleLogoutMdl = (type) =>{
        setShowMdl(false)
        if(type == 1){
            setAuth('')
            setCookieData("openAirdropPopup",'false')
            window.location.href="/"
        }
    }
    const copyReferral = () =>{
        copy(authData?.referralCode)
        toast.success("Referral code copied")
    }
    useEffect(()=>{
       if($(".hamburger").hasClass("is-active")){
          $(".clmenu").click()
       }
    },[router.pathname])
    useEffect(()=>{
        setTimeout(()=>{
            $('[data-toggle="tooltip"]').tooltip({
                html: true
              });
        },[100])
    },[])
    
   return  (
   <>
   <Toaster position="top-right"/>
   <div className="nav-header">
   <a href="/" className="brand-logo">
       <img src="/assets/logo/small-logo.png" className="sidelogo"/>
       <img src="/assets/logo/header-logo.png" className="brand-title"/>

   </a>

   <div className="nav-control clmenu">
       <div className="hamburger">
           <span className="line"></span><span className="line"></span><span className="line"></span>
       </div>
   </div>
</div>
<div className="header">
            <div className="header-content">
                <nav className="navbar navbar-expand">
                    <div className="collapse navbar-collapse justify-content-between">
                       
                        <div className="header-left ">
                        {authData?.kycStatus == 1 ?
                            <div className="badge badge-info light sm-ref">Referral Code : {authData?.referralCode} <i className="cursor-pointer fa fa-copy ml-11" onClick={()=>copyReferral()}></i></div>
                            : ''}
                        </div>
                        <ul className="navbar-nav header-right main-notification">
                            <li className="nav-item dropdown header-profile">
                                <a className="nav-link" href="#" role="button" data-bs-toggle="dropdown">
                                   <div className="profileimg profile-head profileimg-sm"><span>{authData?.username ? authData?.username.substr(0,1).toUpperCase() : ''}</span></div>

									<div className="header-info">
										<span>{(authData?.nickname ? authData.nickname : (authData?.username ? authData?.username : ''))}</span>
									</div>
                                </a>
                                <div className="dropdown-menu dropdown-menu-end">
                                    <Link href="/profile" className="dropdown-item ai-icon">
                                        <svg id="icon-user1" xmlns="http://www.w3.org/2000/svg" className="text-primary" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                        <span className="ms-2">Profile </span>
                                    </Link>
                                    <Link href="/wallet" className="dropdown-item ai-icon">
                                        <i className="fa fa-wallet text-primary"></i>
                                        <span className="ms-2">Wallet </span>
                                    </Link>
                                    <Link href="/security" className="dropdown-item ai-icon">
                                        <i className="fa fa-lock text-primary"></i>
                                        <span className="ms-2">Security </span>
                                    </Link>
                                    <a onClick={()=>logout()} className="dropdown-item ai-icon">
                                        <svg id="icon-logout" xmlns="http://www.w3.org/2000/svg" className="text-primary" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                                        <span className="ms-2">Logout </span>
                                    </a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </nav>
				<div className="sub-header table-responsive">
					<div className="align-items-center d-flex">
						<span className="badge badge-warning light me-1"><i className="fa fa-wallet"></i> PROMO Balance <i className="fa fa-info-circle" data-toggle="tooltip" data-placement="top" title="<ul><li style='list-style: inside'>To Earn ₹1000 worth of IFV tokens:</li><li style='list-style: inside'>Complete KYC, first Swap (≥50 usdt), Social follow, and Refer.</li><li style='list-style: inside'>Rebeemable of ₹200 worth IFV for self trade and 5 IFV (by referral) on each swap of 50 usdt or more.</li></ul>"></i> : <b>{authData?.balance?.PROMOIFV} IFV</b></span>
						<span className="badge badge-success light me-1"><i className="fa fa-wallet"></i> INR Balance : <b>{authData?.balance?.INR} INR</b></span>
                        <span className="badge badge-success light me-1"><i className="fa fa-wallet"></i> USDT Balance : <b>{authData?.balance?.USDT} USDT</b></span>
                        <span className="badge badge-success light me-1"><i className="fa fa-wallet"></i> IFV Balance : <b>{authData?.balance?.IFV} IFV</b></span>
						<span className="badge badge-success light me-1"><i className="fa fa-wallet"></i> LP Balance : <b>{authData?.balance?.LP} LP</b></span>
						<span className="badge badge-success light me-1"><i className="fa fa-wallet"></i> VLP Balance : <b>{authData?.balance?.VLP} VLP</b></span>
					</div>
				</div>
			</div>
        </div>
        <RetailerForm/> 
        <Modal show={showMdl}>
        <Modal.Body><div className="text-center"><h6 className="mb-0">Are you sure,You want to logout ?</h6></div></Modal.Body>
        <Modal.Footer className="justify-content-center">
            <button className="btn btn-dark light btn-sm" onClick={()=>handleLogoutMdl(0)}>
                No
            </button>
            <button className="btn btn-danger btn-sm"  onClick={()=>handleLogoutMdl(1)}>
                Yes
            </button>
        </Modal.Footer>
      </Modal>
</>)
}
export default Header