'use client'
import Link from 'next/link';
import Image from 'next/image';
import { useContext, useState } from 'react';
import { ContextData } from "@/context/authcontext"
import toast, { Toaster } from 'react-hot-toast';
import { usePathname } from 'next/navigation';
import Modal from 'react-bootstrap/Modal'
import { getAuth, setAuth, setCookieData } from '@/utils/comman';
import copy from 'copy-text-to-clipboard';
export function Navbar() {
  const { authData, setIsLogout } = useContext(ContextData)
  const pathName = usePathname()
  const [showMdl, setShowMdl] = useState(false);
  const [showNotificationMdl, setShowNotificationMdl] = useState(false);
  const [notificationData, setNotificationData] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationType, setNotificationType] = useState(0); // 0: All, 1: Read, 2: Unread
  const [notificationLoader, setNotificationLoader] = useState(false);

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

  const getUnreadCount = async () => {
    let authTkn = getAuth();
    if (!authTkn) return;
    try {
      let response = await fetch(process.env.API_URL + "get-unread-count", {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
        body: JSON.stringify({})
      });
      if (response.status == 200) {
        let res = await response.json();
        setUnreadCount(res.data.unreadCount || 0);
      } else {
        let res = await response.json();
        if (res.message == 'Unauthorized') {
          setIsLogout(true)
        }
      }
    } catch (error) {
      console.error("Error fetching unread count", error);
    }
  }

  const getNotifications = async (type = notificationType) => {
    let authTkn = getAuth();
    if (!authTkn) return;
    setNotificationLoader(true);
    try {
      let response = await fetch(process.env.API_URL + "get-notifications", {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
        body: JSON.stringify({ type: type, page: 1, limit: 50 })
      });
      if (response.status == 200) {
        let res = await response.json();
        setNotificationData(res.data || []);
      } else {
        let res = await response.json();
        if (res.message == 'Unauthorized') {
          setIsLogout(true)
        }
      }
    } catch (error) {
      console.error("Error fetching notifications", error);
    } finally {
      setNotificationLoader(false);
    }
  }

  const markNotificationRead = async (id) => {
    let authTkn = getAuth();
    if (!authTkn) return;
    try {
      let response = await fetch(process.env.API_URL + "mark-notification-read", {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
        body: JSON.stringify({ notificationId: id })
      });
      if (response.status == 200) {
        // getNotifications();
        // getUnreadCount();
      } else {
        let res = await response.json();
        if (res.message == 'Unauthorized') {
          setIsLogout(true)
        } else {
          toast.error(res.message || "Error marking notification read")
        }
      }
    } catch (error) {
      console.error("Error marking notification read", error);
    }
  }

  const markAllNotificationsRead = async () => {
    let authTkn = getAuth();
    if (!authTkn) return;
    try {
      let response = await fetch(process.env.API_URL + "mark-all-notifications-read", {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
        body: JSON.stringify({})
      });
      if (response.status == 200) {
        toast.success("All notifications marked as read");
        getNotifications();
        getUnreadCount();
      } else {
        let res = await response.json();
        if (res.message == 'Unauthorized') {
          setIsLogout(true)
        } else {
          toast.error(res.message || "Error marking all read")
        }
      }
    } catch (error) {
      console.error("Error marking all read", error);
    }
  }


  useState(() => {
    // getUnreadCount();
  }, []);

  const handleNotificationMdl = (isOpen) => {
    setShowNotificationMdl(isOpen);
    if (isOpen) {
      getNotifications();
    }
  }

  const handleTypeChange = (type) => {
    setNotificationType(type);
    getNotifications(type);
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
                      <svg className='mr-10' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.7172 9.71149C15.0752 8.70879 14.3371 7.93785 13.5646 7.44055C13.884 7.19078 14.0898 6.80246 14.0898 6.36676C14.0898 5.86071 13.8123 5.41852 13.4014 5.18328L15.1426 1.80469L14.956 1.56789C13.5759 -0.183396 12.3502 0.29137 11.3653 0.672932C10.9075 0.850237 10.4752 1.01774 10.038 0.980198L9.99797 0.976761L9.95789 0.980198C9.51937 1.01785 9.10504 0.849065 8.66617 0.670393C7.73426 0.291057 6.57449 -0.181091 5.19625 1.56789L5.01668 1.79574L6.61137 5.17356C6.19125 5.40625 5.90609 5.85379 5.90609 6.36676C5.90609 6.80246 6.11195 7.19078 6.43129 7.44055C5.65895 7.93782 4.92102 8.70867 4.27914 9.71121C3.19445 11.4052 2.54688 13.4869 2.54688 15.2796C2.54688 16.5405 2.87285 17.606 3.48953 18.3609C4.20859 19.2412 5.27445 19.6875 6.65754 19.6875H13.3395C14.7224 19.6875 15.7882 19.2413 16.5072 18.3612C17.1239 17.6063 17.4498 16.5409 17.4498 15.2802C17.4498 13.4875 16.8021 11.4057 15.7172 9.71149ZM8.31266 1.53867C8.80059 1.73727 9.35219 1.96192 9.99801 1.91731C10.6354 1.96114 11.2023 1.74141 11.7039 1.54707C12.5815 1.20711 13.1817 0.974729 14.0286 1.91996L12.4395 5.00336H7.5677L6.1157 1.92774C6.94789 0.983245 7.47551 1.19785 8.31266 1.53867ZM7.27063 6.7927C7.03512 6.7927 6.84352 6.60164 6.84352 6.36676C6.84352 6.1359 7.0391 5.94082 7.27063 5.94082H12.7253C12.9568 5.94082 13.1523 6.1359 13.1523 6.36676C13.1523 6.60164 12.9608 6.7927 12.7253 6.7927H8.43805H7.27063ZM15.7812 17.768C15.2489 18.4196 14.4274 18.75 13.3395 18.75H6.65754C4.03488 18.75 3.48438 16.8627 3.48438 15.2795C3.48438 13.6829 4.09145 11.7429 5.06863 10.2167C6.08047 8.63645 7.30855 7.73016 8.43809 7.73016H11.5579C14.0628 7.73016 16.5123 12.0534 16.5123 15.2802C16.5123 16.3223 16.2595 17.1826 15.7812 17.768Z" fill="#fff" />
                      </svg>
                      <span>Earn</span></Link>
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
                        <li className="nav-item"><Link className="nav-link" href="/my-trade-history">My Trade History</Link></li>
                        <li className="nav-item"><Link className="nav-link" href="/transaction-history">Transaction History</Link></li>
                        <li className="nav-item"><Link className="nav-link" href="/earning-history">Earning History</Link></li>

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
                  {/* <div className="setting-btn mr-3" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Link href="#" onClick={() => handleNotificationMdl(true)}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.0201 2.90992C8.71007 2.90992 6.02007 5.59992 6.02007 8.90992V11.8C6.02007 12.41 5.76007 13.34 5.45007 13.86L4.30007 15.77C3.59007 16.96 4.08007 18.26 5.38007 18.26H18.7201C19.7701 18.26 20.4001 17.38 20.4001 16.66C20.4001 16.36 20.3201 16.06 20.1701 15.82L18.8301 13.58C18.4501 12.99 18.0201 11.96 18.0201 11.24V8.90992C18.0201 5.60992 15.3201 2.90992 12.0201 2.90992Z" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                        <path d="M15.02 19.0601C15.02 20.7101 13.67 22.0601 12.02 22.0601C11.2 22.0601 10.44 21.7201 9.90002 21.1801C9.36002 20.6401 9.02002 19.8801 9.02002 19.0601" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                      </svg>
                      {unreadCount > 0 && (
                        <span style={{
                          position: 'absolute',
                          top: '9px',
                          right: '10px',
                          width: '8px',
                          height: '8px',
                          backgroundColor: '#ea8d24',
                          borderRadius: '50%',
                        }}></span>
                      )}
                    </Link>
                  </div> */}
                  <div className="setting-btn d-none d-lg-block">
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
                          <li className="nav-item"><Link className="nav-link" href="/support">Help & Support</Link></li>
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

      <Modal show={showNotificationMdl} onHide={() => handleNotificationMdl(false)} centered className='notification-modal'>
        <Modal.Body>
          <div className="text-center mb-4">
            <h5 className="modal-title font-weight-bold">Notifications</h5>
          </div>

          <div className="notification-header-actions mb-4">
            <div className="d-flex align-items-center rounded notification-filter-container">
              <button type="button" onClick={() => handleTypeChange(0)} className={"btn btn-sm font-weight-bold px-4 notification-filter-btn " + (notificationType == 0 ? "active" : "inactive")}>All</button>
              <button type="button" onClick={() => handleTypeChange(1)} className={"btn btn-sm px-3 notification-filter-btn " + (notificationType == 1 ? "active" : "inactive")}>Read</button>
              <button type="button" onClick={() => handleTypeChange(2)} className={"btn btn-sm px-3 notification-filter-btn " + (notificationType == 2 ? "active" : "inactive")}>Unread</button>
            </div>
            <button className="btn btn-sm d-flex align-items-center mark-read-btn" onClick={() => markAllNotificationsRead()}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                <path d="M9 11L12 14L22 4" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 12V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Mark all as read
            </button>
          </div>

          <div className="notification-list">
            {notificationLoader ? (
              <div className="text-center p-5"><i className="fa fa-spin spinner-border text-orange"></i></div>
            ) : (
              <>
                {notificationData.length > 0 ? (
                  notificationData.map((item, index) => (
                    <div key={index} className={"notification-item p-3 mb-3 " + (item.isRead == 0 ? "unread" : "")} onClick={() => item.isRead == 0 && markNotificationRead(item._id)} style={{ cursor: item.isRead == 0 ? 'pointer' : 'default' }}>
                      <div className="notification-icon mr-4 flex-shrink-0">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M16 21V19C16 16.7909 14.2091 15 12 15H5C2.79086 15 1 16.7909 1 19V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M8.5 11C10.7091 11 12.5 9.20914 12.5 7C12.5 4.79086 10.7091 3 8.5 3C6.29086 3 4.5 4.79086 4.5 7C4.5 9.20914 6.29086 11 8.5 11Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M20 8V14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M23 11H17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div className="notification-content w-100">
                        <div className="d-flex justify-content-between align-items-start mb-1">
                          <p className="mb-0 font-14 text-white">{item.title}</p>
                          <small className="text-gray font-12">{dateconvert(item.createdOn)}</small>
                        </div>
                        <p className="mb-0 font-12 text-gray">
                          {item.message}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center p-5">
                    <p className="text-white">No notifications found</p>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="mt-4">
            <button className="btn-dark-orange w-100" onClick={() => handleNotificationMdl(false)}>
              Close
            </button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
