import { useContext } from "react";
import {ContextData} from "@/context/authcontext"
const Header = () =>{
    const {authData} = useContext(ContextData)
   return <nav className="navbar navbar-b fixed-top navbar-expand-lg navbar-reduce" id="mainNav">
   <div className="container">
       <a className="navbar-brand js-scroll" href="">
           <img src="/assets/logo/logo.png" className="white-logo" alt="logo"/>
           <img src="/assets/logo/logo.png" className="black-logo" alt="logo"/>
       </a>
       <button className="navbar-toggler collapsed" type="button" data-toggle="collapse" data-target="#navbarDefault" aria-controls="navbarDefault" aria-expanded="false" aria-label="Toggle navigation">
           <span></span>
           <span></span>
           <span></span> 
       </button>
       <div className="navbar-collapse collapse justify-content-end" id="navbarDefault">
           <ul className="navbar-nav">
               <li className="nav-item"><a className="nav-link js-scroll active" href="#home">Home</a></li>
               <li className="nav-item"><a className="nav-link js-scroll" href="#download">App Downloads</a></li>
               <li className="nav-item"><a className="nav-link js-scroll" href="#services">Features</a></li>
               <li className="nav-item"><a className="nav-link js-scroll" href="#team">Team</a></li>
               <li className="nav-item"><a className="nav-link js-scroll" href="#faq">Faq</a></li>
           </ul>
           <div className="navber-btn-box">
            {!authData?.email ?
               <><a href="/auth/signin" className="button nav-btn-1">Log In</a>
               <a href="/auth/signup" className="button nav-btn-2">Register</a></>
            :
            <a href="/dashboard" className="button nav-btn-1">{authData?.username}</a> 
            }
           </div>
       </div>
   </div>
</nav>
}
export default Header