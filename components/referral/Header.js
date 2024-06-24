import { useContext } from "react";
import {ContextData} from "@/context/authcontext"
const Header = () =>{
    const openMenu = () => {
        $("#navbarDefault").toggleClass("show");
        $(".navbar-toggler").toggleClass("collapsed");
    }
    const {authData} = useContext(ContextData)
   return <nav className="navbar navbar-b fixed-top navbar-expand-lg navbar-reduce" id="mainNav">
   <div className="container">
       <a className="navbar-brand js-scroll" href="">
           <img src="/assets/logo/logo.png" className="white-logo" alt="logo"/>
           <img src="/assets/logo/logo.png" className="black-logo" alt="logo"/>
       </a>
       <button className="navbar-toggler collapsed" type="button" onClick={openMenu} aria-label="Toggle navigation">
           <span></span>
           <span></span>
           <span></span> 
       </button>
       <div className="navbar-collapse collapse justify-content-end h-auto headerm" id="navbarDefault">
           <div className="navber-btn-box">
            {!authData?.email ?
               <><a href="/auth/login" className="button nav-btn-1">Log In</a>
               <a href="/auth/register" className="button nav-btn-2">Register</a></>
            :
            <a href="/profile" className="button nav-btn-1">{authData?.username}</a> 
            }
           </div>
       </div>
   </div>
</nav>
}
export default Header