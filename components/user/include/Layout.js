import Head from "next/head"
import Header from "./Header"
import Footer from "./Footer"
import Sidebar from "./Sidebar"
import { useContext } from "react";
import {ContextData} from "@/context/authcontext"
const Layout = (props) =>{
const {pageLoader} = useContext(ContextData)
   return <>
        <Head>
      <title>INFLIV - भारत का Live & Transparent Crypto Exchange</title>
      <meta charSet="utf-8"/>
      <meta httpEquiv="X-UA-Compatible" content="IE=edge"/>
      <meta name="keywords" content=""/>
      <meta name="author" content=""/>
      <meta name="robots" content=""/>
      <link rel="icon" type="image/png" href="/assets/logo/favicon.png"/>
       <meta name="viewport" content="width=device-width,initial-scale=1"/>
      <link rel="stylesheet" href="/assets/vendor/chartist/css/chartist.min.css" />
      <link href="/assets/user/vendor/bootstrap-select/dist/css/bootstrap-select.min.css" rel="stylesheet" />
      <link href="/assets/user/css/style.css" rel="stylesheet" />
      <link href="/assets/landing/font-awesome.min.css" rel="stylesheet"/>

      </Head>
      <div id="loader" style={{display:(pageLoader ? "block" : "none")}}></div>
      <div id="main-wrapper" className={(pageLoader ? "none" : "show")}>

         <Header/>
         <Sidebar/>
          {props.children}
          <Footer/>
     </div>
     <script src="/assets/user/vendor/global/global.min.js"></script>
      <script src="/assets/user/vendor/bootstrap-select/dist/js/bootstrap-select.min.js"></script>
      <script src="/assets/user/js/custom.js"></script>
      <script src="/assets/user/js/deznav-init.js"></script> 
      
   </>
     
   
}
export default Layout