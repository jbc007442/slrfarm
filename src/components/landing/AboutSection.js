import Image from 'next/image';

export function AboutSection() {
  return (
    <div className="hero1 ico_about_section">
      <div className="container">
        <div className="row section-row align-items-center m-auto justify-content-center">
          <div className="col-lg-5 wow fadeInUp" data-wow-delay="0.3s">
            <div>
              <h1 className="mb-5 text-light font-weight-bold wow fadeInUp" data-wow-delay="0.4s">
                <span>From </span>
                <span className="gradient-text">USDT</span> to <span className="gradient-text">INR</span> to your Bank in Minute
              </h1>
              <button className="btn-primary-grediant wow fadeInUp" data-wow-delay="0.6s">
                Register
              </button>
            </div>
          </div>
          <div className="col-lg-5 wow fadeInUp" data-wow-delay="0.7s">
            <div className="ico_about_image">
              <div className="ripple_shape wow fadeInUp" data-wow-delay="0.8s">
                <svg viewBox="0 0 501 455" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M500.5 227.5C500.5 352.824 388.618 454.5 250.5 454.5C112.382 454.5 0.5 352.824 0.5 227.5C0.5 102.176 112.382 0.5 250.5 0.5C388.618 0.5 500.5 102.176 500.5 227.5Z" stroke="url(#sro_paint0)"></path>
                  <path d="M463.5 247.5C463.5 361.81 368.15 454.5 250.5 454.5C132.85 454.5 37.5 361.81 37.5 247.5C37.5 133.19 132.85 40.5 250.5 40.5C368.15 40.5 463.5 133.19 463.5 247.5Z" stroke="url(#sro_paint1)"></path>
                  <path d="M425.5 268C425.5 371.031 347.12 454.5 250.5 454.5C153.88 454.5 75.5 371.031 75.5 268C75.5 164.969 153.88 81.5 250.5 81.5C347.12 81.5 425.5 164.969 425.5 268Z" stroke="url(#sro_paint2)"></path>
                  <path d="M379.5 268C379.5 343.97 321.715 405.5 250.5 405.5C179.285 405.5 121.5 343.97 121.5 268C121.5 192.03 179.285 130.5 250.5 130.5C321.715 130.5 379.5 192.03 379.5 268Z" stroke="url(#sro_paint3)"></path>
                  <defs>
                    <linearGradient id="sro_paint0" x1="250.5" y1="0" x2="250.5" y2="455" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#2A246D"></stop>
                      <stop offset="1" stopColor="#2A246D" stopOpacity="0"></stop>
                    </linearGradient>
                    <linearGradient id="sro_paint1" x1="250.5" y1="40" x2="250.5" y2="455" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#2A246D"></stop>
                      <stop offset="1" stopColor="#2A246D" stopOpacity="0"></stop>
                    </linearGradient>
                    <linearGradient id="sro_paint2" x1="250.5" y1="81" x2="250.5" y2="455" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#2A246D"></stop>
                      <stop offset="1" stopColor="#2A246D" stopOpacity="0"></stop>
                    </linearGradient>
                    <linearGradient id="sro_paint3" x1="250.5" y1="130" x2="250.5" y2="406" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#2A246D"></stop>
                      <stop offset="1" stopColor="#2A246D" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="coin_image text-center">
                <img src="/assets/images/landing/about_image.svg" alt="About Image" className="wow fadeInRight" data-wow-delay="0.9s" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}