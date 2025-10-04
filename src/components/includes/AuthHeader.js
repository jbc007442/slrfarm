'use client'
import Link from 'next/link';
import Image from 'next/image';
import { useContext } from 'react';
import {ContextData} from "@/context/authcontext"

export function AuthHeader() {
  const {authData} = useContext(ContextData)
  return (
    <header className="main-header">
      <div className="header-sticky">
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