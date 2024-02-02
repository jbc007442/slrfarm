import Head from "next/head"
import Header from "./Header"
import Footer from "./Footer"
import Sidebar from "./Sidebar"
const Layout = (props) =>{
   return <>
        <Head>
      <title>INFLIV</title>
      <meta charset="utf-8"/>
    <meta http-equiv="X-UA-Compatible" content="IE=edge"/>
    <meta name="keywords" content=""/>
	<meta name="author" content=""/>
	<meta name="robots" content=""/>
    <meta name="viewport" content="width=device-width,initial-scale=1"/>
    <link rel="icon" type="image/png" sizes="16x16" href="/assets/logo/favicon.png"/>
    <link href="/assets/user/vendor/bootstrap-select/dist/css/bootstrap-select.min.css" rel="stylesheet"/>
	<link rel="stylesheet" href="/assets/user/vendor/chartist/css/chartist.min.css"/>
	<link href="/assets/user/vendor/owl-carousel/owl.carousel.css" rel="stylesheet"/>
    <link href="/assets/user/css/style.css" rel="stylesheet"/>
    <script src="/assets/user/vendor/global/global.min.js"></script>

	<script src="/assets/user/vendor/bootstrap-select/dist/js/bootstrap-select.min.js"></script>
	
    <script src="/assets/user/vendor/peity/jquery.peity.min.js"></script>
    
	<script src="/assets/user/js/custom.js"></script>
	<script src="/assets/user/js/deznav-init.js"></script> 


      </Head>
      <div id="preloader">
        <div className="sk-three-bounce">
            <div className="sk-child sk-bounce1"></div>
            <div className="sk-child sk-bounce2"></div>
            <div className="sk-child sk-bounce3"></div>
        </div>
    </div>
    <div id="main-wrapper">

         <Header/>
         <Sidebar/>
          {props.children}
          <Footer/>
     </div>
   </>
     
   
}
export default Layout