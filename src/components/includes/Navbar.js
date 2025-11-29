'use client'
import Link from 'next/link';
import Image from 'next/image';

export function Navbar() {
  return (
    <header className="main-header">
      
      <div className="header-sticky active-sticky-header">
      <div className='phishingBanner'>
        <div className='phishingBannerText'> 
          <p className="mb-0"><Image src="/assets/images/landing/shield.png" width={16} height={16}/> Please check if you are visiting <Link href={process.env.BASE_URL} target='_blank'>{process.env.BASE_URL}</Link></p>
        </div>
        <div className='cursor-pointer'><p className="mb-0 phishingBanner_close_btn"><i className="fa fa-close"></i></p></div>
      </div>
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
                    <Link className="nav-link" href="#"><Image src="/assets/images/swap-horizontal.png" width={24} height={21.48}/>Swap</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="#"><Image src="/assets/images/wallet.png" width={24} height={21.48}/> Wallet</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="#"><Image src="/assets/images/reff-icon.png" width={24} height={24}/> Referral</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="#"><Image src="/assets/images/security.png" width={24} height={24}/> Security</Link>
                  </li>
                  <li className="nav-item submenu"><Link className="nav-link" href="#"><Image src="/assets/images/history.png" width={24} height={24}/> Withdraw History</Link>
                        <ul>
                            <li className="nav-item"><a className="nav-link" href="index.html">Home - Main</a></li>
                            <li className="nav-item"><a className="nav-link" href="index-image.html">Home - Image</a></li>
                            <li className="nav-item"><a className="nav-link" href="index-video.html">Home - Video</a></li>
                        </ul>
                    </li>
                </ul>
              </div>
              <div className="setting-btn">
                <Link href="/auth/login"><Image src="/assets/images/setting.png" width={24} height={24}/></Link>
              </div>
              
              <div className="custom-dropdown">
                  {/* <button class="dropdown-btn">Select Option </button> */}
                  <div className="dropdown-btn">
                    <div className='userprofile-icon'>
                      <Image src="/assets/images/setting.png" width={24} height={24}/> 
                    </div>
                    <div className='profilename'>
                      <div>
                          <p className='mb-0 text-white'>John Doe</p>
                          <p className='mb-0'>Premium</p>
                      </div>
                      <div>
                          <Image width={10} height={5} src="/assets/images/down-arrow.png"/>
                      </div>
                    </div>
                  </div>
                  <ul className="dropdown-menu">
                      <li>Option 1</li>
                      <li>Option 2</li>
                      <li>Option 3</li>
                  </ul>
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