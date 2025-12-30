"use client";
import { getAuth, toFloat } from "@/utils/comman";
import { useState, useContext, useEffect } from "react";
import toast from "react-hot-toast";
import { ContextData } from "@/context/authcontext";
import Modal from "react-bootstrap/Modal";
import Link from "next/link";
import Image from "next/image";

const InrWithdrawRequest = (props) => {
  const { authData, setIsLogout, setAuthData } = useContext(ContextData);

  const [showMdl, setShowMdl] = useState(false);
  const [isTwoFaon, setIsTwoFaon] = useState(false);
  const [withPinSt, setWithPinSt] = useState(false);
  const [addWAddLoader, setAddWAddLoader] = useState(false);

  const [withdata, setWithdata] = useState({
    amount: "",
    pin: "",
    emailOtp: "",
    mtOtp: "",
    remark: "",
  });

  const [bankData, setBankData] = useState({
    account: "",
    accountName: "",
    ifsc: "",
    type: "",
    payAccountData: {},
    mindeposit: 0,
  });

  const [mobileOtptime, setMobileOtptime] = useState("");
  const [emailOtptime, setEmailOtptime] = useState("");

  const [mobileLoader, setMobileLoader] = useState(false);
  const [emailLoader, setEmailLoader] = useState(false);

  // Update bank data when props change
  useEffect(() => {
    setBankData({
      account: props?.bankData?.account,
      accountName: props?.bankData?.accountName,
      type: props?.bankData?.type,
      ifsc: props?.bankData?.ifsc,
      payAccountData: props?.bankData?.payAccountData,
      mindeposit: props?.bankData?.mindeposit,
    });
  }, [props?.bankData]);

  // Update withdrawal type
  useEffect(() => {
    setWithdata((p) => ({ ...p, type: props?.tokenType }));
  }, [props?.tokenType]);

  // Withdrawal pin status
  useEffect(() => {
    if (props.isWithPinSet) setWithPinSt(props.isWithPinSet);
  }, [props]);

  // 2FA status
  useEffect(() => {
    setIsTwoFaon(authData?.istwofa ? true : false);
  }, [authData]);

  // MOBILE OTP TIMER
  const mobileDuration = 120;
  const [mobilestinterval, setMobilestinterval] = useState(null);

  const nextMobileResendOtp = () => {
    let countdown = mobileDuration;

    setMobileOtptime(Math.floor(countdown / 60) + " : " + (countdown % 60) + "s");

    if (mobilestinterval) clearInterval(mobilestinterval);

    const interval = setInterval(() => {
      countdown--;
      setMobileOtptime(Math.floor(countdown / 60) + " : " + (countdown % 60) + "s");

      if (countdown <= 0) {
        clearInterval(interval);
        setMobilestinterval(null);
        setMobileOtptime("");
      }
    }, 1000);

    setMobilestinterval(interval);
  };

  const sendMobileOtp = async () => {
    if (mobileLoader || mobileOtptime) return;

    setMobileLoader(true);
    let authTkn = getAuth();

    let response = await fetch(process.env.API_URL + "send-usermobile-otp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Authentication: "Bearer " + authTkn,
      },
      body: JSON.stringify({ a: 0 }),
    });

    if (response.status !== 200) {
      let data = await response.json();
      setMobileLoader(false);

      if (data.message === "Unauthorized") setIsLogout(true);
      else toast.error(data.message);
    } else {
      setMobileLoader(false);
      nextMobileResendOtp();
    }
  };

  // EMAIL OTP TIMER
  const emailDuration = 120;
  const [emailstinterval, setEmailstinterval] = useState(null);

  const nextEmailResendOtp = () => {
    let countdown = emailDuration;

    setEmailOtptime(Math.floor(countdown / 60) + " : " + (countdown % 60) + "s");

    if (emailstinterval) clearInterval(emailstinterval);

    const interval = setInterval(() => {
      countdown--;
      setEmailOtptime(Math.floor(countdown / 60) + " : " + (countdown % 60) + "s");

      if (countdown <= 0) {
        clearInterval(interval);
        setEmailstinterval(null);
        setEmailOtptime("");
      }
    }, 1000);

    setEmailstinterval(interval);
  };

  const sendEmailOtp = async () => {
    if (emailLoader || emailOtptime) return;

    if (!withdata.amount) return toast.error("Enter Amount");
    if (parseFloat(withdata.amount) > parseFloat(authData?.balance?.INR))
      return toast.error("Your INR balance is insufficient");

    setEmailLoader(true);
    let authTkn = getAuth();

    let response = await fetch(process.env.API_URL + "send-useremail-otp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Authentication: "Bearer " + authTkn,
      },
      body: JSON.stringify({
        type: "INR_WITHDRAW",
        otherData: { amount: toFloat(withdata.amount) },
      }),
    });

    if (response.status !== 200) {
      let data = await response.json();
      setEmailLoader(false);

      if (data.message === "Unauthorized") setIsLogout(true);
      else toast.error(data.message);
    } else {
      setEmailLoader(false);
      nextEmailResendOtp();
    }
  };

  const handleWithMdl = (t) => {
    setShowMdl(t ? true : false);

    setEmailOtptime("");
    if (emailstinterval) clearInterval(emailstinterval);
    setEmailstinterval(null);

    setMobileOtptime("");
    if (mobilestinterval) clearInterval(mobilestinterval);
    setMobilestinterval(null);

    setWithdata({ amount: "", pin: "", emailOtp: "", mtOtp: "", remark: "" });
    setAddWAddLoader(false);
  };

  const sendWithReq = async () => {
    if (addWAddLoader) return;

    if (authData?.kycStatus != 1) return toast.error("Please complete your KYC");
    if (!withdata.amount) return toast.error("Enter Amount");
    if (parseFloat(withdata.amount) > parseFloat(authData?.balance?.INR))
      return toast.error("Your INR balance is insufficient");
    if (!withdata.remark) return toast.error("Enter Remark");
    if (!withdata.pin) return toast.error("Enter Pin");
    if (withdata.pin.length !== 4) return toast.error("Pin must be 4 digits");
    if (!withdata.emailOtp) return toast.error("Enter Email OTP");
    if (withdata.emailOtp.length !== 6) return toast.error("Email OTP must be 6 digits");
    if (!withdata.mtOtp)
      return toast.error(`Enter ${isTwoFaon ? "2FA Code" : "Mobile OTP"}`);
    if (withdata.mtOtp.length !== 6)
      return toast.error(`${isTwoFaon ? "2FA Code" : "Mobile OTP"} must be 6 digits`);

    setAddWAddLoader(true);
    let authTkn = getAuth();

    let response = await fetch(
      process.env.API_URL + "send-inr-withdrawal-request",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authentication: "Bearer " + authTkn,
        },
        body: JSON.stringify({
          remark: withdata.remark,
          amount: withdata.amount,
          pin: withdata.pin,
          emailOtp: withdata.emailOtp,
          mtOtp: withdata.mtOtp,
          isTwofa: isTwoFaon,
        }),
      }
    );

    if (response.status !== 200) {
      let data = await response.json();

      if (data.message === "Unauthorized") setIsLogout(true);
      else {
        setAddWAddLoader(false);
        toast.error(data.message);
      }
    } else {
      let data = await response.json();

      if (data?.remainBal) {
        setAuthData({
          ...authData,
          balance: { ...authData.balance, INR: data.remainBal },
        });
      }

      toast.success(data.message);
      props?.type != 1 && props.refreshWithHis();
      handleWithMdl(false);
    }
  };

  return (
    <>
      {props?.type == 1 ? <button className="btn-red" onClick={() => handleWithMdl(true)}>
        Withdraw
      </button> : <button className="btn-dark-orange w-100" onClick={() => handleWithMdl(true)}>
        Withdraw INR
      </button>}

      <Modal show={showMdl} centered className="cusmdl">
        <Modal.Header>
          <div className="text-center">
            <h5 className="mb-0 text-black-50">
              {authData?.kycStatus != 1 ? (
                <span className="text-warning text-16">
                  <i className="fa fa-info-circle"></i> Complete Your KYC first
                  <a href="/kyc">
                    <b className="text-warning"> Click Here</b>
                  </a>
                </span>
              ) : bankData.account == "" ? (
                <span className="text-warning text-16">
                  <i className="fa fa-info-circle"></i> Verify your Bank Details
                  <Link href="/profile">
                    <b className="text-warning"> Click Here</b>
                  </Link>
                </span>
              ) : (!withPinSt ? (
                <span className="text-warning text-16">
                  <i className="fa fa-info-circle"></i> Withdrawal PIN required.
                  <Link href="/profile">
                    <b className="text-warning"> Click Here</b>
                  </Link>
                </span>
              ) : (!authData?.state ? (
                <span className="text-warning text-16">
                  <i className="fa fa-info-circle"></i> Please fill your state in profile.
                  <Link href="/profile">
                    <b className="text-warning"> Click Here</b>
                  </Link>
                </span>
              ) : "Send INR Withdraw Request"))}
            </h5>
          </div>
        </Modal.Header>

        <Modal.Body>

          <div className={`col-md-12 ${!withPinSt ? "position-relative" : ""}`}>
            {!withPinSt || bankData.account == "" || authData?.kycStatus != 1 || !authData?.state ? (
              <div className="withoverlay"></div>
            ) : (
              ""
            )}

            <div
              className={`row text-start ${!withPinSt || bankData.account == "" || authData?.kycStatus != 1 || !authData?.state
                ? "withopecity"
                : ""
                }`}
            >
              <div className="col-md-12">
                <p className="text-danger mb-2">
                  <b>Withdraw to this bank account</b>
                </p>
              </div>

              <div className="col-md-12">
                <div className="bankda mb-3">
                  <p className="mb-1">
                    <span className="text-12 text-white">Account Number :</span> <span className="text-gray text-12">{bankData.account}</span>
                  </p>
                  <p className="mb-1">
                    <span className="text-12 text-white">IFSC Code :</span> <span className="text-gray text-12">{bankData.ifsc}</span>
                  </p>
                  <p className="mb-1">
                    <span className="text-12 text-white">Account Type :</span> <span className="text-gray text-12">{bankData.type}</span>
                  </p>
                </div>
              </div>

              <div className="col-md-12">
                <p className="text-12 text-gray">
                  Min ₹500 per transaction | Max ₹5L per transaction | Total ₹20 Lakhs per day | Processing time – upto 24 hours (during banking hours and weekdays) | Won’t be processed on weekends and banking holidays | Fee (inclusive of all taxes): ₹30 per transaction
                </p>
              </div>

              {/* Amount */}
              <div className="col-md-12">
                <div className="form-group mb-3">
                  <label className="mb-1">
                    INR Amount
                  </label>
                  <span className="float-end">
                    <b className="text-success text-12">
                      AVAILABLE BALANCE : ₹{authData?.balance?.INR}
                    </b>
                  </span>

                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control border-end-0"
                      placeholder="Enter Amount"
                      value={withdata.amount}
                      onKeyDown={(e) => e.key === "Enter" && sendWithReq()}
                      onChange={(e) =>
                        setWithdata({
                          ...withdata,
                          amount: e.target.value
                            .replace(/[^0-9.]/g, "")
                            .replace(/(\..*)\./g, "$1"),
                        })
                      }
                    />
                    <div
                      className="input-group-text cursor-pointer text-primary"
                      onClick={() =>
                        setWithdata({ ...withdata, amount: authData?.balance?.INR })
                      }
                    >
                      <b>Max</b>
                    </div>
                  </div>
                </div>
              </div>

              {/* Remark */}
              <div className="col-md-12">
                <div className="form-group mb-3">
                  <label className="mb-1">
                    Remark
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Remark"
                    value={withdata.remark}
                    onKeyDown={(e) => e.key === "Enter" && sendWithReq()}
                    onChange={(e) =>
                      setWithdata({ ...withdata, remark: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* PIN */}
              <div className="col-md-12">
                <div className="form-group mb-3">
                  <label className="mb-1">
                    Pin
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    className="form-control"
                    placeholder="Enter Pin"
                    value={withdata.pin}
                    onKeyDown={(e) => e.key === "Enter" && sendWithReq()}
                    onChange={(e) =>
                      setWithdata({
                        ...withdata,
                        pin: e.target.value.replace(/[^0-9]/g, ""),
                      })
                    }
                  />
                </div>
              </div>

              {/* OTPs */}
              <div className="col-md-6">
                <div className="form-group mb-0">
                  <label className="mb-1">
                    Email OTP
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    className="form-control"
                    placeholder="Email OTP"
                    value={withdata.emailOtp}
                    onKeyDown={(e) => e.key === "Enter" && sendWithReq()}
                    onChange={(e) =>
                      setWithdata({
                        ...withdata,
                        emailOtp: e.target.value.replace(/[^0-9]/g, ""),
                      })
                    }
                  />

                  <div
                    className={`mt-1 text-end text-custom ${!emailOtptime ? "cursor-pointer" : ""}`}
                    onClick={() => {
                      if (!emailOtptime) sendEmailOtp();
                    }}
                  >
                    <span className="text-primary">
                      {emailLoader ? (
                        <i className="fa fa-spin spinner-border otpSpin"></i>
                      ) : (
                        ""
                      )}
                      {emailOtptime ? " Resend after " : " Send OTP "}
                      {emailOtptime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-group">
                  <label className="mb-1">
                    {isTwoFaon ? "2FA Code" : "Mobile OTP"}
                  </label>

                  <input
                    type="text"
                    maxLength={6}
                    className="form-control"
                    placeholder={isTwoFaon ? "2FA Code" : "Mobile OTP"}
                    value={withdata.mtOtp}
                    onKeyDown={(e) => e.key === "Enter" && sendWithReq()}
                    onChange={(e) =>
                      setWithdata({
                        ...withdata,
                        mtOtp: e.target.value.replace(/[^0-9]/g, ""),
                      })
                    }
                  />

                  {!isTwoFaon ? (
                    <div
                      className={`mt-1 text-end text-custom ${!mobileOtptime ? "cursor-pointer" : ""}`}
                      onClick={() => {
                        if (!mobileOtptime) sendMobileOtp();
                      }}
                    >
                      <span className="text-primary">
                        {mobileLoader ? (
                          <i className="fa fa-spin spinner-border otpSpin"></i>
                        ) : (
                          ""
                        )}
                        {mobileOtptime ? " Resend after " : " Send OTP "}
                        {mobileOtptime}
                      </span>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-4 mb-2">
            {withPinSt && bankData.account != "" && authData?.kycStatus == 1 ? (
              <div className="col-md-6">
                <button
                  className="btn-dark-orange w-100"
                  onClick={() => sendWithReq()}
                  disabled={addWAddLoader}
                >
                  <i className={addWAddLoader ? "p-1 fa fa-spin spinner-border" : ""}></i>
                  Submit
                </button></div>
            ) : (
              ""
            )}
            <div className="col-md-6 m-auto">
              <button className="btn-outline-secondary w-100" onClick={() => (!addWAddLoader ? handleWithMdl(0) : "")}>Cancel</button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default InrWithdrawRequest;