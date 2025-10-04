
'use client'
import "../../../public/assets/css/bootstrap.min.css"
import "../../../public/assets/css/slicknav.min.css"
import "../../../public/assets/css/swiper-bundle.min.css"
import "../../../public/assets/css/all.min.css"
import "../../../public/assets/css/animate.css"
import "../../../public/assets/css/magnific-popup.css"
import "../../../public/assets/css/style.css"
import "../../../public/assets/css/custom.css"
import { Navbar } from '@/components/includes/Navbar';

import Script from "next/script"
import Footer from "@/components/includes/Footer"
import Authcontext from "@/context/authcontext"
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8"/>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <meta name="description" content="megabot"/>
        <meta name="keywords" content="megabot"/>
        <meta name="author" content="megabot"/>
        <link rel="icon" href="../assets/images/favicon.png" type="image/x-icon" />
        <link rel="shortcut icon" href="../assets/images/favicon.png" type="image/x-icon" />
        <title>Infliv</title>

        <link rel="preconnect" href="https://fonts.googleapis.com/" />
        <link rel="preconnect" href="https://fonts.gstatic.com/" crossOrigin="true"/>
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&amp;display=swap" rel="stylesheet"/>
	
    </head>
    <body>
      <Authcontext>
      <Navbar/>
      {children}
      <Footer/>
      </Authcontext>
      <div id="cursor"></div>
      <div id="cursor-border"></div>
      <Script src="/assets/js/jquery-3.7.1.min.js"></Script>
      <Script defer src="/assets/js/bootstrap.min.js"></Script>
      <Script src="/assets/js/validator.min.js"></Script>
      <Script src="/assets/js/jquery.slicknav.js"></Script>
      <Script src="/assets/js/swiper-bundle.min.js"></Script>
      <Script src="/assets/js/jquery.waypoints.min.js"></Script>
      <Script src="/assets/js/jquery.counterup.min.js"></Script>
      <Script src="/assets/js/jquery.magnific-popup.min.js"></Script>
      <Script src="/assets/js/parallaxie.js"></Script>
      <Script src="/assets/js/gsap.min.js"></Script>
      <Script src="/assets/js/custom-cursor.js"></Script>
      <Script src="/assets/js/SplitText.js"></Script>
      <Script src="/assets/js/ScrollTrigger.min.js"></Script>
      <Script src="/assets/js/SmoothScroll.js"></Script>
      <Script src="/assets/js/jquery.mb.YTPlayer.min.js"></Script>
      <Script src="/assets/js/wow.min.js"></Script>
      <Script src="/assets/js/function.js"></Script>
    </body>
    </html>
  );
}
