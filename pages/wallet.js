import { useState,useContext, useEffect} from "react"
import { toast,Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import copy from 'copy-text-to-clipboard';
import UsdtDepositHistory from "@/components/user/deposit/UsdtDepositHistory";
import IfvDepositHistory from "@/components/user/deposit/IfvDepositHistory";
import IfvWithdrawHistory from "@/components/user/withdraw/IfvWithdrawHistory";
import UsdtWithdrawHistory from "@/components/user/withdraw/UsdtWithdrawHistory";
import WithdrawRequest from "@/components/user/withdraw/WithdrawRequest";
import InrDepositHistory from "@/components/user/deposit/InrDepositHistory";
import InrWithdrawHistory from "@/components/user/withdraw/InrWithdrawHistory";
import InrWithdrawRequest from "@/components/user/withdraw/InrWithdrawRequest";
import { getAuth } from "@/utils/comman";

export default function Wallet() {
    const {setPageLoader,setIsLogout,authData} = useContext(ContextData)
    const [showMdl,setShowMdl] = useState(false)
    const [tabType,setTabType] = useState(0)
    const [fdType,setFdType] = useState(0)
    const [inrDepMdl,setInrDepMdl] = useState(false)
    const [aknDepMdl,setAknDepMdl] = useState(false)
    const [depCoin,setDepCoin] = useState()
    const [inrDepData,setInrDepData] = useState({modeOfPayment:'',amount:0,utr_transactionId:'',transactionOn:''})
    const [akApp,setAkApp] = useState(false)
    const [walletData,setWalletData] = useState()
    const [whiteAddressList,setWhiteAddressList] = useState([])
    const getWalletData = async() =>{
        let authTkn = getAuth()
        let response = await fetch(`${process.env.API_URL}get-wallet-data`,{
            method:"POST",
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body: JSON.stringify({
                a:1
            })
          })
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                toast.error(response.message)
            }
        }else{
            setPageLoader(false)
            response = await response.json()
            setWalletData({depositPrimaryAdd:response?.data?.depositPrimaryAdd})
            
        }
    }
    useEffect(()=>{
        getWalletData()
        get_inr_with_history()
    },[])
    const getWhiteListAddress = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-whitelist-address", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			a:1
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setWhiteAddressList(response.data)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	}
    useEffect(()=>{
        getWhiteListAddress()
    },[])
    const copyAddress = () =>{
        copy(process.env.MOTHER_WALLET)
        toast.success("Address copied")
    }
    const [getInrDeplist,setGetInrDeplist] = useState(false)
    const get_inr_dep_history = async() =>{
        setGetInrDeplist(true)
        setTimeout(()=>{
            setGetInrDeplist(false)
        },[1000])
    }
    const [getUsdtDeplist,setGetUsdtDeplist] = useState(false)
    const get_usdt_dep_history = async() =>{
        setGetUsdtDeplist(true)
        setTimeout(()=>{
            setGetUsdtDeplist(false)
        },[1000])
    }
    const [getIfvDeplist,setGetIfvDeplist] = useState(false)
    const get_ifv_dep_history = async() =>{
        setGetIfvDeplist(true)
        setTimeout(()=>{
            setGetIfvDeplist(false)
        },[1000])
    }
    const [getIfvWithlist,setGetIfvWithlist] = useState(false)
    const get_ifv_with_history = async() =>{
        setGetIfvWithlist(true)
        setTimeout(()=>{
            setGetIfvWithlist(false)
        },[1000])
    }
    const [getUsdtWithlist,setGetUsdtWithlist] = useState(false)
    const get_usdt_with_history = async() =>{
        setGetUsdtWithlist(true)
        setTimeout(()=>{
            setGetUsdtWithlist(false)
        },[1000])
    }
    const [getInrWithlist,setGetInrWithlist] = useState(false)
    const get_inr_with_history = async() =>{
        setGetInrWithlist(true)
        setTimeout(()=>{
            setGetInrWithlist(false)
        },[1000])
    }
    const [withPinSt,setWithPinSt] = useState(false)
    useEffect(()=>{
        if(authData?.isSetWithPin){
            setWithPinSt(authData?.isSetWithPin)
        }else{
            setWithPinSt(false)
        }
    },[authData])
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">Wallet Balances</h3>
				</div>
				<div className="row">
                    <div className="col-xl-3">
						<div className="card">
                            <div className="card-body pt-2 mt-3">
                                <div className="row">
                                    <h4 className="mb-3">Total Portfolio Value <i className="ml-11 fa fa-info-circle"></i></h4>
                                    <h5>₹{authData?.balance.INR}</h5>
                                </div>
                            </div>
						</div>
					</div>
                    <div className="col-xl-4">
						<div className="card">
                            <div className="card-body pt-2 mt-3">
                                <div className="row">
                                    <h4 className="mb-3">Whitelist Crypto Address <i className="ml-11 fa fa-info-circle"></i></h4>                                    
                                </div>
                                <div><a href="/profile"><button className="btn btn-sm btn-success col-md-8 mr-auto">Add Wallet Address</button></a></div>
                            </div>
						</div>
					</div>
				</div>
                <div className="row">
                    <div className="col-xl-4">
						<div className="card">
                            <div className="card-body pt-2 mt-3">
                                <div className="row">
                                    <h4 className="mb-3"><i className="fa fa-wallet mr-2"></i>INR Balance <span className="float-end">₹{authData?.balance.INR}</span></h4>
                                </div>
                                <div className="col-md-12  text-center">
                                    <InrWithdrawRequest isWithPinSet={withPinSt} refreshWithHis = {()=>get_inr_with_history()}/>
                                    <button className="btn btn-sm btn-success ml-11" onClick={()=>{setDepCoin('INR');setInrDepMdl(true);(!akApp ? setAknDepMdl(true) : '')}}>Deposit INR</button>
                                </div>
                            </div>
						</div>
					</div>
                    <div className="col-xl-4">
						<div className="card">
                            <div className="card-body pt-2 mt-3">
                                <div className="row">
                                    <h4 className="mb-3"><i className="fa fa-wallet mr-2"></i>USDT Balance <span className="float-end">{authData?.balance.USDT} USDT</span></h4>
                                </div>
                                <div className="col-md-12  text-center">
                                    <WithdrawRequest whiteAddressList={whiteAddressList} isWithPinSet={withPinSt} refreshWithHis = {()=>get_usdt_with_history()} tokenType="1"/>
                                    <button className="btn btn-sm btn-success ml-11" onClick={()=>{setDepCoin('USDT');setShowMdl(true)}}>Deposit USDT</button>
                                </div>
                            </div>
						</div>
					</div>
                    <div className="col-xl-4">
						<div className="card">
                            <div className="card-body pt-2 mt-3">
                                <div className="row">
                                    <h4 className="mb-3"><i className="fa fa-wallet mr-2"></i>IFV Balance <span className="float-end">{authData?.balance.IFV} IFV</span></h4>
                                </div>
                                <div className="col-md-12  text-center">
                                <WithdrawRequest whiteAddressList={whiteAddressList} isWithPinSet={withPinSt} refreshWithHis = {()=>get_ifv_with_history()} tokenType="0"/>
                                    <button className="btn btn-sm btn-success ml-11" onClick={()=>{setDepCoin('IFV');setShowMdl(true)}}>Deposit IFV</button>
                                </div>
                            </div>
						</div>
					</div>
                </div>
                <div className="col-md-12">
                    <div className="card">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="fribox">
                                        <div className="col-md-12">
                                            <div className="row pb-4">
                                                <div className={"col-md-2 fdboxtab ml-auto "+(fdType== 0 ? 'fdboxtab-active' : '')+" mr-2"} onClick={()=>{setFdType(0);setTabType(0);get_inr_with_history()}}>
                                                    <div><span>Withdraw History</span></div>
                                                </div>
                                                <div className={"col-md-2 fdboxtab  "+(fdType == 1 ? 'fdboxtab-active' : '')+" mr-auto ml-2"} onClick={()=>{setFdType(1);setTabType(0);get_inr_dep_history()}}>
                                                    <div><span>Deposit History</span></div>
                                                </div>
                                            </div>
                                        </div>
                                        {fdType == 0 ?
                                            <div className="col-lg-12">
                                                <ul className="nav nav-tabs" role="tablist">
                                                    <li className="nav-item">
                                                        <a className={"nav-link cursor-pointer "+(tabType == 0 ? 'active' : '')} onClick={()=>{setTabType(0);get_inr_with_history()}} data-toggle="tab"><span className="text-black">INR Withdraw History</span></a>
                                                    </li>
                                                    <li className="nav-item">
                                                        <a className={"nav-link cursor-pointer "+(tabType == 1 ? 'active' : '')} onClick={()=>{setTabType(1);get_usdt_with_history()}} data-toggle="tab"><span className="text-black">USDT Withdraw History</span></a>
                                                    </li>
                                                    <li className="nav-item">
                                                        <a className={"nav-link cursor-pointer "+(tabType == 2 ? 'active' : '')} onClick={()=>{setTabType(2);get_ifv_with_history()}} data-toggle="tab"><span className="text-black">IFV Withdraw History</span></a>
                                                    </li>
                                                </ul>
                                                <div className="tab-content">
                                                <div className={"container-fluid  mb-4 tab-pane"+(tabType == 0 ? 'active' : '')}>
                                                        <InrWithdrawHistory getInrWithlist={getInrWithlist}/>
                                                    </div>
                                                    <div className={"container-fluid  mb-4 tab-pane"+(tabType == 1 ? 'active' : '')}>
                                                        <UsdtWithdrawHistory getUsdtWithlist={getUsdtWithlist}/>
                                                    </div>
                                                    <div className={"container-fluid  mb-4 tab-pane"+(tabType == 2 ? 'active' : '')}>
                                                        <IfvWithdrawHistory getIfvWithlist={getIfvWithlist}/>
                                                    </div>
                                                </div>
                                            </div>
                                        : 
                                            <div className="col-lg-12">
                                                <ul className="nav nav-tabs" role="tablist">
                                                    <li className="nav-item">
                                                        <a className={"nav-link cursor-pointer "+(tabType == 0 ? 'active' : '')} onClick={()=>{setTabType(0);get_inr_dep_history()}} data-toggle="tab"><span className="text-black">INR Deposit History</span></a>
                                                    </li>
                                                    <li className="nav-item">
                                                        <a className={"nav-link cursor-pointer "+(tabType == 1 ? 'active' : '')} onClick={()=>{setTabType(1);get_usdt_dep_history()}} data-toggle="tab"><span className="text-black">USDT Deposit History</span></a>
                                                    </li>
                                                    <li className="nav-item">
                                                        <a className={"nav-link cursor-pointer "+(tabType == 2 ? 'active' : '')} onClick={()=>{setTabType(2);get_ifv_dep_history()}} data-toggle="tab"><span className="text-black">IFV Deposit History</span></a>
                                                    </li>
                                                </ul>
                                                <div className="tab-content">
                                                <div className={"container-fluid  mb-4 tab-pane"+(tabType == 0 ? 'active' : '')}>
                                                        <InrDepositHistory getInrDeplist={getInrDeplist}/>
                                                    </div>
                                                    <div className={"container-fluid  mb-4 tab-pane"+(tabType == 1 ? 'active' : '')}>
                                                        <UsdtDepositHistory getUsdtDeplist={getUsdtDeplist}/>
                                                    </div>
                                                    <div className={"container-fluid  mb-4 tab-pane"+(tabType == 2 ? 'active' : '')}>
                                                        <IfvDepositHistory getIfvDeplist={getIfvDeplist}/>
                                                    </div>
                                                </div>
                                            </div>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
			</div>
		</div>
        <Modal show={showMdl} size="xl" centered onHide={()=>setShowMdl(false)}>
			<Modal.Header closeButton>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50 text-primary">BEP20</h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
				<div className="row">
					<div className="col-md-12">
                        <p className="mb-1 deposit-warning">
                            <span className="text-warning">
                            Please ensure to select Binance Smart Chain (BEP20) network at your whitelisted {process.env.MOTHER_WALLET.substr(0,8)+'.....'+process.env.MOTHER_WALLET.substr(-6)} deposit wallet address.
                            </span>
				     	</p>
					</div>
                    <div className="col-md-12 mt-2">
                        <label className="text-black">DESTINATION ADDRESS</label>
                        <span className="form-control d-flex w-100 align-items-center"><span className="dep-padd text-success">{process.env.MOTHER_WALLET}</span><span className="dep-cpy"><i className="fa fa-copy cursor-pointer text-success" onClick={()=>copyAddress()}></i></span></span>
                    </div>
                    <div className="col-md-12 mt-2">
                        <label>CONFIRMATION</label>
                        <p className="text-black mb-0">30 network confirmation(s)</p>
                    </div>
                    <div className="col-md-12 mt-3">
                        <h6 className="text-danger"><i className="fa fa-info-circle"></i> Disclaimer </h6>
                        <ul className="text-black">
                            <li>• Please ensure to select <b>Binance Smart Chain (BEP20)</b> network at your whitelisted <b>{walletData?.depositPrimaryAdd ? walletData?.depositPrimaryAdd?.substr(0,8)+'.....'+walletData?.depositPrimaryAdd?.substr(-6) : ''}</b> deposit wallet address</li>
                            <li>• If you don't <b>Deposit from</b> the whitelisted address to <b>{process.env.MOTHER_WALLET.substr(0,8)+'.....'+process.env.MOTHER_WALLET.substr(-6)}</b>, the deposit may not be recognized.</li>
                            <li>• Send only using the  <b>Binance Smart Chain (BEP20)</b> network. Using any other network will result in loss of funds.</li>
                            <li>• Deposit only <b>{depCoin}</b> to this deposit address. Depositing any other asset will result in a loss of funds.</li>
                        </ul>
                    </div>
				</div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
			</Modal.Footer>
        </Modal>
        <Modal show={inrDepMdl} size="xl" centered onHide={()=>setInrDepMdl(false)}>
			<Modal.Header closeButton>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50 text-primary">Standard Deposits</h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
				<div className={"row "+(aknDepMdl ? 'op2' : '')}>
					<div className="col-md-6">
                        <p class="mb-1 deposit-warning"><span class="text-warning font-12"><i class="fa fa-bullhorn"></i> Please deposit funds only from your own account. Third party deposits will be rejected and refunded back after 15 days.</span></p>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">MODE OF PAYMENT</label>
                            <select className="form-control" value={inrDepData.modeOfPayment} onChange={(e)=>setInrDepData({...inrDepData,modeOfPayment:e.target.value})}>
                                <option value="IMPS">IMPS</option>
                                <option value="NEFT">NEFT</option>
                                <option value="RTGS">RTGS</option>
                            </select>
                        </div>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">TRANSFERRED FROM BANK ACCOUNT</label>
                            <input type="text" readOnly className="form-control"/>
                        </div>
                        <p>Once you make the payment to the payee details mentioned above, fill the below form with the correct details to complete the deposit process.</p>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">AMOUNT DEPOSITED</label>
                            <input type="text" readOnly className="form-control" placeholder="Enter Deposited Amount"/>
                        </div>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">UTR / TRANSACTION ID</label>
                            <input type="text" readOnly className="form-control" placeholder="Enter Utr / Transaction Id"/>
                        </div>
                        <div className="form-group mt-3">
                            <label className="mb-1 text-black">TRANSACTION DATE</label>
                            <input type="date" className="form-control"/>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <p className="mb-2 text-info">PAY TO</p>
                        <div className="paybox">
                            <div>
                                <label>Beneficiary Name</label>
                                <p className="text-black font-w600 mb-2">INFLIV TECHNOLOGY PRIVATE LIMITED</p>
                            </div>
                            <div>
                                <label>Bank Name</label>
                                <p className="text-black font-w600 mb-2">STATE BANK OF INDIA</p>
                            </div>
                            <div>
                                <label>Account Number</label>
                                <p className="text-black font-w600 mb-2">20521410369</p>
                            </div>
                            <div>
                                <label>IFSC Code</label>
                                <p className="text-black font-w600 mb-2">SBIN0005721</p>
                            </div>
                            <div>
                                <label>Account Type</label>
                                <p className="text-black font-w600 mb-2">Current Account</p>
                            </div>
                        </div>
                        <div className="form-group mb-2">
							<div className="form-check custom-checkbox mt-3 checkbox-info">
								<input type="checkbox" checked={true}  class="form-check-input"  id="customCheckBox3" required/>
								<label className="form-check-label cursor-pointer" for="customCheckBox3">I have transferred funds from my own account held in my name and verified on Infliv. These funds have been acquired by me through legitimate sources.</label>
							</div>
						</div>
                        <div className="col-md-8 m-auto">
                            <button className="btn btn-success btn-sm btn-block">Submit</button>
                        </div>
                        <p className="mt-2">Please submit the exact amount, and the Transaction ID from the bank statement to complete the deposit process.</p>
                        <p className="alert alert-info pt-2 pb-2">Add your Infliv registered phone no in transaction remarks for faster verification.</p>
                    </div>
				</div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
			</Modal.Footer>
        </Modal>
        <Modal show={aknDepMdl} centered>
			<Modal.Body className="pb-1 pt-3">
				<div className="row">
					<div className="col-md-12 text-center">
                        <div class="mb-5 mt-5">
                            <span className="wardi"><i class="fa-exclamation-triangle fas text-black font-23"></i></span>
                        </div>
                        <h3>Do not pay via UPI for this deposit</h3>
                        <p className="font-17 mt-3">Please deposit funds only via NEFT, RTGS or IMPS. DO NOT use UPI apps such as GooglePay, PhonePe, Paytm, BHIM, etc.</p>
                        <p className="font-17 mt-3">Note: UPI deposits will be rejected and refunded within 15 days.  Infliv will not be responsible for any loss of funds sent via UPI.</p>
                    </div>
                    <div className="col-md-8 m-auto mb-3">
                        <button className="btn btn-success btn-sm btn-block" onClick={()=>{setAknDepMdl(false);setAkApp(true)}}>I ACKNOWLEDGE THIS</button>
                    </div>
				</div>
			</Modal.Body>
        </Modal>
        </>	 
    )
}