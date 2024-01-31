const Header = () =>{
   return <nav className="navbar navbar-b fixed-top navbar-expand-lg navbar-reduce" id="mainNav">
   <div className="container">
       <a className="navbar-brand js-scroll" href="https://barakahit.net/html/currency/index.html">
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
               <li className="nav-item"><a className="nav-link js-scroll active" href="https://barakahit.net/html/currency/index.html#home">Home</a></li>
               <li className="nav-item"><a className="nav-link js-scroll" href="https://barakahit.net/html/currency/index.html#download">App Downloads</a></li>
               <li className="nav-item"><a className="nav-link js-scroll" href="https://barakahit.net/html/currency/index.html#services">Features</a></li>
               <li className="nav-item"><a className="nav-link js-scroll" href="https://barakahit.net/html/currency/index.html#team">Team</a></li>
               <li className="nav-item"><a className="nav-link js-scroll" href="https://barakahit.net/html/currency/index.html#faq">Faq</a></li>
           </ul>
           <div className="navber-btn-box">
               <a href="https://barakahit.net/html/currency/index.html#0" className="button nav-btn-1">Log In</a>
               <a href="https://barakahit.net/html/currency/index.html#0" className="button nav-btn-2">Register</a>
           </div>
       </div>
   </div>
</nav>
}
export default Header