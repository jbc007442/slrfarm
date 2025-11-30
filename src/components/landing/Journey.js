import Image from "next/image";

export function Journey() {
  return (
    <div className="container custom-section">
        <div className="startjourney">
          <div className="row text-center wow fadeInUp" data-wow-delay="0.3s">
             <div className="col-md-12 journey-box">
               <div>
                  <p className='journey-title'>Start Your Crypto Journey Today</p>
                  <p className='journey-des'>Join India’s most transparent and secure crypto exchange. Buy, sell, and earn rewards all in one trusted platform.</p>
                  <button className="startedbtn">Get started <Image alt="arrow" width={20} height={20} src="/assets/images/arrow.png"/></button>
               </div>
               <div className="journey-filter"></div>
             </div>
          </div>
        </div>
      </div>
  );
}