"use client";
import { getAuth } from "@/utils/comman";
import { useState, useContext, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { ContextData } from "@/context/authcontext";
import Modal from "react-bootstrap/Modal";
import Flatpickr from "react-flatpickr";
import { useRouter } from "next/navigation";
import copy from "copy-text-to-clipboard";
import Image from "next/image";

const InrDepositRequest = (props) => {
  const router = useRouter();
  const { authData, setIsLogout } = useContext(ContextData);

  const [isTwoFaon, setIsTwoFaon] = useState(false);
  const [depReqLoader, setDepReqLoader] = useState(false);

  const [bankData, setBankData] = useState({
    account: "",
    accountName: "",
    payAccountData: {},
    mindeposit: 0,
    isBankVerify: false,
  });

  const [inrDepMdl, setInrDepMdl] = useState(false);
  const [aknDepMdl, setAknDepMdl] = useState(false);

  const [inrDepData, setInrDepData] = useState({
    modeOfPayment: "",
    amount: "",
    utr_transactionId: "",
    transactionOn: "",
    emailOtp: "",
    mtOtp: "",
  });

  const [akApp, setAkApp] = useState(false);
  const [terms, setTerms] = useState(false);

  // Load bank data
  useEffect(() => {
    if (props?.bankData) {
      setBankData({
        account: props.bankData.account,
        accountName: props.bankData.accountName,
        payAccountData: props.bankData.payAccountData,
        mindeposit: props.bankData.mindeposit,
        isBankVerify: props.bankData.isBankVerify,
      });
    }
  }, [props?.bankData]);

  // Check 2FA
  useEffect(() => {
    setIsTwoFaon(authData?.istwofa === 1);
  }, [authData]);

  const handleDepData = (reload = 0) => {
    setInrDepData({
      modeOfPayment: "",
      amount: "",
      utr_transactionId: "",
      transactionOn: "",
      emailOtp: "",
      mtOtp: "",
    });

    setDepReqLoader(false);
    setTerms(false);

    if (reload === 1 && props?.type != 1 && props.getInrdepData) props.getInrdepData();
  };

  const submitDepositReq = async () => {
    if (depReqLoader) return;

    if (authData?.kycStatus !== 1) {
      toast.error("Please complete your KYC");
      return;
    }

    if (!inrDepData.modeOfPayment) {
      toast.error("Select Payment Mode");
      return;
    }

    if (!inrDepData.amount) {
      toast.error("Enter Deposited Amount");
      return;
    }

    if (parseFloat(inrDepData.amount) < parseFloat(bankData.mindeposit)) {
      toast.error("You can deposit Min ₹" + bankData.mindeposit + " per transaction");
      return;
    }

    if (!inrDepData.utr_transactionId) {
      toast.error("Enter Transaction Id");
      return;
    }

    if (!inrDepData.transactionOn) {
      toast.error("Select Transaction Date");
      return;
    }

    if (!terms) {
      toast.error("Please Accept Terms & Condition");
      return;
    }

    setDepReqLoader(true);
    const authTkn = getAuth();

    let response = await fetch(
      `${process.env.API_URL}send-inr-deposit-request`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authentication: "Bearer " + authTkn,
        },
        body: JSON.stringify({
          amount: inrDepData.amount,
          utr_transactionId: inrDepData.utr_transactionId,
          modeOfPayment: inrDepData.modeOfPayment,
          transactionOn: inrDepData.transactionOn,
          mtOtp: inrDepData.mtOtp,
          emailOtp: inrDepData.emailOtp,
          isTwofa: isTwoFaon,
        }),
      }
    );

    if (response.status !== 200) {
      const data = await response.json();
      if (data.message === "Unauthorized") {
        setIsLogout(true);
      } else {
        setDepReqLoader(false);
        toast.error(data.message);
      }
    } else {
      const data = await response.json();
      setDepReqLoader(false);
      toast.success(data.message);
      setInrDepMdl(false);
      handleDepData(1);
    }
  };

  const checkVBankverify = () => {
    if (bankData?.isBankVerify) {
      handleDepData();
      setInrDepMdl(true);

      if (!akApp && authData?.kycStatus === 1) {
        setAknDepMdl(true);
      }
    } else {
      toast.error("Please verify your bank account first");
      setTimeout(() => router.push("/profile"), 3000);
    }
  };

  return (
    <>
      {props?.type === 1 ? <button className="btn-green" onClick={checkVBankverify}>
        Deposit
      </button> : <button className="btn-dark-secondary w-100" onClick={checkVBankverify}>
        Deposit INR
      </button>}

      {/* ------- MAIN DEPOSIT MODAL ------- */}
      <Modal
        show={inrDepMdl}
        size="xl"
        backdrop="static"
        centered
        onHide={() => {
          handleDepData();
          setInrDepMdl(false);
        }}
      >
        <Modal.Header closeButton>
          <div className="text-center">
            <h5 className="mb-0 text-black-50">
              {authData?.kycStatus !== 1 ? (
                <span className="text-warning">
                  <i className="fa fa-info-circle"></i> Complete Your KYC first{" "}
                  <a href="/kyc">
                    <b className="text-warning">Click Here</b>
                  </a>
                </span>
              ) : (
                "Standard Deposits"
              )}
            </h5>
          </div>
        </Modal.Header>

        <Modal.Body>
          <div className="col-md-12">
            {authData?.kycStatus !== 1 && <div className="withoverlay"></div>}

            <div
              className={
                "row text-start " + (authData?.kycStatus !== 1 ? "withopecity" : "")
              }
            >
              <div className={"row " + (aknDepMdl ? "op2" : "")}>
                {/* LEFT SIDE */}
                <div className="col-xl-6 col-md-12">
                  <p className="mb-1 deposit-warning">
                    <span className="deposit-warning-info"><Image src="/assets/images/annauncement.png" alt="info" width={16} height={16} /></span>
                    <span>
                      Please deposit funds
                      only from your own account. Third party deposits will be
                      rejected and refunded back after 15 days.
                    </span>
                  </p>

                  <div className="form-group mt-3">
                    <label className="mb-1 text-black">MODE OF PAYMENT</label>
                    <select
                      className="form-control"
                      value={inrDepData.modeOfPayment}
                      onChange={(e) =>
                        setInrDepData({ ...inrDepData, modeOfPayment: e.target.value })
                      }
                    >
                      <option value="">Select</option>
                      <option value="IMPS">IMPS</option>
                      <option value="NEFT">NEFT</option>
                      <option value="RTGS">RTGS</option>
                    </select>
                  </div>

                  <div className="form-group mt-3">
                    <label className="mb-1 text-black">TRANSFERRED FROM BANK ACCOUNT</label>
                    <input
                      type="text"
                      readOnly
                      className="form-control"
                      value={
                        bankData.account +
                        (bankData.accountName ? " (" + bankData.accountName + ")" : "")
                      }
                    />
                  </div>

                  <p className="font-13">
                    Once you make the payment to the payee details mentioned
                    above, fill the below form with the correct details to
                    complete the deposit process.
                  </p>

                  <div className="form-group mt-3">
                    <label className="mb-1 text-black w-100">
                      AMOUNT DEPOSITED{" "}
                      <span className="float-end text-success">
                        <b>Min ₹{bankData?.mindeposit}</b>
                      </span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Deposited Amount"
                      value={inrDepData.amount}
                      onKeyDown={(e) => (e.key === "Enter" ? submitDepositReq() : null)}
                      onChange={(e) =>
                        setInrDepData({
                          ...inrDepData,
                          amount: e.target.value.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1"),
                        })
                      }
                    />
                  </div>

                  <div className="form-group mt-3">
                    <label className="mb-1 text-black">UTR / TRANSACTION ID</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter UTR / Transaction Id"
                      value={inrDepData.utr_transactionId}
                      onKeyDown={(e) => (e.key === "Enter" ? submitDepositReq() : null)}
                      onChange={(e) => setInrDepData({ ...inrDepData, utr_transactionId: e.target.value })}
                    />
                  </div>

                  <div className="form-group mt-3">
                    <label className="mb-1 text-black">TRANSACTION DATE</label>

                    <Flatpickr
                      className="form-control"
                      options={{
                        enableTime: false,
                        dateFormat: "Y-m-d",
                      }}
                      placeholder="Y-m-d"
                      onChange={(date) =>
                        setInrDepData({
                          ...inrDepData,
                          transactionOn: Math.floor(new Date(date[0]).getTime() / 1000),
                        })
                      }
                    />
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="col-xl-6 col-md-12">
                  <div className="bankdetailspay">
                    <p className="mb-2 text-info">PAY TO</p>
                    <div>
                      <label className="text-12 text-gray mb-1">Beneficiary Name</label>
                      <p className="text-12 text-white mb-2">
                        {bankData?.payAccountData?.beneficiaryName}
                        <span className="float-end mx-2">
                          <i
                            className="cursor-pointer text-primary fa fa-copy"
                            onClick={() => {
                              copy(bankData?.payAccountData?.beneficiaryName || "");
                              toast.success("Beneficiary Name copied");
                            }}
                          ></i>
                        </span>
                      </p>
                    </div>

                    <div>
                      <label className="text-12 text-gray mb-1">Bank Name</label>
                      <p className="text-12 text-white mb-2">
                        {bankData?.payAccountData?.bankName}
                        <span className="mx-2 float-end">
                          <i
                            className="cursor-pointer  text-primary fa fa-copy"
                            onClick={() => {
                              copy(bankData?.payAccountData?.bankName || "");
                              toast.success("Bank Name copied");
                            }}
                          ></i>
                        </span>
                      </p>
                    </div>

                    <div>
                      <label className="text-12 text-gray mb-1">Account Number</label>
                      <p className="text-12 text-white mb-2">
                        {bankData?.payAccountData?.accountNumber}
                        <span className="mx-2 float-end">
                          <i
                            className="cursor-pointer  text-primary fa fa-copy"
                            onClick={() => {
                              copy(bankData?.payAccountData?.accountNumber || "");
                              toast.success("Account Number copied");
                            }}
                          ></i>
                        </span>
                      </p>
                    </div>

                    <div>
                      <label className="text-12 text-gray mb-1">IFSC Code</label>
                      <p className="text-12 text-white mb-2">
                        {bankData?.payAccountData?.IfscCode}
                        <span className="mx-2 float-end">
                          <i
                            className="cursor-pointer  text-primary fa fa-copy"
                            onClick={() => {
                              copy(bankData?.payAccountData?.IfscCode || "");
                              toast.success("IFSC Code copied");
                            }}
                          ></i>
                        </span>
                      </p>
                    </div>

                    <div>
                      <label className="text-12 text-gray mb-1">Account Type</label>
                      <p className="text-12 text-white mb-2">
                        {bankData?.payAccountData?.accountType}
                        <span className="mx-2 float-end">
                          <i
                            className="cursor-pointer  text-primary fa fa-copy"
                            onClick={() => {
                              copy(bankData?.payAccountData?.accountType || "");
                              toast.success("Account Type copied");
                            }}
                          ></i>
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="form-group mb-2">
                    <div className="custom-checkbox mt-3 checkbox-info">
                      <input
                        type="checkbox"
                        checked={terms}
                        className="form-check-input"
                        onChange={(e) => setTerms(e.target.checked)}
                        id="customCheckBox3"
                        required
                      />
                      <label className="form-check-label cursor-pointer" htmlFor="customCheckBox3">
                        I have transferred funds from my own account held in my
                        name and verified on Infliv. These funds have been
                        acquired by me through legitimate sources.
                      </label>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="col-md-5 m-auto mt-3">
                    <button
                      className="btn-block btn-dark-orange w-100"
                      onClick={submitDepositReq}
                      disabled={depReqLoader}
                    >
                      <i className={depReqLoader ? "p-1 fa fa-spin spinner-border" : ""}></i>{" "}
                      Submit
                    </button>
                  </div>

                  <p className="mt-2 font-14">
                    Please submit the exact amount, and the Transaction ID from
                    the bank statement to complete the deposit process.
                  </p>

                  <p className="alert alert-info pt-2 pb-2">
                    Add your Infliv registered phone no in transaction remarks
                    for faster verification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* ------- UPI WARNING MODAL ------- */}
      <Modal show={aknDepMdl} centered>
        <Modal.Body className="pb-1 pt-3">
          <div className="row">
            <div className="col-md-12 text-center">
              <div className="mb-4">
                <Image alt="warning" src="/assets/images/deposit-warning.png" width={80} height={72} />
              </div>

              <h3 className="dep-title">Do not pay via UPI for this deposit</h3>
              <p className="text-14 text-white mt-3 mb-3">
                Please deposit funds only via NEFT, RTGS or IMPS. DO NOT use UPI
                apps such as GooglePay, PhonePe, Paytm, BHIM, etc.
              </p>

              <p className="text-14 text-white">
                Note: UPI deposits will be rejected and refunded within 15 days.
                Infliv will not be responsible for any loss of funds sent via
                UPI.
              </p>
            </div>
            <div className="col-md-12 mb-3">
              <button className="btn btn-danger text-16">
                IMPS, NEFT & RTGS Deposit reflect in INR wallet within 48 hours
              </button>
            </div>
            <div className="col-md-6 m-auto mb-2">
              <button
                className="btn btn-success w-100 bg-light-success"
                onClick={() => {
                  setAknDepMdl(false);
                  setAkApp(true);
                }}
              >
                I ACKNOWLEDGE THIS
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default InrDepositRequest;
