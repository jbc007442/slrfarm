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
      <title>INFLIV</title>
      <meta charSet="utf-8"/>
      <meta httpEquiv="X-UA-Compatible" content="IE=edge"/>
      <meta name="keywords" content=""/>
      <meta name="author" content=""/>
      <meta name="robots" content=""/>
       <meta name="viewport" content="width=device-width,initial-scale=1"/>
       <link rel="apple-touch-icon" sizes="57x57" href="/assets/logo/favicon/apple-icon-57x57.png"/>
      <link rel="apple-touch-icon" sizes="60x60" href="/assets/logo/favicon/apple-icon-60x60.png"/>
      <link rel="apple-touch-icon" sizes="72x72" href="/assets/logo/favicon/apple-icon-72x72.png"/>
      <link rel="apple-touch-icon" sizes="76x76" href="/assets/logo/favicon/apple-icon-76x76.png"/>
      <link rel="apple-touch-icon" sizes="114x114" href="/assets/logo/favicon/apple-icon-114x114.png"/>
      <link rel="apple-touch-icon" sizes="120x120" href="/assets/logo/favicon/apple-icon-120x120.png"/>
      <link rel="apple-touch-icon" sizes="144x144" href="/assets/logo/favicon/apple-icon-144x144.png"/>
      <link rel="apple-touch-icon" sizes="152x152" href="/assets/logo/favicon/apple-icon-152x152.png"/>
      <link rel="apple-touch-icon" sizes="180x180" href="/assets/logo/favicon/apple-icon-180x180.png"/>
      <link rel="icon" type="image/png" sizes="192x192"  href="/assets/logo/favicon/android-icon-192x192.png"/>
      <link rel="icon" type="image/png" sizes="32x32" href="/assets/logo/favicon/favicon-32x32.png"/>
      <link rel="icon" type="image/png" sizes="96x96" href="/assets/logo/favicon/favicon-96x96.png"/>
      <link rel="icon" type="image/png" sizes="16x16" href="/assets/logo/favicon/favicon-16x16.png"/>
      <link rel="manifest" href="/assets/logo/favicon/manifest.json"/>
      <meta name="msapplication-TileImage" content="/assets/logo/favicon/ms-icon-144x144.png"/>
      <link rel="stylesheet" href="/assets/vendor/chartist/css/chartist.min.css" />
      <link href="/assets/user/vendor/bootstrap-select/dist/css/bootstrap-select.min.css" rel="stylesheet" />
      <link href="/assets/user/css/style.css" rel="stylesheet" />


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