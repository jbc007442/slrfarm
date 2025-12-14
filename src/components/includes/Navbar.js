'use client'
import Link from 'next/link';
import Image from 'next/image';
import Register from '../auth/Register';
import Login from '../auth/Login';
import { useContext, useState } from 'react';
import {ContextData} from "@/context/authcontext"
import { Toaster } from 'react-hot-toast';
import { useRouter,usePathname } from 'next/navigation';
export function Navbar() {
  const {authData} = useContext(ContextData)
  const [openLogin,setOpenLogin] = useState(false)
  const [openReg,setOpenReg] = useState(false)
  const pathName = usePathname()
  return (
    <>
    <Toaster/>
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
                  <li className={"nav-item "+(pathName == "/swap" ? "active mt-2" : "")}>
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
                      </svg> Swap
                    </Link>
                  </li>
                  <li className={"nav-item "+(pathName == "/wallet" ? "active mt-2" : "")}>
                    <Link className="nav-link" href="/wallet">
                    <svg className='mr-10' xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"><g fill={pathName == "/wallet" ? "rgba(187, 103, 21, 1)" : "white"} clipPath="url(#a)"><path d="M21.635 4.25a3.245 3.245 0 0 0-3.23-2.989H3.24A3.245 3.245 0 0 0 0 4.502v14.996a3.245 3.245 0 0 0 3.241 3.24h17.518A3.245 3.245 0 0 0 24 19.499V7.37a3.246 3.246 0 0 0-2.365-3.12M3.241 2.775h15.164c.824 0 1.514.58 1.686 1.354H3.24a3.2 3.2 0 0 0-1.727.5v-.127c0-.952.775-1.727 1.727-1.727m17.518 18.45H3.241a1.73 1.73 0 0 1-1.727-1.727V7.37c0-.953.775-1.727 1.727-1.727h17.518c.952 0 1.727.774 1.727 1.727v2.641h-4.827a3.473 3.473 0 0 0-3.47 3.47 3.473 3.473 0 0 0 3.47 3.469h4.827v2.548c0 .952-.775 1.727-1.727 1.727m1.727-5.79h-4.827a1.957 1.957 0 0 1-1.955-1.954c0-1.078.877-1.956 1.955-1.956h4.827z"/><path d="M17.94 14.326a.788.788 0 1 0 0-1.576.788.788 0 0 0 0 1.576"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></svg>
                      Wallet</Link>
                  </li>
                  <li className={"nav-item "+(pathName == "/referral" ? "active mt-2" : "")}>
                    <Link className="nav-link" href="/referral">
                    <svg className='mr-10' xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"><path fill={pathName == "/referral" ? "rgba(187, 103, 21, 1)" : "white"} d="M12 5.455a2.73 2.73 0 0 0 2.727-2.728A2.73 2.73 0 0 0 12 0a2.73 2.73 0 0 0-2.727 2.727A2.73 2.73 0 0 0 12 5.455m0-4.364c.902 0 1.636.734 1.636 1.636 0 .903-.734 1.637-1.636 1.637a1.64 1.64 0 0 1-1.636-1.637c0-.902.734-1.636 1.636-1.636m-3.74 9.818h7.48c.645 0 1.17-.566 1.17-1.261v-.35c0-.911-.452-1.744-1.18-2.173C14.86 6.613 13.507 6 12 6s-2.86.612-3.73 1.125c-.728.43-1.18 1.262-1.18 2.173v.35c0 .695.525 1.261 1.17 1.261M8.182 9.3c0-.52.252-1.004.641-1.234.754-.444 1.917-.974 3.177-.974s2.423.53 3.177.974c.39.23.641.714.641 1.233v.35c0 .113-.064.17-.078.17H8.26c-.014 0-.078-.057-.078-.17zm-3.273 9.247a2.73 2.73 0 0 0 2.727-2.728 2.73 2.73 0 0 0-2.727-2.727 2.73 2.73 0 0 0-2.727 2.727 2.73 2.73 0 0 0 2.727 2.728m0-4.364c.902 0 1.636.734 1.636 1.636 0 .903-.734 1.636-1.636 1.636a1.64 1.64 0 0 1-1.636-1.636c0-.902.734-1.636 1.636-1.636m3.73 6.034c-.87-.513-2.224-1.125-3.73-1.125s-2.86.612-3.73 1.125C.45 20.647 0 21.479 0 22.39v.35C0 23.434.524 24 1.169 24h7.48c.645 0 1.17-.566 1.17-1.261v-.35c0-.911-.452-1.744-1.18-2.172m.088 2.523c0 .113-.064.17-.077.17H1.169c-.014 0-.078-.057-.078-.17v-.35c0-.52.252-1.003.641-1.233.754-.444 1.917-.974 3.177-.974s2.423.53 3.177.974c.39.23.641.714.641 1.233zm10.364-4.193a2.73 2.73 0 0 0 2.727-2.728 2.73 2.73 0 0 0-2.727-2.727 2.73 2.73 0 0 0-2.727 2.727 2.73 2.73 0 0 0 2.727 2.728m0-4.364c.902 0 1.636.734 1.636 1.636 0 .903-.734 1.636-1.636 1.636a1.64 1.64 0 0 1-1.637-1.636c0-.902.735-1.636 1.637-1.636m3.73 6.034c-.87-.513-2.224-1.125-3.73-1.125s-2.86.612-3.73 1.125c-.728.43-1.18 1.262-1.18 2.173v.35c0 .695.525 1.261 1.17 1.261h7.48c.645 0 1.17-.566 1.17-1.261v-.35c-.001-.911-.452-1.744-1.18-2.172m.088 2.523c0 .113-.064.17-.078.17h-7.48c-.014 0-.078-.057-.078-.17v-.35c0-.52.252-1.003.641-1.233.754-.444 1.917-.974 3.177-.974s2.423.53 3.177.974c.39.23.641.714.641 1.233zm-8.182-4.193a.547.547 0 0 0 .341-.972l-2.522-2.018v-3.01a.545.545 0 1 0-1.091 0v3.01l-2.523 2.018a.546.546 0 0 0 .682.852L12 16.517l2.386 1.91c.097.076.217.119.34.119"/></svg>
                     Referral</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="/liquidity"><Image src="/assets/images/security.png" alt="security" width={24} height={24}/> Liquidity</Link>
                  </li>
                  <li className="nav-item submenu"><Link className="nav-link" href="#">
                  <svg className='mr-10' xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"><path fill="#fff" d="M18.5 21.75h-13A1.76 1.76 0 0 1 3.75 20V6a.76.76 0 0 1 .75-.75h15a.76.76 0 0 1 .75.75v14a1.76 1.76 0 0 1-1.75 1.75m-13.25-15V20a.25.25 0 0 0 .25.25h13a.25.25 0 0 0 .25-.25V6.75z"/><path fill="#fff" d="M12 17.33a1.75 1.75 0 0 1-1.24-.51l-2.29-2.29a.75.75 0 0 1 1.06-1.06l2.29 2.29a.25.25 0 0 0 .36 0l2.29-2.29a.75.75 0 0 1 1.06 1.06l-2.29 2.29a1.75 1.75 0 0 1-1.24.51"/><path fill="#fff" d="M12 17.75a.76.76 0 0 1-.75-.75v-7a.75.75 0 1 1 1.5 0v7a.76.76 0 0 1-.75.75"/><path fill="#fff" d="M22 11.75a.76.76 0 0 1-.75-.75V4a.25.25 0 0 0-.25-.25H3a.25.25 0 0 0-.25.25v7a.75.75 0 1 1-1.5 0V4A1.76 1.76 0 0 1 3 2.25h18A1.76 1.76 0 0 1 22.75 4v7a.76.76 0 0 1-.75.75"/></svg>
                  History</Link>
                        <ul>
                            <li className="nav-item"><Link className="nav-link" href="/harvest-history">Harvest History</Link></li>
                            <li className="nav-item"><Link className="nav-link" href="/deposit-history">Deposit History</Link></li>
                            <li className="nav-item"><Link className="nav-link" href="/farm-activation-history">Farm Activation History</Link></li>
                            <li className="nav-item"><Link className="nav-link" href="/promo-bonus-history">Promo Bonus History</Link></li>

                        </ul>
                    </li>
                </ul>
              </div>
              {authData?.email ? 
              <>
              <div className="setting-btn">
                <Link href="/security"><Image src="/assets/images/setting.png" alt='setting' width={24} height={24}/></Link>
              </div>
              <div>
                <ul className='mb-0 pl-3'>
                  <li className="nav-item submenu">
                      <div className='userprofile-icon'>
                        {/* <Image src="/assets/images/setting.png" alt='profile' width={24} height={24}/>  */}
                        {authData?.username ? authData.username.substr(0,1).toUpperCase() : ''}
                      </div>
                      <div className='profilename'>
                        <div>
                            <p className='mb-0 text-white'>{authData?.username}</p>
                            <p className='mb-0'>{authData?.userRole == 2 ? "Super Trader" : (authData?.userRole == 1 ? "Retailer" : "Trader")}</p>
                        </div>
                        <div>
                            <Image width={10} height={5} alt='down-arrow' src="/assets/images/down-arrow.png"/>
                        </div>
                      </div>
                        <ul>
                            <li className="nav-item"><Link className="nav-link" href="/security">Security</Link></li>
                        </ul>
                    </li>
                </ul>
              </div>
              
              </>
              :
              <div className="header-btn">
                <button className="login-btn mr-2" onClick={()=>setOpenLogin(true)}>Login <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></button>
                <button className="register-btn" onClick={()=>setOpenReg(true)}>Register <Image src="/assets/images/arrow.png" alt="arrow" width={20} height={20} /></button>
              </div>
              }
            </div>
            <div className="navbar-toggle"></div>
          </div>
        </nav>
        <div className="responsive-menu"></div>
      </div>
    </header>
    {openReg ? <Register openMdl={openReg}/> : ''}
    {openLogin ? <Login openMdl={openLogin}/> : ''}
    </>
  );
}