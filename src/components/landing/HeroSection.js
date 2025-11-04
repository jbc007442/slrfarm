
'use client'
import React, { useEffect, useState, useRef } from 'react';
export function HeroSection() {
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
  return (
    <div className="hero">
      <div className="container">
        <div className="row align-items-center">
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
              <div className="hero-btn wow fadeInUp" data-wow-delay="0.4s">
                <button className="btn-primary-grediant">
                   Get Started Today
                </button>
              </div>
              <div className="hero-company-slider"></div>
            </div>
          </div>
          <div className='col-lg-5 ml-auto'>
              <div className="slider-container">

      <div
        className="slider-wrapper"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Card 1 */}
        <div className={getCardClass(0)}>
          <div className="card-header">
            <div className="header-icon">📈</div>
            <h2>Invest</h2>
          </div>
          <div className="crypto-row">
            <div className="crypto-item bitcoin">
              <div className="crypto-icon">₿</div>
              <div className="crypto-name">Bitcoin</div>
            </div>
            <div className="crypto-item ethereum">
              <div className="crypto-icon">◆</div>
              <div className="crypto-name">Ethereum</div>
            </div>
            <div className="crypto-item solana">
              <div className="crypto-icon">◎</div>
              <div className="crypto-name">Solana</div>
            </div>
          </div>
        </div>

        {/* Card 2 — (customize content later) */}
        <div className={getCardClass(1)}>
          <div className="card-header">
            <div className="header-icon">💰</div>
            <h2>Trade</h2>
          </div>
          <div className="crypto-row">
            <div className="crypto-item bitcoin">
              <div className="crypto-icon">₿</div>
              <div className="crypto-name">Buy BTC</div>
            </div>
            <div className="crypto-item ethereum">
              <div className="crypto-icon">◆</div>
              <div className="crypto-name">Buy ETH</div>
            </div>
            <div className="crypto-item solana">
              <div className="crypto-icon">◎</div>
              <div className="crypto-name">Buy SOL</div>
            </div>
          </div>
        </div>

        {/* Card 3 — (customize freely) */}
        <div className={getCardClass(2)}>
          <div className="card-header">
            <div className="header-icon">🚀</div>
            <h2>Grow</h2>
          </div>
          <div className="crypto-row">
            <div className="crypto-item bitcoin">
              <div className="crypto-icon">₿</div>
              <div className="crypto-name">Earn Rewards</div>
            </div>
            <div className="crypto-item ethereum">
              <div className="crypto-icon">◆</div>
              <div className="crypto-name">Stake ETH</div>
            </div>
            <div className="crypto-item solana">
              <div className="crypto-icon">◎</div>
              <div className="crypto-name">Hold SOL</div>
            </div>
          </div>
        </div>
      </div>

    </div>
          </div>
        </div>
      </div>
    </div>
  );
}