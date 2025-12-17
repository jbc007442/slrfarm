import Image from 'next/image';

export function StartSection() {
  return (
      <div className="container custom-section">
        <div className="row align-items-center justify-content-center">
          <div className="text-center wow fadeInUp" data-wow-delay="0.3s">
             <p className='maintitle'>How To Start In <span> 3 Steps</span></p>
             <p className='subtitle'>At InflivExchange, we are committed to providing our users with a platform that is not only advanced and user-friendly but also secure and reliable. Here’s a closer look at the core features that make InflivExchange stand out in the crowded landscape of cryptocurrency exchanges:</p>
          </div>
        </div>
        <div className='row'>
            <div className='col-md-4 d-flex mb-2'>
                <div className='howtostartbox'>
                  <div className='row'>
                      <div className='col-md-6 col-6'>
                          <div className='start-countbox'><Image alt="list" src="/assets/images/landing/list.png" width={36} height={40}/></div>
                      </div>
                      <div className='col-md-6 col-6'>
                          <div className='start-number'><span>01</span></div>
                      </div>
                  </div>
                  <div className='row'>
                    <div className='col-md-12'>
                        <p className='start-heading'>Register</p>
                        <p className='start-des mb-0'>Lets begin start by simply clicking "Register" button look in the top right corner of the header, Fill in your basic information such as your full name, email address phone number and set a strong password. make sure to use accurate information for a smooth verification process, then click next to verify received OTP, Congratulations you have successfully registered.</p>
                    </div>
                  </div>
                  <div className='startbox-layer'></div>
                </div>
            </div>
            <div className='col-md-4 d-flex mb-2'>
              <div className='howtostartbox'>
                <div className='row'>
                    <div className='col-md-6 col-6'>
                        <div className='start-countbox'><Image alt="id-verification" src="/assets/images/landing/id-verification.png" width={40} height={40}/></div>
                    </div>
                    <div className='col-md-6 col-6'>
                        <div className='start-number'><span>02</span></div>
                    </div>
                </div>
                <div className='row'>
                  <div className='col-md-12'>
                      <p className='start-heading'>ID Verification (KYC Process)</p>
                      <p className='start-des mb-0'>Once your account is activated, you will need to complete the Know Your Customer (KYC) process. This is an important step to verify your identity and ensure the security of your transaction. Here your account (KYC) will be authenticated immediately, you just need an Aadhar number, PAN number and a live Selfie to be verified. all this may take you 5-10 minutes.</p>
                  </div>
                </div>
                <div className='startbox-layer'></div>
              </div>
            </div>
            <div className='col-md-4 d-flex'>
              <div className='howtostartbox'>
                <div className='row'>
                    <div className='col-md-6 col-6'>
                        <div className='start-countbox'><Image alt="deposit" src="/assets/images/landing/deposit.png" width={40.02} height={32.01}/></div>
                    </div>
                    <div className='col-md-6 col-6'>
                        <div className='start-number'><span>03</span></div>
                    </div>
                </div>
                <div className='row'>
                  <div className='col-md-12'>
                      <p className='start-heading'>Deposit & Trade</p>
                      <p className='start-des mb-0'>Before deposit funds to your wallet you need to verify your bank account once it done now your account ready to deposit and trade, Navigate to the deposit section of your account wallet, select your preferred method of deposit INR or USDT, after deposit you feel ready, go to the swap and buy sell USDT smoothly like never before in indian crypto ecosystem.</p>
                  </div>
                </div>
                <div className='startbox-layer'></div>
              </div>
            </div>
        </div>
      </div>
  );
}