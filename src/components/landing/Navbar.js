'use client'
import Link from 'next/link';
import Image from 'next/image';
import Register from '../auth/Register';
import { Toaster } from 'react-hot-toast';
import Login from '../auth/Login';
import ForgotPassword from '../auth/ForgotPassword';
import VerifyEmail from '../auth/VerifyEmail';

export function Navbar() {
  return (
    <>
    <Toaster/>
    <header className="main-header">
      
      <div className="header-sticky active-sticky-header">
      <div className='phishingBanner'>
        <div className='phishingBannerText'> 
          <p className="mb-0"><Image src="/assets/images/landing/shield.png" alt='shield' width={16} height={16}/> Please check if you are visiting <Link href={process.env.BASE_URL} target='_blank'>{process.env.BASE_URL}</Link></p>
        </div>
        <div className='cursor-pointer'><p className="mb-0 phishingBanner_close_btn"><i className="fa fa-close"></i></p></div>
      </div>
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <Link className="navbar-brand" href="/">
              <Image
                src="/assets/images/logo/logo.png"
                alt="Logo"
                width={120}
                height={40}
              />
            </Link>
            <div className="collapse navbar-collapse main-menu">
              <div className="nav-menu-wrapper">
                <ul className="navbar-nav mr-auto" id="menu">
                  <li className="nav-item active-gradient-border">
                    <Link className="nav-link" href="#">Benefits</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="#">Features</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="#">Pricing</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="#">Testimonials</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="#">Faq</Link>
                  </li>
                </ul>
              </div>
              <div className="header-btn">
                <Link href="/auth/login" className="login-btn mr-2">Login <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></Link>
                <Link href="/auth/login" className="register-btn">Register <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></Link>
              </div>
            </div>
            <div className="navbar-toggle"></div>
          </div>
        </nav>
        <div className="responsive-menu"></div>
      </div>
      
    </header>
    <Register/>
    <Login/>
    <ForgotPassword/>
    <VerifyEmail/>
    </>
  );
}