import Head from "next/head"
import Header from "@/components/landing/Header"
import Footer from "@/components/landing/Footer"
import Script from "next/script"

const Layout = (props) =>{
   
   return <>
        <Head>
      <title>INFLIV</title>
      <meta content="width=device-width, initial-scale=1.0" name="viewport"/>
      <meta name="keywords" content=""/>
      <link href="/assets/landing/css2" rel="stylesheet"/>
      <link rel="icon" type="image/png" href="/assets/logo/favicon.png"/>
      <link href="/assets/landing/bootstrap.min.css" rel="stylesheet"/>
      <link href="/assets/landing/font-awesome.min.css" rel="stylesheet"/>
      <link href="/assets/landing/themify-icons.css" rel="stylesheet"/>
      <link href="/assets/landing/magnific-popup.css" rel="stylesheet"/>
      <link href="/assets/landing/animate.min.css" rel="stylesheet"/>
      <link href="/assets/landing/owl.carousel.min.css" rel="stylesheet"/>
      <link href="/assets/landing/owl.theme.default.min.css" rel="stylesheet"/>
      <link href="/assets/landing/style.css" rel="stylesheet"/>
      <link href="/assets/landing/responsive.css" rel="stylesheet"/>
      
      </Head>
         <Header/>
          {props.children}
          <Footer/>
      <script src="/assets/landing/jquery-3.5.1.min.js"></script>
      <script src="/assets/landing/bootstrap.min.js"></script>
      <script src="/assets/landing/plugins.js"></script>
      <script src="/assets/landing/wow.min.js"></script>
      <Script src="/assets/landing/jquery-3.5.1.min.js" async/>
      <Script src="/assets/landing/main.js" async/>
   </>
     
   
}
export default Layout