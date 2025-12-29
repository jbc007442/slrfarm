
'use client'
import "../../../public/assets/css/bootstrap.min.css"
import "../../../public/assets/css/swiper-bundle.min.css"
import "../../../public/assets/css/all.min.css"
import "../../../public/assets/css/animate.css"
import "../../../public/assets/css/magnific-popup.css"
import "../../../public/assets/css/style.css"
import "../../../public/assets/css/custom.css"
import "../../../public/assets/css/slicknav.min.css"
import { Navbar } from '@/components/includes/Navbar';
import Script from "next/script"
import Head from "next/head"
import Authcontext from "@/context/authcontext"
export default function Layout({ children }) {
  return (
    <html lang="en">
      <Head>
        <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="" />
        <meta name="keywords" content="" />
        <meta name="author" content="" />
        <title>Infliv</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet" />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" rel="stylesheet" />

      </Head>
      <body>
        <Authcontext>
          <Navbar />
          {children}
        </Authcontext>
        <div id="cursor"></div>
        <div id="cursor-border"></div>
        <Script src="/assets/js/jquery-3.7.1.min.js"></Script>
        <Script defer src="/assets/js/bootstrap.min.js"></Script>
        <Script src="/assets/js/jquery.slicknav.js"></Script>
        <Script src="/assets/js/swiper-bundle.min.js"></Script>
        <Script src="/assets/js/jquery.magnific-popup.min.js"></Script>
        <Script src="/assets/js/parallaxie.js"></Script>
        <Script src="/assets/js/gsap.min.js"></Script>
        <Script src="/assets/js/custom-cursor.js"></Script>
        <Script src="/assets/js/ScrollTrigger.min.js"></Script>
        <Script src="/assets/js/SmoothScroll.js"></Script>
        <Script src="/assets/js/wow.min.js"></Script>
        <Script src="/assets/js/function.js"></Script>
        <Script src="/assets/js/bootstrap.bundle.min.js"></Script>


      </body>
    </html>
  );
}
