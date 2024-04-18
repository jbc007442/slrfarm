import { useState,useContext, useEffect} from "react"
import { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import Link from "next/link";
export default function Wallet() {
    const {setPageLoader,setIsLogout,authData} = useContext(ContextData)
    const [showMdl,setShowMdl] = useState(false)
    useEffect(()=>{
        setPageLoader(false)
    },[])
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
                                <div><button className="btn btn-sm btn-success col-md-8 mr-auto">Add Wallet Address</button></div>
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
                                    <button className="btn btn-sm btn-light">Withdraw INR</button>
                                    <button className="btn btn-sm btn-success ml-11" onClick={()=>setShowMdl(true)}>Deposit INR</button>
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
                                    <button className="btn btn-sm btn-light">Withdraw USDT</button>
                                    <button className="btn btn-sm btn-success ml-11">Deposit USDT</button>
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
                                    <button className="btn btn-sm btn-light">Withdraw IFV</button>
                                    <button className="btn btn-sm btn-success ml-11">Deposit IFV</button>
                                </div>
                            </div>
						</div>
					</div>
                </div>
			</div>
		</div>
        <Modal show={showMdl} size="lg" centered>
			<Modal.Header>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50">BEP20</h6>
			    </div>
			</Modal.Header>
			<Modal.Body className="pb-1 pt-3">
				<div className="row">
					<div className="col-md-12">
                        <p className="mb-1 deposit-warning">
                            <span className="text-warning">
                            Please ensure to select Binance Smart Chain (BEP20) network at your whitelisted 0x86adc3....073912 deposit wallet address.
                            </span>
				     	</p>
					</div>
                    <div className="col-md-12">
                        <label>DESTINATION ADDRESS</label>
                        <span className="form-control d-flex w-100 align-items-center"><span className="dep-padd">0x84510b8070724876306e33FeAa61FA0beb898D4D</span><span className="dep-cpy"><i className="fa fa-copy"></i></span></span>
                    </div>
				</div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
			</Modal.Footer>
        </Modal>
        </>	 
    )
}