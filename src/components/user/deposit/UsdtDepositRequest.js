"use client";
import { useState, useContext } from "react";
import { ContextData } from "@/context/authcontext";
import Modal from "react-bootstrap/Modal";
import Image from "next/image";
import copy from "copy-text-to-clipboard";
import toast from "react-hot-toast";
import Link from 'next/link'

const UsdtDepositRequest = (props) => {
  const { authData } = useContext(ContextData);
  const [showMdl, setShowMdl] = useState(false)
  const copyAddress = () => {
    copy(process.env.MOTHER_WALLET)
    toast.success("Address copied")
  }


  return (
    <>
      {props?.type === 1 ? <button className="btn-green" disabled={!props?.isDeposit} onClick={() => { setShowMdl(props?.isDeposit ? true : false) }}>
        Deposit
      </button> : <button className="btn-dark-secondary w-100" disabled={!props?.isDeposit} onClick={() => { setShowMdl(props?.isDeposit ? true : false) }}>Deposit USDT</button>}

      <Modal show={showMdl} className="cusmdl" centered backdrop="static" onHide={() => setShowMdl(false)}>
        <Modal.Header closeButton>
          <div className="text-center">
            <h5 className="mb-0 text-black-50">{authData?.kycStatus != 1 ? <span className="text-warning"><i className="fa fa-info-circle"></i> Complete Your KYC first <a href="/kyc"><b className="text-warning">Click Here</b></a></span> : "BEP20"}</h5>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className={"col-md-12 "}>
            {authData?.kycStatus != 1 ?
              <div className="withoverlay"></div>
              : ''}
            <div className={"row " + (authData?.kycStatus != 1 ? "withopecity" : "")}>
              <div className="col-md-12">
                <p className="mb-1 deposit-warning">
                  {/* <span className="deposit-warning-info"><Image src="/assets/images/info-icon.png" alt="info" width={20} height={23}/></span> */}
                  <span>
                    {props?.walletData?.depositPrimaryAdd != '' ? <>Please ensure to select Binance Smart Chain (BEP20) network at your whitelisted <span className="text-success">{props?.walletData?.depositPrimaryAdd?.substr(0, 8) + '.....' + props?.walletData?.depositPrimaryAdd?.substr(-6)}</span> deposit wallet address.</> : <>Please select your Primary wallet address <Link href="/profile"><b className="text-warning">Click Here</b></Link></>}
                  </span>
                </p>
              </div>
              <div className="col-md-12 mt-3">
                <label className='mb-1 font-13'>DESTINATION ADDRESS</label>
                <span className="form-control d-flex w-100 align-items-center"><span className="dep-padd text-success">{process.env.MOTHER_WALLET}</span><span className="dep-cpy"><i className="fa fa-copy cursor-pointer text-success" onClick={() => copyAddress()}></i></span></span>
              </div>
              <div className="col-md-12 mt-3">
                <label className='font-13 mb-1'>CONFIRMATION</label>
                <p className="text-12 text-white mb-0">1 network confirmation(s)</p>
              </div>
              <div className="col-md-12 mt-3">
                <div className='d-flex'><h6 className="text-white mb-2"><Image alt='info' width={16} height={16} src="/assets/images/info-white.png" /></h6><p className='mb-2 disclaimer'>Disclaimer</p>  </div>
                <ul className="text-black">
                  <li className='mb-2 text-12 text-gray'>{props?.walletData?.depositPrimaryAdd != '' ? <>Please ensure to select <b>Binance Smart Chain (BEP20)</b> network at your whitelisted <b>{props?.walletData?.depositPrimaryAdd ? props?.walletData?.depositPrimaryAdd?.substr(0, 8) + '.....' + props?.walletData?.depositPrimaryAdd?.substr(-6) : ''}</b> deposit wallet address </> : <>Please select your Primary wallet address <Link href="/profile"><b className="text-warning">Click Here</b></Link></>}</li>
                  <li className='mb-2 text-12 text-gray'>If you don't <b>Deposit from</b> the whitelisted address to <b>{process.env.MOTHER_WALLET?.substr(0, 8) + '.....' + process.env.MOTHER_WALLET?.substr(-6)}</b>, the deposit may not be recognized.</li>
                  <li className='mb-2 text-12 text-gray'>Send only using the  <b>Binance Smart Chain (BEP20)</b> network. Using any other network will result in loss of funds.</li>
                  <li className='mb-2 text-12 text-gray'>Deposit only <b>USDT</b> to this deposit address. Depositing any other asset will result in a loss of funds.</li>
                </ul>
              </div>
            </div>
          </div>
        </Modal.Body>

      </Modal>
    </>
  );
};

export default UsdtDepositRequest;
