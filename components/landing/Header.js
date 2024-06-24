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
       <a className="navbar-brand js-scroll betav" href="">
           <img src="/assets/logo/logo.png" className="white-logo" alt="logo"/>
           <img src="/assets/logo/logo.png" className="black-logo" alt="logo"/>
       </a>
       <p className="betaver betahide"><span>BETA</span><a target="_blank" href="https://docs.google.com/forms/d/e/1FAIpQLScqg9Ai3LTe4oHXnCauhqJcYgF67iYVdS85Uyoae5OZn9xk-A/viewform?usp=sf_link"><span className="betaver-link">Share your experience &amp; Suggestions</span></a></p>
       <button className="navbar-toggler collapsed" type="button" onClick={openMenu} aria-label="Toggle navigation">
           <span></span>
           <span></span>
           <span></span> 
       </button>
       <div className="navbar-collapse collapse justify-content-end h-auto headerm" id="navbarDefault">
           <div className="navber-btn-box">
            {!authData?.email ?
               <><a href="/auth/login" className="button nav-btn-1">Login</a>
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