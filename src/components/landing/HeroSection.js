'use client'
import Image from 'next/image';
import React, { useEffect, useState, useRef, useContext } from 'react';
import Register from '../auth/Register';
import toast from 'react-hot-toast';
import { checkEmail } from '@/utils/comman';
import { ContextData } from "@/context/authcontext"
export function HeroSection() {
  const { authData } = useContext(ContextData)
  const totalSlides = 3;
  const [currentSlide, setCurrentSlide] = useState(0);
  const startY = useRef(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, []);

  // Swipe support
  const handleTouchStart = (e) => (startY.current = e.touches[0].clientY);
  const handleTouchEnd = (e) => {
    const endY = e.changedTouches[0].clientY;
    const diff = startY.current - endY;
    if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (['ArrowUp', 'ArrowRight'].includes(e.key)) nextSlide();
      if (['ArrowDown', 'ArrowLeft'].includes(e.key)) prevSlide();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const getCardClass = (index) => {
    if (index === currentSlide) return 'invest-card active';
    if (index === (currentSlide + 1) % totalSlides) return 'invest-card prev1';
    if (index === (currentSlide + 2) % totalSlides) return 'invest-card prev2';
    return 'invest-card hidden';
  };
  const [openMdlReg, setOpenMdlReg] = useState(false);
  const [regEmail, setRegEmail] = useState("");
  const handleRegModal = () => {
    if (!regEmail) {
      toast.error("Please enter your email");
      return;
    }
    if (!checkEmail(regEmail)) {
      toast.error("Invalid email");
      return;
    }
    setOpenMdlReg(true);
  };
  const [data, setData] = useState()
  const getdata = async () => {
    let response = await fetch(process.env.API_URL + "get-realtime-data", {
      method: 'GET',
      headers: { 'content-type': 'application/json' }
    });
    response = await response.json()
    setData(response.data)
  }
  useEffect(() => {
    getdata()
  }, [])
  return (
    <>
      <div className="hero">
        <div className="container">
          <div className="row">

            {/* LEFT SECTION */}
            <div className="col-lg-6">
              <div className="hero-content">
                <div className="section-title">
                  <h1 className="wow fadeInUp" data-cursor="-opaque">
                    <span>भारत का</span> Live & Transparent <span>Crypto</span> Exchange
                  </h1>
                  <p className="wow fadeInUp" data-wow-delay="0.2s">
                    India&apos;s leading crypto exchange that makes crypto buying-selling easiest and secure with transparent liquidity.
                  </p>
                </div>
                {!authData?.email ?
                  <div className="contact-box mb-2">
                    <div className="contact-email-box">
                      <input type="email" className="contact-email-input" placeholder="Enter your email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
                      <button className="register-btn" onClick={() => handleRegModal()}>
                        Register
                        <Image src="/assets/images/arrow.png" width={20} height={20} alt="Arrow Icon" />
                      </button>
                    </div>
                  </div>
                  : ''}
              </div>
            </div>

            {/* RIGHT SECTION (SLIDER) */}
            <div className='col-lg-5 ml-auto'>
              <div className="slider-container">
                <div
                  className="slider-wrapper"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >

                  {/* SLIDE 1 */}
                  <div className={getCardClass(0)}>
                    <div className="card-header">
                      <div className="header-icon">
                        <Image src="/assets/images/landing/invest.png" width={72} height={72} alt="Invest Icon" />
                      </div>
                      <h2>Invest</h2>
                    </div>

                    <div className="crypto-row">
                      <div className="crypto-item bitcoin">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/BTC.png" width={90} height={90} alt="Bitcoin Icon" />
                        </div>
                        <div className="crypto-name">Bitcoin</div>
                      </div>

                      <div className="crypto-item ethereum">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/USDT.png" width={90} height={90} alt="Tether Icon" />
                        </div>
                        <div className="crypto-name">Tether</div>
                      </div>

                      <div className="crypto-item solana">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/INR.png" width={90} height={90} alt="INR Icon" />
                        </div>
                        <div className="crypto-name">INR</div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 2 */}
                  <div className={getCardClass(1)}>
                    <div className="card-header">
                      <div className="header-icon">
                        <Image src="/assets/images/landing/invest.png" width={72} height={72} alt="Invest Icon" />
                      </div>
                      <h2>Invest</h2>
                    </div>

                    <div className="crypto-row">
                      <div className="crypto-item bitcoin">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/BTC.png" width={90} height={90} alt="Bitcoin Icon" />
                        </div>
                        <div className="crypto-name">Bitcoin</div>
                      </div>

                      <div className="crypto-item ethereum">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/USDT.png" width={90} height={90} alt="Tether Icon" />
                        </div>
                        <div className="crypto-name">Tether</div>
                      </div>

                      <div className="crypto-item solana">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/INR.png" width={90} height={90} alt="INR Icon" />
                        </div>
                        <div className="crypto-name">INR</div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 3 */}
                  <div className={getCardClass(2)}>
                    <div className="card-header">
                      <div className="header-icon">
                        <Image src="/assets/images/landing/invest.png" width={72} height={72} alt="Invest Icon" />
                      </div>
                      <h2>Invest</h2>
                    </div>

                    <div className="crypto-row">
                      <div className="crypto-item bitcoin">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/BTC.png" width={90} height={90} alt="Bitcoin Icon" />
                        </div>
                        <div className="crypto-name">Bitcoin</div>
                      </div>

                      <div className="crypto-item ethereum">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/USDT.png" width={90} height={90} alt="Tether Icon" />
                        </div>
                        <div className="crypto-name">Tether</div>
                      </div>

                      <div className="crypto-item solana">
                        <div className="crypto-icon">
                          <Image src="/assets/images/landing/INR.png" width={90} height={90} alt="INR Icon" />
                        </div>
                        <div className="crypto-name">INR</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="container">
        <div className='row justify-content-center align-items-center text-center gap-70 pt-55'>
          <div className='col-md-auto col-sm text-center'>
            <p className='text-grediant mb-0'>{data?.totalUser || 0}</p>
            <p className='infosubtext mb-0'>Happy Users</p>
          </div>

          <div className="col-md-auto d-flex mb-hide">
            <div className="line-gradient mx-4"></div>
          </div>

          <div className='col-md-auto col-sm text-center'>
            <p className='text-grediant mb-0'>{data?.totalSwap || 0}</p>
            <p className='infosubtext mb-0'>Quality Swapping</p>
          </div>

          <div className="col-md-auto d-flex mb-hide">
            <div className="line-gradient mx-4"></div>
          </div>

          <div className='col-md-auto col-sm text-center'>
            <p className='text-grediant mb-0'>{data?.sellPrice || 0}</p>
            <p className='infosubtext mb-0'>USDT Price</p>
          </div>
        </div>
      </div>
      <Register openMdl={openMdlReg} closeRegMdl={() => { setOpenMdlReg(false); setRegEmail('') }} details={{ email: regEmail }} />

    </>
  );
}
