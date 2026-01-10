'use client'
import Link from 'next/link';
import Image from 'next/image';
import { useContext, useState } from 'react';
import { ContextData } from "@/context/authcontext"
import toast, { Toaster } from 'react-hot-toast';
import { usePathname } from 'next/navigation';
import Modal from 'react-bootstrap/Modal'
import { setAuth, setCookieData } from '@/utils/comman';
import copy from 'copy-text-to-clipboard';
export function Navbar() {
  const { authData } = useContext(ContextData)
  const pathName = usePathname()
  const [showMdl, setShowMdl] = useState(false);
  const logout = () => {
    setShowMdl(true)
  }
  const handleLogoutMdl = (type) => {
    setShowMdl(false)
    if (type == 1) {
      setAuth('')
      setCookieData("openAirdropPopup", 'false')
      window.location.href = "/"
    }
  }
  return (
    <>
      <Toaster />
      <header className="main-header">
        <div className="header-sticky active-sticky-header">
          <nav className="navbar navbar-expand-lg navbar1">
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
                  <ul className="navbar-nav mr-auto navbar-nav1" id="menu">
                    <li className={"nav-item " + (pathName == "/swap" ? "active mt-2" : "")}>
                      <Link className="nav-link" href="/swap">
                        <svg
                          className='mr-10'
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M20.5002 14.99L15.4902 20.01" stroke={pathName == "/swap" ? "rgba(187, 103, 21, 1)" : "white"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M3.5 14.99H20.5" stroke={pathName == "/swap" ? "rgba(187, 103, 21, 1)" : "white"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M3.5 9.01L8.51 3.99" stroke={pathName == "/swap" ? "rgba(187, 103, 21, 1)" : "white"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M20.5 9.01H3.5" stroke={pathName == "/swap" ? "rgba(187, 103, 21, 1)" : "white"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>Swap
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" href="/liquidity"><Image src="/assets/images/security.png" alt="security" className='mr-10' width={24} height={24} />Liquidity</Link>
                    </li>
                    <li className="nav-item submenu"><Link className="nav-link" href="#">
                      <svg className='mr-10' xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"><path fill="#fff" d="M18.5 21.75h-13A1.76 1.76 0 0 1 3.75 20V6a.76.76 0 0 1 .75-.75h15a.76.76 0 0 1 .75.75v14a1.76 1.76 0 0 1-1.75 1.75m-13.25-15V20a.25.25 0 0 0 .25.25h13a.25.25 0 0 0 .25-.25V6.75z" /><path fill="#fff" d="M12 17.33a1.75 1.75 0 0 1-1.24-.51l-2.29-2.29a.75.75 0 0 1 1.06-1.06l2.29 2.29a.25.25 0 0 0 .36 0l2.29-2.29a.75.75 0 0 1 1.06 1.06l-2.29 2.29a1.75 1.75 0 0 1-1.24.51" /><path fill="#fff" d="M12 17.75a.76.76 0 0 1-.75-.75v-7a.75.75 0 1 1 1.5 0v7a.76.76 0 0 1-.75.75" /><path fill="#fff" d="M22 11.75a.76.76 0 0 1-.75-.75V4a.25.25 0 0 0-.25-.25H3a.25.25 0 0 0-.25.25v7a.75.75 0 1 1-1.5 0V4A1.76 1.76 0 0 1 3 2.25h18A1.76 1.76 0 0 1 22.75 4v7a.76.76 0 0 1-.75.75" /></svg>Earn</Link>
                      <ul>
                        <li className="nav-item"><Link className="nav-link" href="/farming">Farm</Link></li>
                        <li className="nav-item"><Link className="nav-link" href="/referral">Referral</Link></li>
                      </ul>
                    </li>
                    <li className={"nav-item " + (pathName == "/wallet" ? "active mt-2" : "")}>
                      <Link className="nav-link" href="/wallet">
                        <svg className='mr-10' xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"><g fill={pathName == "/wallet" ? "rgba(187, 103, 21, 1)" : "white"} clipPath="url(#a)"><path d="M21.635 4.25a3.245 3.245 0 0 0-3.23-2.989H3.24A3.245 3.245 0 0 0 0 4.502v14.996a3.245 3.245 0 0 0 3.241 3.24h17.518A3.245 3.245 0 0 0 24 19.499V7.37a3.246 3.246 0 0 0-2.365-3.12M3.241 2.775h15.164c.824 0 1.514.58 1.686 1.354H3.24a3.2 3.2 0 0 0-1.727.5v-.127c0-.952.775-1.727 1.727-1.727m17.518 18.45H3.241a1.73 1.73 0 0 1-1.727-1.727V7.37c0-.953.775-1.727 1.727-1.727h17.518c.952 0 1.727.774 1.727 1.727v2.641h-4.827a3.473 3.473 0 0 0-3.47 3.47 3.473 3.473 0 0 0 3.47 3.469h4.827v2.548c0 .952-.775 1.727-1.727 1.727m1.727-5.79h-4.827a1.957 1.957 0 0 1-1.955-1.954c0-1.078.877-1.956 1.955-1.956h4.827z" /><path d="M17.94 14.326a.788.788 0 1 0 0-1.576.788.788 0 0 0 0 1.576" /></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h24v24H0z" /></clipPath></defs></svg>Wallet</Link>
                    </li>

                    <li className="nav-item submenu"><Link className="nav-link" href="#">
                      <svg className='mr-10' xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"><path fill="#fff" d="M18.5 21.75h-13A1.76 1.76 0 0 1 3.75 20V6a.76.76 0 0 1 .75-.75h15a.76.76 0 0 1 .75.75v14a1.76 1.76 0 0 1-1.75 1.75m-13.25-15V20a.25.25 0 0 0 .25.25h13a.25.25 0 0 0 .25-.25V6.75z" /><path fill="#fff" d="M12 17.33a1.75 1.75 0 0 1-1.24-.51l-2.29-2.29a.75.75 0 0 1 1.06-1.06l2.29 2.29a.25.25 0 0 0 .36 0l2.29-2.29a.75.75 0 0 1 1.06 1.06l-2.29 2.29a1.75 1.75 0 0 1-1.24.51" /><path fill="#fff" d="M12 17.75a.76.76 0 0 1-.75-.75v-7a.75.75 0 1 1 1.5 0v7a.76.76 0 0 1-.75.75" /><path fill="#fff" d="M22 11.75a.76.76 0 0 1-.75-.75V4a.25.25 0 0 0-.25-.25H3a.25.25 0 0 0-.25.25v7a.75.75 0 1 1-1.5 0V4A1.76 1.76 0 0 1 3 2.25h18A1.76 1.76 0 0 1 22.75 4v7a.76.76 0 0 1-.75.75" /></svg>History</Link>
                      <ul>
                        <li className="nav-item"><Link className="nav-link" href="/harvest-history">Harvest History</Link></li>
                        <li className="nav-item"><Link className="nav-link" href="/deposit-history">Deposit History</Link></li>
                        <li className="nav-item"><Link className="nav-link" href="/farm-activation-history">Farm Activation History</Link></li>
                        <li className="nav-item"><Link className="nav-link" href="/promo-bonus-history">Promo Bonus History</Link></li>

                      </ul>
                    </li>
                  </ul>
                </div>
              </div>
              {/* Mobile Profile Section - Always visible */}
              {authData?.email ?
                <div className="mobile-profile-section">
                  {authData?.referralCode && (
                    <div
                      className="mr-3 text-white badge-cyan cursor-pointer referral-badge align-items-center"
                      style={{ padding: '6px 12px', borderRadius: '8px', backgroundColor: 'rgba(183, 101, 20, 1)' }}
                      onClick={() => {
                        copy(authData.referralCode);
                        toast.success("Referral Code Copied!");
                      }}
                    >
                      <span className="mr-2">Referral Code : {authData.referralCode}</span>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.33333 9.33333H11.6667V2.33333H4.66667V4.66667" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.33333 4.66667H2.33333V11.6667H9.33333V4.66667Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                  <div className="setting-btn">
                    <Link href="/security"><Image src="/assets/images/setting.png" alt='setting' width={24} height={24} /></Link>

                  </div>
                  <div className="main-menu">
                    <ul className='mb-0 pl-3'>
                      <li className="nav-item submenu">
                        <div className='userprofile-icon'>
                          {authData?.username ? authData.username.substr(0, 1).toUpperCase() : ''}
                        </div>
                        <div className='profilename'>
                          <div className='userprofiledetails'>
                            <p className='mb-0 text-white'>{authData?.username.substr(0, 5)}...</p>
                            <p className='mb-0'>{authData?.userRole == 2 ? "Super Trader" : (authData?.userRole == 1 ? "Retailer" : "Trader")}</p>
                          </div>
                          <div>
                            <Image width={10} height={5} alt='down-arrow' src="/assets/images/down-arrow.png" />
                          </div>
                        </div>
                        <ul>
                          <li className="nav-item"><Link className="nav-link" href="/profile">Profile</Link></li>
                          <li className="nav-item"><Link className="nav-link" href="/kyc">KYC</Link></li>
                          <li className="nav-item"><Link className="nav-link" href="/security">Security</Link></li>
                          <li className="nav-item"><Link className="nav-link" href="/invoices-history">Invoices</Link></li>
                          <li className="nav-item"><Link className="nav-link" href="/tds-certificates">TDS Certificates</Link></li>
                          <li className="nav-item"><Link className="nav-link" href="#" onClick={() => logout()}>Logout</Link></li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
                :
                ''
              }
              <div className="navbar-toggle"></div>
            </div>
          </nav>
          <div className="responsive-menu navbar-nav1"></div>
        </div>
      </header>
      <Modal show={showMdl}>
        <Modal.Body><div className="text-center"><h6 className="mb-0">Are you sure,You want to logout ?</h6></div></Modal.Body>
        <Modal.Footer className="justify-content-center">
          <button className="btn-outline-secondary" onClick={() => handleLogoutMdl(0)}>
            No
          </button>
          <button className="btn-dark-orange" onClick={() => handleLogoutMdl(1)}>
            Yes
          </button>
        </Modal.Footer>
      </Modal>
    </>
  );
}