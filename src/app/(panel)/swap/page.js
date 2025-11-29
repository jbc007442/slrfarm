
import { HeroSection } from '@/components/landing/HeroSection';
import { StartSection } from '@/components/landing/StartSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { CommunityReward } from '@/components/landing/CommunityReward';
import { FaqsSection } from '@/components/landing/FaqsSection';
import { Journey } from '@/components/landing/Journey';
import Image from 'next/image';

export default function Home() {
 
  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
              <div className='col-md-12'>
                <p className='page-title'>Dashboard</p>
              </div>
          </div>
          <div className='row'>
              <div className='col-md-4'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-7 d-flex align-items-center'>
                        <div className='card-icon-box box-primary'>
                          <Image src="/assets/images/rupees-icon.png" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32 <span>INR</span></p>
                           <p className='card-balance-label mb-0'>INR Balance</p>
                        </div>
                    </div>
                    <div className='col-md-5 text-right'>
                        <button className='btn-green mb-2'>Deposit</button>
                        <button className='btn-red'>Withdrawal</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-4'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-7 d-flex align-items-center'>
                        <div className='card-icon-box box-success'>
                          <Image src="/assets/images/doller-icon.png" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>290.53 <span>USDT</span></p>
                           <p className='card-balance-label mb-0'>USDT Balance</p>
                        </div>
                    </div>
                    <div className='col-md-5 text-right'>
                        <button className='btn-green mb-2'>Deposit</button>
                        <button className='btn-red'>Withdrawal</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-4'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-7 d-flex align-items-center'>
                        <div className='card-icon-box box-info'>
                          <Image src="/assets/images/ifv-icon.png" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32 <span>IFV</span></p>
                           <p className='card-balance-label mb-0'>IFV Balance</p>
                        </div>
                    </div>
                    <div className='col-md-5 text-right'>
                        <button className='btn-green mb-2'>Deposit</button>
                        <button className='btn-red'>Withdrawal</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-4 mt-4'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-7 d-flex align-items-center'>
                        <div className='card-icon-box box-pink'>
                          <Image src="/assets/images/gift-icon.png" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32 <span>IFV</span></p>
                           <p className='card-balance-label mb-0'>Promo Balance</p>
                        </div>
                    </div>
                    <div className='col-md-5 text-right'>
                        <p className='mb-2 text-white text-18'>Refer and Earn</p>
                        <p className='mb-0 text-14 text-primary'>Copy Link <i className='fa fa-copy'></i></p>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-4 mt-4'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-7 d-flex align-items-center'>
                        <div className='card-icon-box box-orange'>
                          <Image src="/assets/images/trade-icon.png" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32 <span>LP</span></p>
                           <p className='card-balance-label mb-0'>LP Balance</p>
                        </div>
                    </div>
                    <div className='col-md-5 text-right'>
                        <p className='mb-1'><span className='text-success font-12'>APR <i className='fa fa-info-circle'></i></span></p>
                        <p className='mb-0 text-20 text-success'>34.15%</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-4 mt-4'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-7 d-flex align-items-center'>
                        <div className='card-icon-box box-orange'>
                          <Image src="/assets/images/trade-icon.png" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32 <span>VLP</span></p>
                           <p className='card-balance-label mb-0'>VLP Balance</p>
                        </div>
                    </div>
                    <div className='col-md-5 text-right'>
                        <p className='mb-1'><span className='text-success font-12'>APR <i className='fa fa-info-circle'></i></span></p>
                        <p className='mb-0 text-20 text-success'>34.15%</p>
                    </div>
                  </div>
                </div>
              </div>
          </div>
          <div className='row mt-4'>
            <div className='col-md-8'>
                <div className='card'>
                    <div className="col-lg-12">
                        <ul className="nav nav-tabs tsm mb-4" role="tablist">
                            <li className="nav-item">
                                <a className={"nav-link cursor-pointer active"}  data-toggle="tab"><span>Market Trades History</span></a>
                            </li>
                            <li className="nav-item">
                                <a className={"nav-link cursor-pointer "} data-toggle="tab"><span>My Trades History</span></a>
                            </li>
                        </ul>
                        <div className="tab-content">
                          <div className={"tab-pane active"}>
                              <div className='table-box'>
                                  <table className='table'>
                                    <thead>
                                        <tr>
                                          <th>Date</th>
                                          <th>Price</th>
                                          <th>Volume</th>
                                          <th>Order</th>
                                          <th>State</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                       <tr> 
                                          <td>4:39 pm</td>
                                          <td><div className='d-flex'><p className='table-rupees-icon mb-0'>₹</p> 90.68</div></td>
                                          <td><div className='d-flex'><Image className='table-usdt-icon' src="/assets/images/USDT-sm.png" width={20} height={20}/> 150</div></td>
                                          <td>
                                            <div><span className='badge badge-success'>Buy</span></div>
                                          </td>
                                          <td>Chhattisgarh</td>
                                       </tr>
                                    </tbody>
                                  </table>
                              </div>
                          </div>
                        </div>
                      </div>
                </div>
            </div>
            <div className='col-md-4'>
                <div className='card'>
                  
                </div>
            </div>
          </div>
        </div>
      </div>
        
    </>
  );
}
