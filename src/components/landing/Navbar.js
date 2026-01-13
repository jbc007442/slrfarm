'use client'
import Link from 'next/link';
import Image from 'next/image';
import Register from '../auth/Register';
import { Toaster } from 'react-hot-toast';
import Login from '../auth/Login';
import { useEffect, useState, useContext } from 'react';
import { setCookieData, getCookieData } from '@/utils/comman';
import { usePathname } from 'next/navigation';
import { ContextData } from "@/context/authcontext"
export function Navbar() {
  const pathname = usePathname();
  const [openLogin, setOpenLogin] = useState(false)
  const [openReg, setOpenReg] = useState(false)
  const [openBanner, setOpenBanner] = useState(false)
  const [mounted, setMounted] = useState(false);
  const { authData } = useContext(ContextData)
  const checkBanner = getCookieData("phifgnrtsfoclose");

  const closePhisingBanner = () => {
    setCookieData("phifgnrtsfoclose", '1')
    setOpenBanner(false)
  }

  // Set mounted flag to avoid SSR hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (checkBanner !== '1') {
      setOpenBanner(true);
    } else {
      setOpenBanner(false);
    }
  }, [checkBanner]);





  // Listen to mobile menu clicks
  useEffect(() => {
    if (!mounted) return;

    const handleMobileClick = (e) => {
      const target = e.target.closest('[data-mobile-action]');
      if (target) {
        const action = target.getAttribute('data-mobile-action');
        if (action === 'login') {
          setOpenLogin(true);
          // Close slicknav menu if open
          if (window.jQuery && window.jQuery('#menu').slicknav) {
            window.jQuery('#menu').slicknav('close');
          }
        } else if (action === 'register') {
          setOpenReg(true);
          if (window.jQuery && window.jQuery('#menu').slicknav) {
            window.jQuery('#menu').slicknav('close');
          }
        }
      }
    };

    document.addEventListener('click', handleMobileClick);
    return () => {
      document.removeEventListener('click', handleMobileClick);
    }
  }, [mounted]);
  return (
    <>
      <Toaster />
      <header className="main-header">
        <div className="header-sticky active-sticky-header">
          {openBanner ?
            <div className='phishingBanner'>
              <div className='phishingBannerText'>
                <p className="mb-0"><Image src="/assets/images/landing/shield.png" alt='shield' width={16} height={16} /> Please check if you are visiting <Link href={process.env.BASE_URL} target='_blank'>{process.env.BASE_URL}</Link></p>
              </div>
              <div className='cursor-pointer' onClick={() => closePhisingBanner()}><p className="mb-0 phishingBanner_close_btn"><i className="fa fa-close"></i></p></div>
            </div> : ''}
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
                <div className="nav-menu-wrapper d-lg-none">
                  <ul className="navbar-nav mr-auto" id="menu">

                    {authData?.email ? (
                      <li className="nav-item d-lg-none">
                        <Link className="nav-link" href="/swap">{authData?.username || 'Profile'}</Link>
                      </li>
                    ) : (
                      <>
                        <li className="nav-item d-lg-none">
                          <button className="nav-link mobile-nav-login-btn" data-mobile-action="login">Login</button>
                        </li>
                        <li className="nav-item d-lg-none">
                          <button className="nav-link mobile-nav-register-btn" data-mobile-action="register">Register</button>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
                {!authData?.email && (
                  <div className="header-btn ml-auto">
                    <button className="login-btn mr-2" onClick={() => setOpenLogin(true)}>Login <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></button>
                    <button className="register-btn" onClick={() => setOpenReg(true)}>Register <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></button>
                  </div>
                )}
              </div>
              {authData?.email && (
                <div className="header-btn ml-auto">
                  <a href="/swap"><button className="login-btn mr-2">{authData?.username ? authData.username : ''}</button></a>
                </div>
              )}
              <div className="navbar-toggle"></div>
            </div>
          </nav>
          <div className="responsive-menu"></div>
        </div>

      </header>
      {openReg ? <Register openMdl={openReg} closeRegMdl={() => setOpenReg(false)} openLoginMdl={() => { setOpenReg(false); setOpenLogin(true); }} /> : ''}
      {openLogin ? <Login openMdl={openLogin} closeLoginMdl={() => setOpenLogin(false)} openRegMdl={() => { setOpenLogin(false); setOpenReg(true); }} /> : ''}
    </>
  );
}