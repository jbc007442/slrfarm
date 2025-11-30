
import Image from 'next/image';
export default function Wallet() {
  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
              <div className='col-md-12'>
                <p className='page-title'>Wallet Balances</p>
              </div>
          </div>
          <div className='row'>
              <div className='col-md-4 d-flex'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-12 d-flex align-items-center'>
                        <div className='card-icon-box box-primary'>
                          <Image src="/assets/images/rupees-icon.png" alt="rupees-icon" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32 <span><sub className='font-12'>INR</sub></span></p>
                           <p className='card-balance-label mb-0'>INR Balance</p>
                        </div>
                    </div>
                  </div>
                   <div className='row mt-3'>
                        <div className='col-md-6 pr-0'><button className='btn-dark-orange w-100'>Withdraw INR</button></div>
                        <div className='col-md-6'><button className='btn-dark-secondary w-100'>Deposit INR</button></div>
                    </div>
                </div>
              </div>
              <div className='col-md-4 d-flex'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-12 d-flex align-items-center'>
                        <div className='card-icon-box box-success'>
                          <Image src="/assets/images/doller-icon.png" alt="doller" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>290.53 <span><sub className='font-12'>USDT</sub></span></p>
                           <p className='card-balance-label mb-0'>USDT Balance</p>
                        </div>
                    </div>
                  </div>
                  <div className='row mt-3'>
                      <div className='col-md-6 pr-0'><button className='btn-dark-orange w-100'>Withdraw INR</button></div>
                      <div className='col-md-6'><button className='btn-dark-secondary w-100'>Deposit INR</button></div>
                  </div>
                </div>
              </div>
              <div className='col-md-4 d-flex'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-12 d-flex align-items-center'>
                        <div className='card-icon-box box-purple'>
                          <Image src="/assets/images/trade-icon.png" alt='trade icon' width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32 <span><sub className='font-12'>IFV</sub></span></p>
                           <p className='card-balance-label mb-0'>IFV Balance</p>
                        </div>
                    </div>
                  </div>
                  <div className='row mt-3'>
                      <div className='col-md-6 pr-0'><button className='btn-dark-orange w-100'>Withdraw INR</button></div>
                      <div className='col-md-6'><button className='btn-dark-secondary w-100'>Deposit INR</button></div>
                  </div>
                </div>
              </div>
              <div className='col-md-4 mt-4 d-flex'>
                <div className='card justify-content-center'>
                  <div className='row'>
                    <div className='col-md-12 d-flex align-items-center'>
                        <div className='card-icon-box box-primary'>
                          <Image src="/assets/images/rupees-icon.png" alt="rupees icon" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32<sup className='pl-3'><Image src={"/assets/images/wallet-info-icon.png"} alt="wallet ifon icon" width={14} height={14}/></sup></p>
                           <p className='card-balance-label mb-0'>Total Portfolio Value</p>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='col-md-4 mt-4 d-flex'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-12 d-flex align-items-center'>
                        <div className='card-icon-box box-success'>
                          <Image src="/assets/images/doller-icon.png" alt="doller icon" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>Whitelist Crypto Address<sup className='pl-3'><Image src={"/assets/images/wallet-info-icon.png"} alt="wallet icon" width={14} height={14}/></sup></p>
                           <p className='card-balance-label mb-0'>Add wallet address</p>
                        </div>
                    </div>
                  </div>
                  <div className='row mt-3'>
                      <div className='col-md-12'><button className='btn-dark-orange w-100'>Add Wallet Address</button></div>
                  </div>
                </div>
              </div>
              <div className='col-md-4 mt-4 d-flex'>
                <div className='card'>
                  <div className='row'>
                    <div className='col-md-12 d-flex align-items-center'>
                        <div className='card-icon-box box-purple'>
                          <Image src="/assets/images/trade-icon.png" alt="trade icon" width={24} height={24}/>
                        </div>
                        <div>
                           <p className='card-balance mb-0'>1712.32 <span>VLP</span></p>
                           <p className='card-balance-label mb-0'>IFV Balance</p>
                        </div>
                    </div>
                  </div>
                  <div className='row mt-3'>
                      <div className='col-md-6 pr-0'><button className='btn-outline-secondary w-100'>USDT: <span className='text-success'>₹94.09</span></button></div>
                      <div className='col-md-6'><button className='btn-outline-secondary  w-100'>IFV: <span className='text-success'>₹0.3579</span></button></div>
                  </div>
                </div>
              </div>
          </div>
          <div className='row mt-4'>
            <div className='col-md-12'>
                <div className='card'>
                    <div className="col-lg-12">
                        <ul className="nav nav-tabs tsm mb-4" role="tablist">
                            <li className="nav-item">
                                <a className={"nav-link cursor-pointer active"}  data-toggle="tab"><span>Withdraw History</span></a>
                            </li>
                            <li className="nav-item">
                                <a className={"nav-link cursor-pointer "} data-toggle="tab"><span>Deposit History</span></a>
                            </li>
                        </ul>
                        <div className="tab-content">
                          <div className={"tab-pane active"}>
                              <div className='row'>
                                <div className='col-md-7'>
                                    <ul className="nav nav-tabs wallet-tab tsm mb-4" role="tablist">
                                        <li className="nav-item">
                                            <a className={"nav-link cursor-pointer active"}  data-toggle="tab"><span>INR Deposit History</span></a>
                                        </li>
                                        <li className="nav-item">
                                            <a className={"nav-link cursor-pointer "} data-toggle="tab"><span>USDT Deposit History</span></a>
                                        </li>
                                        <li className="nav-item">
                                            <a className={"nav-link cursor-pointer "} data-toggle="tab"><span>IFV Deposit History</span></a>
                                        </li>
                                    </ul>
                                </div>
                              </div>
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
                                                    <td><div className='d-flex'><Image className='table-usdt-icon' alt='usdt icon' src="/assets/images/USDT-sm.png" width={20} height={20}/> 150</div></td>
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
                </div>
            </div>
          </div>
        </div>
      </div>
        
    </>
  );
}
