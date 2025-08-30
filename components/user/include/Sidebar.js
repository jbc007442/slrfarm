import { useContext,useState } from "react";
import {ContextData} from "@/context/authcontext"
import { setAuth, setCookieData } from "@/utils/comman";
import { useRouter } from "next/router";
import Modal from 'react-bootstrap/Modal';
import Link from "next/link";
const Sidebar = () =>{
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
   return  <>
   <div className="deznav">
            <div className="deznav-scroll">
				<div className="main-profile">
					<div className="image-bx">
						<div className="profileimg"><span>{authData?.username ? authData?.username.substr(0,1).toUpperCase() : ''}</span></div>
					</div>
					<div className="sidebar-userinfo"><h5 className="name"><p className="font-w400 mb-0">Hello,</p> {authData?.username ? authData?.username : ''}</h5>
					<p className="email">{authData?.email ? authData?.email : ''}</p></div>
				</div>
				<ul className="metismenu" id="menu">
					<li className="nav-label first">Main Menu</li>
                    <li className={router.pathname == "/swap" ? 'mm-active' : ''}><Link href="/swap"  className={"ai-icon cursor-pointer "+(router.pathname == "/swap" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="flaticon-381-repeat-1"></i>
							<span className="nav-text">Swap</span>
						</Link>
					</li>
					<li className={router.pathname == "/wallet" ? 'mm-active' : ''}><Link href="/wallet" className={"ai-icon cursor-pointer "+(router.pathname == "/wallet" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="fa fa-wallet"></i>
							<span className="nav-text">Wallet</span>
						</Link>
					</li>
					<li className={router.pathname == "/referral" ? 'mm-active' : ''}><Link href="/referral"  className={"ai-icon cursor-pointer "+(router.pathname == "/referral" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="fa fa-user-friends"></i>
							<span className="nav-text">Referral</span>
						</Link>
					</li>
					<li className={router.pathname == "/security" ? 'mm-active' : ''}><Link href="/security" className={"ai-icon cursor-pointer "+(router.pathname == "/security" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="fa fa-lock"></i>
							<span className="nav-text">Security</span>
						</Link>
					</li>
                    {/* <li className={router.pathname == "/swap-history" ? 'mm-active' : ''}><Link href="/swap-history"  className={"ai-icon cursor-pointer "+(router.pathname == "/swap-history" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="flaticon-381-list"></i>
							<span className="nav-text">Swap History</span>
						</Link>
					</li> */}
                    
                    <li className="nav-label first">History</li>
					<li className={router.pathname == "/withdraw-history" ? 'mm-active' : ''}>
						<Link href="/withdraw-history" className={"d-flex ai-icon cursor-pointer "+(router.pathname == "/withdraw-history" ? 'mm-active' : '')} aria-expanded="false" >
							<span className="nav-text">Withdraw History</span>
						</Link>
					</li>
                    <li className={router.pathname == "/deposit-history" ? 'mm-active' : ''}>
						<Link href="/deposit-history" className={"d-flex ai-icon cursor-pointer "+(router.pathname == "/deposit-history" ? 'mm-active' : '')} aria-expanded="false" >
							<span className="nav-text">Deposit History</span>
						</Link>
					</li>
					<li className={router.pathname == "/trade-history" ? 'mm-active' : ''}>
						<Link href="/trade-history" className={"d-flex ai-icon cursor-pointer "+(router.pathname == "/trade-history" ? 'mm-active' : '')} aria-expanded="false" >
						    <i className="fa fa-exchange-alt showicon"></i>
							<span className="nav-text">Trade History</span>
						</Link>
					</li>
                    <li className={router.pathname == "/farm-activation-history" ? 'mm-active' : ''}>
						<Link href="/farm-activation-history" className={"d-flex ai-icon cursor-pointer "+(router.pathname == "/farm-activation-history" ? 'mm-active' : '')} aria-expanded="false" >
						    <i className="fa fa-list-alt showicon"></i>
							<span className="nav-text">Farm Activation</span>
						</Link>
					</li>
					<li className={router.pathname == "/harvest-history" ? 'mm-active' : ''}><Link href="/harvest-history" className={"ai-icon cursor-pointer "+(router.pathname == "/harvest-history" ? 'mm-active' : '')} aria-expanded="false" >
				          	<i className="fa fa-gift showicon"></i>
							<span className="nav-text">Harvest History</span>
						</Link>
					</li>
					<li className={router.pathname == "/promo-bonus-history" ? 'mm-active' : ''}><Link href="/promo-bonus-history" className={"ai-icon cursor-pointer "+(router.pathname == "/promo-bonus-history" ? 'mm-active' : '')} aria-expanded="false" >
				          	<i className="fa fa-gift showicon"></i>
							<span className="nav-text">Promo Bonus History</span>
						</Link>
					</li>
					<li className={router.pathname == "/transaction-history" ? 'mm-active' : ''}><Link href="/transaction-history" className={"ai-icon cursor-pointer "+(router.pathname == "/transaction-history" ? 'mm-active' : '')} aria-expanded="false" >
					        <i className="fa fa-history showicon"></i>
							<span className="nav-text">All Transactions</span>
						</Link>
					</li>
                    <li className="nav-label first">Profile</li>
                    <li className={router.pathname == "/kyc" ? 'mm-active' : ''}><Link href="/kyc" className={"ai-icon cursor-pointer "+(router.pathname == "/kyc" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="flaticon-151-check"></i>
							<span className="nav-text">KYC</span>
						</Link>
					</li>
                    <li className={router.pathname == "/profile" ? 'mm-active' : ''}><Link href="/profile" className={"ai-icon cursor-pointer "+(router.pathname == "/profile" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="flaticon-028-user-1"></i>
							<span className="nav-text">Profile</span>
						</Link>
					</li>
					<li className={router.pathname == "/liquidity" ? 'mm-active' : ''}><Link href="/liquidity"  className={"ai-icon cursor-pointer "+(router.pathname == "/liquidity" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="fa fa-align-left"></i>
							<span className="nav-text">Liquidity</span>
						</Link>
					</li>
					<li className={router.pathname == "/farming" ? 'mm-active' : ''}><Link href="/farming"  className={"ai-icon cursor-pointer "+(router.pathname == "/farming" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="fa fa-box"></i>
							<span className="nav-text">Farming</span>
						</Link>
					</li>
					
					<li className={router.pathname == "/downline" ? 'mm-active' : ''}><Link href="/downline"  className={"ai-icon cursor-pointer "+(router.pathname == "/downline" ? 'mm-active' : '')} aria-expanded="false" >
							<i className="flaticon-149-diagram"></i>
							<span className="nav-text">Level View</span>
						</Link>
					</li>
					<li><a href="mailto:care@infliv.in" className="ai-icon cursor-pointer" aria-expanded="false">
							<i className="fa fa-at"></i>
							<span className="nav-text">Support</span>
						</a>
					</li>
                    <li><a  className="ai-icon cursor-pointer" aria-expanded="false" onClick={()=>logout()}>
							<i className="fa fa-sign-out-alt"></i>
							<span className="nav-text">Logout</span>
						</a>
					</li>
                </ul>
			</div>
        </div>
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
</>
}
export default Sidebar