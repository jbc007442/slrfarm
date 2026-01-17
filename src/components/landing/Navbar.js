'use client'
import Link from 'next/link';
import Image from 'next/image';
import { Toaster } from 'react-hot-toast';
import { useEffect, useState, useContext } from 'react';
import { setCookieData, getCookieData } from '@/utils/comman';
import { usePathname } from 'next/navigation';
import { ContextData } from "@/context/authcontext"

export function Navbar() {
  const pathname = usePathname();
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
                          <Link className="nav-link mobile-nav-login-btn" href="/login">Login</Link>
                        </li>
                        <li className="nav-item d-lg-none">
                          <Link className="nav-link mobile-nav-register-btn" href="/register">Register</Link>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
                {!authData?.email && (
                  <div className="header-btn ml-auto">
                    <Link href="/login" className="login-btn mr-2">Login <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></Link>
                    <Link href="/register" className="register-btn">Register <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></Link>
                  </div>
                )}
              </div>
              {authData?.email && (
                <div className="header-btn ml-auto">
                  <Link href="/swap"><button className="login-btn mr-2">{authData?.username ? authData.username : ''}</button></Link>
                </div>
              )}
              <div className="navbar-toggle"></div>
            </div>
          </nav>
          <div className="responsive-menu"></div>
        </div>

      </header>
    </>
  );
}
