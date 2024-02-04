import { useContext,useState } from "react";
import {ContextData} from "@/context/authcontext"
import { setAuth } from "@/utils/comman";
import { useRouter } from "next/navigation";
import Modal from 'react-bootstrap/Modal';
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
                    <li><a className="has-arrow ai-icon" href="javascript:void()" aria-expanded="false">
							<i className="flaticon-144-layout"></i>
							<span className="nav-text">Dashboard</span>
						</a>
                        <ul aria-expanded="false">
							<li><a href="/">Dashboard Light</a></li>
							<li><a href="/">Dashboard Dark</a></li>
							<li><a href="/">Wallet</a></li>
							<li><a href="/">Transactions</a></li>
							<li><a href="/">Coin Details</a></li>
							<li><a href="/">Portofolio</a></li>
							<li><a href="/">Market Capital</a></li>
						</ul>

                    </li>
                    <li><a  className="ai-icon cursor-pointer" aria-expanded="false" onClick={()=>logout()}>
							<i className="flaticon-381-settings-2"></i>
							<span className="nav-text">Logout</span>
						</a>
					</li>
                </ul>
			</div>
        </div>
        <Modal show={showMdl}>
        <Modal.Body><div className="text-center"><h6 className="mb-0">Are you sure,You want to logout ?</h6></div></Modal.Body>
        <Modal.Footer className="justify-content-center">
            <button className="btn btn-sm btn-dark" onClick={()=>handleLogoutMdl(0)}>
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