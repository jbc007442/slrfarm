import { useContext,useState } from "react";
import {ContextData} from "@/context/authcontext"
import { setAuth } from "@/utils/comman";
import { useRouter } from "next/navigation";
import Modal from 'react-bootstrap/Modal';
import Link from "next/link";
const Sidebar = () =>{
    const {authData} = useContext(ContextData);
    const [showMdl, setShowMdl] = useState(false);

    const router = useRouter()
    const logout = () =>{
        setShowMdl(true)
    }
    const handleLogoutMdl = (type) =>{
        setShowMdl(false)
        if(type == 1){
            setAuth('')
            router.push('/auth/signin')
        }
    }
   return  <>
   <div className="deznav">
            <div className="deznav-scroll">
				<div className="main-profile">
					<div className="image-bx">
						<img src="/assets/user/images/Untitled-1.jpg" alt=""/>
						<a href="javascript:void(0);"><i className="fa fa-cog" aria-hidden="true"></i></a>
					</div>
					<h5 className="name"><span className="font-w400">Hello,</span> {authData?.username ? authData?.username : ''}</h5>
					<p className="email">{authData?.email ? authData?.email : ''}</p>
				</div>
				<ul className="metismenu" id="menu">
					<li className="nav-label first">Main Menu</li>
                   
                    <li><Link href="/dashboard"  className="ai-icon cursor-pointer" aria-expanded="false" >
							<i className="flaticon-144-layout"></i>
							<span className="nav-text">Dashboard</span>
						</Link>
					</li>
                    <li><Link href="/swap"  className="ai-icon cursor-pointer" aria-expanded="false" >
							<i className="flaticon-381-repeat-1"></i>
							<span className="nav-text">Swap</span>
						</Link>
					</li>
                    <li className="nav-label first">History</li>
                    <li><Link href="/transaction-history" className="ai-icon cursor-pointer" aria-expanded="false" >
							<i className="flaticon-066-refresh"></i>
							<span className="nav-text">Transaction History</span>
						</Link>
					</li>
                    <li className="nav-label first">Profile</li>
                    <li><Link href="/profile" className="ai-icon cursor-pointer" aria-expanded="false" >
							<i className="flaticon-028-user-1"></i>
							<span className="nav-text">Profile</span>
						</Link>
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
            <button className="btn btn-primary light btn-sm" onClick={()=>handleLogoutMdl(0)}>
                No
            </button>
            <button className="btn  btn-primary btn-sm"  onClick={()=>handleLogoutMdl(1)}>
                Yes
            </button>
        </Modal.Footer>
      </Modal>
</>
}
export default Sidebar