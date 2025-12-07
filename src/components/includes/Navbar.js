'use client'
import Link from 'next/link';
import Image from 'next/image';
import Register from '../auth/Register';
import Login from '../auth/Login';
import { useContext, useState } from 'react';
import {ContextData} from "@/context/authcontext"
import { Toaster } from 'react-hot-toast';
export function Navbar() {
  const {authData} = useContext(ContextData)
  const [openLogin,setOpenLogin] = useState(false)
  const [openReg,setOpenReg] = useState(false)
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
                  <li className="nav-item">
                    <Link className="nav-link" href="/swap"><Image src="/assets/images/swap-horizontal.png" alt='swap-horizontal' width={24} height={21.48}/>Swap</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="/wallet"><Image src="/assets/images/wallet.png" alt='wallet' width={24} height={21.48}/> Wallet</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="/referral"><Image src="/assets/images/reff-icon.png" alt='reff-icon' width={24} height={24}/> Referral</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="#"><Image src="/assets/images/security.png" alt="security" width={24} height={24}/> Security</Link>
                  </li>
                  <li className="nav-item submenu"><Link className="nav-link" href="#"><Image alt='history' src="/assets/images/history.png" width={24} height={24}/>History</Link>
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
                <Link href="/auth/login"><Image src="/assets/images/setting.png" alt='setting' width={24} height={24}/></Link>
              </div>
              <div className="custom-dropdown">
                  {/* <button class="dropdown-btn">Select Option </button> */}
                  <div className="dropdown-btn">
                    <div className='userprofile-icon'>
                      <Image src="/assets/images/setting.png" alt='profile' width={24} height={24}/> 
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
                  </div>
                  <ul className="dropdown-menu">
                      <li>Option 1</li>
                      <li>Option 2</li>
                      <li>Option 3</li>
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