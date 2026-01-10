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
  const [active, setActive] = useState('');
  const [mounted, setMounted] = useState(false);
  const sections = ['benefits', 'features', 'community', 'faq'];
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

  // Initialize active state from URL hash on mount
  useEffect(() => {
    if (mounted && typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '') || '';
      setActive(hash);
    }
  }, [mounted, pathname]);

  // Detect section in view based on scroll position
  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => {
      let currentSection = '';
      const offset = 150; // Account for navbar height

      // Find which section is currently in view (closest to top)
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Check if section top is above the offset point
          if (rect.top <= offset && rect.bottom > offset) {
            currentSection = id;
          }
        }
      }

      // If no section found in view, check if we're at the top
      if (!currentSection && window.scrollY < 100) {
        currentSection = sections[0] || '';
      }

      // Only update if changed
      if (currentSection !== active) {
        setActive(currentSection);
        if (currentSection) {
          window.history.replaceState(null, '', `#${currentSection}`);
        }
      }
    };

    // Run once on mount
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mounted, sections, active]);

  // Listen to manual URL changes (back/forward or click)
  useEffect(() => {
    if (!mounted) return;

    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') || '';
      setActive(hash);
    };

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

    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('click', handleMobileClick);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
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
                <div className="nav-menu-wrapper">
                  {/* <ul className="navbar-nav mr-auto" id="menu">
                    <li className={"nav-item " + (active === "benefits" ? "active-gradient-border" : "")}>
                      <Link className="nav-link" href="#benefits">Benefits</Link>
                    </li>
                    <li className={"nav-item " + (active == "features" ? "active-gradient-border" : "")}>
                      <Link className="nav-link" href="#features">Features</Link>
                    </li>
                    <li className={"nav-item " + (active == "community" ? "active-gradient-border" : "")}>
                      <Link className="nav-link" href="#community">Community</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" href="#">Testimonials</Link>
                    </li>
                    <li className={"nav-item " + (active == "faq" ? "active-gradient-border" : "")}>
                      <Link className="nav-link" href="#faq">Faq</Link>
                    </li>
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
                  </ul> */}
                </div>
                {authData?.email ?
                  <div className="header-btn">
                    <a href="/swap"><button className="login-btn mr-2">{authData?.username ? authData.username : ''}</button></a>
                  </div> :
                  <div className="header-btn">
                    <button className="login-btn mr-2" onClick={() => setOpenLogin(true)}>Login <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></button>
                    <button className="register-btn" onClick={() => setOpenReg(true)}>Register <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></button>
                  </div>
                }

              </div>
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