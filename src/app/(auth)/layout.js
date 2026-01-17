'use client'
import "../../../public/assets/css/bootstrap.min.css"
import "../../../public/assets/css/swiper-bundle.min.css"
import "../../../public/assets/css/all.min.css"
import "../../../public/assets/css/animate.css"
import "../../../public/assets/css/magnific-popup.css"
import "../../../public/assets/css/style.css"
import "../../../public/assets/css/custom.css"
import Authcontext from "@/context/authcontext";
import { Toaster } from 'react-hot-toast';
import Script from "next/script"

export default function AuthLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning className="inner-body">
                <Authcontext>
                    <Toaster />
                    <div className="auth-page-wrapper">
                        <div className="auth-page-content">
                            {children}
                        </div>
                    </div>
                </Authcontext>
                <Script src="/assets/js/jquery-3.7.1.min.js"></Script>
                <Script defer src="/assets/js/bootstrap.min.js"></Script>
            </body>
        </html>
    );
}


