import Image from 'next/image';

export function FaqsSection() {
  const faqs = [
    {
      id: 'faq1',
      number: 1,
      title: 'What is cryptocurrency?',
      content: 'Cryptocurrency is nothing but a form of digital currency, which is designed to be anonymous and secure. It is associated with the internet, which uses cryptography - the process in which one converts data into an indecipherable code. It’s mainly used to track transfers and purchases. The first cryptocurrency ever created was Bitcoin (2009).',
    },
    {
      id: 'faq2',
      number: 2,
      title: 'Which cryptocurrency can I swap on Infliv exchange?',
      content: 'Currently you can Swap USD Tether(USDT) digital assets. USDT is the most popular and no.3 position stable crypto in the crypto market.',
    },
    {
      id: 'faq3',
      number: 3,
      title: 'Will Infliv exchange add more coins in the future?',
      content: 'Yes, we will add more cryptocurrencies in the near future.',
    },
    {
      id: 'faq4',
      number: 4,
      title: 'Can I trade on Infliv exchange without KYC submission?',
      content: 'No. In order to swap on Infliv exchange, you must first register and submit all the necessary KYC documents for verification.',
    },
    {
      id: 'faq5',
      number: 5,
      title: 'Can I have multiple accounts on Infliv exchange?',
      content: 'No. You can create only one account on Infliv exchange.',
    },
    {
      id: 'faq6',
      number: 6,
      title: 'What is the minimum trade amount?',
      content: 'You can Sell minimum 1 USDT anytime and as per your need you can Buy USDT in only ₹100.',
    },
    {
      id: 'faq7',
      number: 7,
      title: 'Can I deposit INR from a different bank, i.e., which is not verified in my Infliv account?',
      content: 'No, you cannot deposit from a different bank. You have to deposit money through the bank you have verified on your Infliv account. Should you go ahead and deposit money from a different bank, the amount will be refunded to you in 15 days.',
    },
    {
      id: 'faq8',
      number: 8,
      title: 'What is the swap fee on Infliv Exchange?',
      content: 'USDT Buy or Sell Swap fee is 0.59% including GST on Infliv exchange.',
    },
    {
      id: 'faq9',
      number: 9,
      title: 'How to withdraw funds from Infliv exchange to a Bank account?',
      content: 'Go to "IWallet" page and click the INR withdrawal button now enter the amount you want to withdraw, verify Pin and OTP then click "Submit". The Withdrawal amount will be sent to your bank account within minimum 3 to 24 working hours.',
    },
  ];

  return (
    <div className="our-faqs">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="faqs-content">
              <div className="section-title">
                <h3 className="wow fadeInUp">FAQs</h3>
                <h2 className="wow fadeInUp" data-wow-delay="0.2s" data-cursor="-opaque">
                  Find answers to the most common <br />
                  <span>questions</span> about our platform
                </h2>
              </div>
              <div>
                <Image src="/assets/images/faq.png" className="faqimg" alt="FAQ" width={500} height={500} />
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="faq-accordion" id="accordion">
                {faqs.map((item,index) => (
                    <div className="accordion-area wow fadeInUp mb-2" data-wow-delay={`${(index + 1) * 0.2}s`} key={item.id}>
                    <div className="accordion-card active">
                        <h2 className="accordion-header" id={`heading${item.number}`}>
                        <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapse${item.number}`}
                            aria-expanded="true"
                            aria-controls={`collapse${item.number}`}
                        >
                            <span className="number">{item.number}</span>
                            {item.title}
                        </button>
                        </h2>
                        <div
                        id={`collapse${item.number}`}
                        className="accordion-collapse collapse"
                        aria-labelledby={`heading${item.number}`}
                        data-bs-parent="#accordion"
                        >
                        <div className="accordion-body">
                            <p>{item.content}</p>
                        </div>
                        </div>
                    </div>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}