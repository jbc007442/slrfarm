'use client'
import Link from 'next/link';
import Image from 'next/image';
import { useContext, useEffect, useState } from 'react';
import {ContextData} from "@/context/authcontext"
import { getCookieData, setCookieData } from '@/utils/comman';
import { usePathname } from 'next/navigation'

export function Navbar() {
  const pathname = usePathname()
  const {authData} = useContext(ContextData)
  const [showPhisingText,setShowPhisingText] = useState(false)
  useEffect(()=>{
    if(getCookieData("showPhishing") == 1){
      setShowPhisingText(false)
    }else{
      setShowPhisingText(true)
    }
  },[])
  return (
    <header className="main-header">
      
      <div className="header-sticky active-sticky-header">
      {showPhisingText && pathname == "/" ?
      <div className='phishingBanner'>
        <div className='phishingBannerText'> 
          <p className="mb-0">Please check if you are visiting <Link href={process.env.BASE_URL} target='_blank' className='text-warning'>{process.env.BASE_URL}</Link></p>
        </div>
        <div className='cursor-pointer' onClick={()=>{setShowPhisingText(false),setCookieData("showPhishing",1)}}><p className="mb-0 phishingBanner_close_btn"><i className="fa fa-close"></i></p></div>
      </div>:''}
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
                  <li className="nav-item submenu">
                    <Link className="nav-link" href="#">Trade</Link>
                    <ul>
                      <li className="nav-item">
                        <Link className="nav-link" href="/swap">Swap</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/swap/trade-history">Trade History</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item submenu">
                    <Link className="nav-link" href="#">Wallet</Link>
                    <ul>
                      <li className="nav-item">
                        <Link className="nav-link" href="/wallet">Wallet Details</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/wallet/deposit-history">Deposit History</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/wallet/withdraw-history">Withdraw History</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item submenu">
                    <Link className="nav-link" href="#">Farm</Link>
                    <ul>
                      {/* <li className="nav-item">
                        <Link className="nav-link" href="/farming">Farming</Link>
                      </li> */}
                      <li className="nav-item">
                        <Link className="nav-link" href="/farming/farm-activation-history">Farm Activation</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/farming/harvest-history">Harvest History</Link>
                      </li>
                    </ul>
                  </li>
                  {/* <li className="nav-item">
                    <Link className="nav-link" href="/liquidity">Liquidity</Link>
                  </li> */}
                  <li className="nav-item submenu">
                    <Link className="nav-link" href="#">Referral</Link>
                    <ul>
                      <li className="nav-item">
                        <Link className="nav-link" href="/referral">Referral Details</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/referral/downline">Level View</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item submenu">
                    <Link className="nav-link" href="#">Profile</Link>
                    <ul>
                      <li className="nav-item">
                        <Link className="nav-link" href="/profile/kyc">KYC</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/profile">Profile</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/profile/security">Security</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="mailto:care@infliv.in">Support</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item submenu">
                    <Link className="nav-link" href="#">History</Link>
                    <ul>
                      <li className="nav-item">
                        <Link className="nav-link" href="/history/promo-bonus-history">Promo Bonus History</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/history/transaction-history">Transaction History</Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
              <div className="header-btn">
                {authData?.email  ? <Link href="/swap" className="btn-primary-grediant">{authData?.email.substr(0,5)}...</Link> : <Link href="/auth/login" className="btn-primary-grediant">Login</Link>}
              </div>
            </div>
            <div className="navbar-toggle"></div>
          </div>
        </nav>
        <div className="responsive-menu"></div>
      </div>
    </header>
  );
}