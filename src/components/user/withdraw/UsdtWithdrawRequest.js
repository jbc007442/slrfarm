"use client";

import { getAuth, isValidWalletAddress, toFloat } from "@/utils/comman";
import { useState, useContext, useEffect } from "react";
import toast from "react-hot-toast";
import { ContextData } from "@/context/authcontext";
import Modal from "react-bootstrap/Modal";
import Link from "next/link";
import { useRouter } from "next/navigation";

const UsdtWithdrawRequest = (props) => {
  const { authData, setIsLogout, setAuthData } = useContext(ContextData);

  const [showMdl, setShowMdl] = useState(false);
  const [isTwoFaon, setIsTwoFaon] = useState(false);
  const [withPinSt, setWithPinSt] = useState(false);
  const [addWAddLoader, setAddWAddLoader] = useState(false);

  const [withdata, setWithdata] = useState({
    address: "",
    amount: "",
    pin: "",
    emailOtp: "",
    mtOtp: "",
    remark: "",
    terms: false,
  });

  const [mobileOtptime, setMobileOtptime] = useState("");
  const [emailOtptime, setEmailOtptime] = useState("");
  const [mobileLoader, setMobileLoader] = useState(false);
  const [emailLoader, setEmailLoader] = useState(false);
  const [whiteAddressList, setWhiteAddressList] = useState([]);
  const [withFee, setWithFee] = useState(0);
  const [usdtWithRule, setUsdtWithRule] = useState({});

  useEffect(() => {
    setWhiteAddressList(props.whiteAddressList ? props.whiteAddressList : []);
  }, [props.whiteAddressList]);

  useEffect(() => {
    if (props.isWithPinSet) {
      setWithPinSt(props.isWithPinSet);
    }
    setWithFee(props?.withFee || 0);

    if (props?.usdtWithRule) {
      setUsdtWithRule({
        minWithAmt: props?.usdtWithRule?.minUsdtWithAmt || 0,
        maxWithAmt: props?.usdtWithRule?.maxUsdtWithAamt || 0,
        maxUsdtWithTime: props?.usdtWithRule?.maxUsdtWithTime || 0,
        totalWithTime: props?.usdtWithRule?.totalWithTime || 0,
      });
    }
  }, [props]);

  useEffect(() => {
    setIsTwoFaon(authData?.istwofa ? true : false);
  }, [authData]);

  const mobileDuration = 120;
  let stinterval = "";
  const [mobilestinterval, setMobilestinterval] = useState();

  const nextMobileResendOtp = () => {
    if (authData?.kycStatus != 1) {
      toast.error("Please complete your KYC");
      return false;
    }
    let countdown = mobileDuration;
    const minutes = Math.floor(mobileDuration / 60);
    const seconds = countdown % 60;
    setMobileOtptime(minutes + " : " + seconds + "s");

    if (stinterval) {
      clearInterval(stinterval);
      setMobilestinterval("");
    }

    stinterval = setInterval(function () {
      countdown--;
      const minutes = Math.floor(countdown / 60);
      const seconds = countdown % 60;
      setMobileOtptime(minutes + " : " + seconds + "s");

      if (countdown <= 0) {
        clearInterval(stinterval);
        setMobilestinterval("");
        setMobileOtptime("");
      }
    }, 1000);

    setMobilestinterval(stinterval);
  };

  const sendMobileOtp = async () => {
    if (authData?.kycStatus != 1) {
      toast.error("Please complete your KYC");
      return false;
    }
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

    if (!response.ok) {
      response = await response.json();
      setMobileLoader(false);

      if (response.message === "Unauthorized") {
        setIsLogout(true);
      } else {
        toast.error(response.message);
      }
    } else {
      setMobileLoader(false);
      nextMobileResendOtp();
    }
  };

  const emailDuration = 120;
  let eint = "";
  const [emailstinterval, setEmailstinterval] = useState();

  const nextEmailResendOtp = () => {
    if (authData?.kycStatus != 1) {
      toast.error("Please complete your KYC");
      return false;
    }

    let countdown = emailDuration;
    const minutes = Math.floor(emailDuration / 60);
    const seconds = countdown % 60;
    setEmailOtptime(minutes + " : " + seconds + "s");

    if (eint) {
      clearInterval(eint);
      setEmailstinterval("");
    }

    eint = setInterval(function () {
      countdown--;
      const minutes = Math.floor(countdown / 60);
      const seconds = countdown % 60;
      setEmailOtptime(minutes + " : " + seconds + "s");

      if (countdown <= 0) {
        clearInterval(eint);
        setEmailstinterval("");
        setEmailOtptime("");
      }
    }, 1000);

    setEmailstinterval(eint);
  };

  const withdrawalValidation = () => {
    if (!withdata.address) {
      toast.error("Select Wallet Address");
      return false;
    }
    if (!isValidWalletAddress(withdata.address)) {
      toast.error("Invalid Wallet Address");
      return false;
    }
    if (!withdata.amount) {
      toast.error("Enter Amount");
      return false;
    }
    if (parseFloat(withdata.amount) < parseFloat(usdtWithRule?.minWithAmt)) {
      toast.error("You can withdraw Min $" + usdtWithRule?.minWithAmt + " per transaction");
      return false;
    }
    if (parseFloat(withdata.amount) > parseFloat(usdtWithRule?.maxWithAmt)) {
      toast.error("You can withdraw Max $" + usdtWithRule?.maxWithAmt + " per transaction");
      return false;
    }
    if (parseFloat(withdata.amount) > parseFloat(authData?.balance?.USDT)) {
      toast.error("Your USDT balance is insufficient");
      return false;
    }
    return true;
  };

  const sendEmailOtp = async () => {
    if (authData?.kycStatus != 1) {
      toast.error("Please complete your KYC");
      return false;
    }
    if (emailLoader || emailOtptime) return;

    let isSuccess = withdrawalValidation();
    if (!isSuccess) return;

    setEmailLoader(true);
    let authTkn = getAuth();

    let response = await fetch(
      process.env.API_URL + "send-useremail-otp",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authentication: "Bearer " + authTkn,
        },
        body: JSON.stringify({
          type: "USDT_WITHDRAW",
          otherData: {
            amount: toFloat(withdata.amount),
            address: withdata.address,
          },
        }),
      }
    );

    if (!response.ok) {
      response = await response.json();
      setEmailLoader(false);

      if (response.message === "Unauthorized") {
        setIsLogout(true);
      } else {
        toast.error(response.message);
      }
    } else {
      setEmailLoader(false);
      nextEmailResendOtp();
    }
  };

  const handleWithMdl = (t) => {
    let address = [];
    if (props?.whiteAddressList) {
      address = props?.whiteAddressList.filter((a) => a.isWithdrawPrimary == 1);
    }

    setShowMdl(t ? true : false);
    setEmailOtptime("");
    clearInterval(emailstinterval);
    setEmailstinterval("");

    setMobileOtptime("");
    clearInterval(mobilestinterval);
    setMobilestinterval("");

    setWithdata({
      ...withdata,
      address: address[0]?.address || "",
      amount: "",
      pin: "",
      emailOtp: "",
      mtOtp: "",
      terms: false,
      remark: "",
    });

    setAddWAddLoader(false);
  };

  const sendWithReq = async () => {
    if (authData?.kycStatus != 1) {
      toast.error("Please complete your KYC");
      return false;
    }

    if (usdtWithRule?.maxUsdtWithTime <= usdtWithRule?.totalWithTime) {
      toast.error(
        "Your withdrawal limit has been reached. You can make another withdrawal after 24 hours"
      );
      return false;
    }

    if (addWAddLoader) return;

    let isSuccess = withdrawalValidation();
    if (!isSuccess) return;

    if (!withdata.terms) {
      toast.error("Please accept Withdrawals condition for approval");
      return false;
    }

    if (!withdata.remark) {
      toast.error("Please select Remark");
      return false;
    }

    if (!withdata.pin) {
      toast.error("Enter Pin");
      return false;
    }

    if (withdata.pin.length != 4) {
      toast.error("Pin length must be 4 digit");
      return false;
    }

    if (!withdata.emailOtp) {
      toast.error("Enter Email OTP");
      return false;
    }

    if (withdata.emailOtp.length != 6) {
      toast.error("Email OTP length must be 6 digit");
      return false;
    }

    if (!withdata.mtOtp) {
      toast.error("Enter " + (isTwoFaon ? "2FA Code" : "Mobile OTP"));
      return false;
    }

    if (withdata.mtOtp.length != 6) {
      toast.error(
        (isTwoFaon ? "2FA Code" : "Mobile OTP") + " length must be 6 digit"
      );
      return false;
    }

    setAddWAddLoader(true);

    let authTkn = getAuth();

    let bodyData = {
      address: withdata.address,
      amount: withdata.amount,
      pin: withdata.pin,
      emailOtp: withdata.emailOtp,
      mtOtp: withdata.mtOtp,
      remark: withdata.remark,
      isTwofa: isTwoFaon,
    };

    let response = await fetch(
      process.env.API_URL + "send-usdt-withdrawal-request",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authentication: "Bearer " + authTkn,
        },
        body: JSON.stringify(bodyData),
      }
    );

    if (!response.ok) {
      response = await response.json();

      if (response.message === "Unauthorized") {
        setIsLogout(true);
      } else {
        setAddWAddLoader(false);
        toast.error(response.message);
      }
    } else {
      response = await response.json();

      if (response?.remainBal) {
        setAuthData({
          ...authData,
          balance: {
            ...authData.balance,
            USDT: response.remainBal,
          },
        });
      }

      toast.success(response.message);
      props?.type != 1 && props.refreshWithHis();
      handleWithMdl(false);
    }
  };

  return (
    <>
      {props?.type == 1 ?
        <button className='btn-red' onClick={() => handleWithMdl(true)}>Withdraw</button>
        : <button className='btn-dark-orange w-100' onClick={() => handleWithMdl(true)}>Withdraw USDT</button>
      }
      <Modal show={showMdl} centered >
        <Modal.Header>
          <div>
            {usdtWithRule?.maxUsdtWithTime <= usdtWithRule?.totalWithTime ? (
              <h5 className="mb-0 text-white text-20">
                <span className="text-warning">
                  <i className="fa fa-info-circle"></i> Your withdrawal limit has
                  been reached. You can make another withdrawal after 24 hours
                </span>
              </h5>
            ) : (
              <>
                <h5 className="mb-0 text-black">
                  {authData?.kycStatus != 1 ? (
                    <span className="text-warning text-20">
                      <i className="fa fa-info-circle"></i> Complete Your KYC
                      first{" "}
                      <a href="/kyc">
                        <b className="text-warning">Click Here</b>
                      </a>
                    </span>
                  ) : !authData?.state ? (
                    <span className="text-warning">
                      <i className="fa fa-info-circle"></i> Please fillup your
                      state in profile section.
                    </span>
                  ) : !withPinSt ? (
                    <span className="text-warning">
                      <i className="fa fa-info-circle"></i> Withdrawal password
                      required to make your crypto withdrawals more secure.{" "}
                      <Link href="/profile">
                        <b className="text-warning">Click Here</b>
                      </Link>
                    </span>
                  ) : (
                    "Send USDT Withdraw Request"
                  )}
                </h5>

                {usdtWithRule?.maxUsdtWithTime > 0 ? (
                  <p className="mb-0 text-16 text-gray">
                    You can withdrawal maximum {usdtWithRule.maxUsdtWithTime}{" "}
                    times in 24 Hours
                  </p>
                ) : (
                  ""
                )}
              </>
            )}
          </div>
        </Modal.Header>

        <Modal.Body>
          <div className={"col-md-12 "}>
            {!withPinSt ||
              authData?.kycStatus != 1 ||
              !authData?.state ||
              usdtWithRule?.maxUsdtWithTime <= usdtWithRule?.totalWithTime ? (
              <div className="withoverlay"></div>
            ) : (
              ""
            )}

            <div
              className={
                "row text-start " +
                (!withPinSt ||
                  !authData?.state ||
                  authData?.kycStatus != 1 ||
                  usdtWithRule?.maxUsdtWithTime <= usdtWithRule?.totalWithTime
                  ? "withopecity"
                  : "")
              }
            >
              <div className="col-md-12">
                <div className="form-group mb-3">
                  <label className="mb-1">
                    Select Withdraw Address
                  </label>

                  <select
                    className="form-control"
                    value={withdata.address}
                    onChange={(e) =>
                      setWithdata({ ...withdata, address: e.target.value })
                    }
                  >
                    <option value="">Whitelisted Withdraw Address</option>
                    {whiteAddressList.map((a, k) => {
                      return (
                        <option key={k} value={a.address}>
                          {a.address}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div className="col-md-12">
                <div className="form-group mb-3">
                  <label className="mb-1 w-100">

                    USDT Amount{" "}
                    <span className="float-end text-success">

                      Min {"$" + usdtWithRule?.minWithAmt},Max{" "}
                      {"$" + usdtWithRule?.maxWithAmt}

                    </span>

                  </label>

                  <div className="input-group">
                    <input
                      type="text"
                      onKeyDown={(e) =>
                        e.key === "Enter" && sendWithReq()
                      }
                      className="form-control border-end-0"
                      placeholder="Enter Amount"
                      value={withdata.amount}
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
                        setWithdata({
                          ...withdata,
                          amount:
                            parseFloat(usdtWithRule?.maxWithAmt) >
                              parseFloat(authData?.balance?.USDT)
                              ? authData?.balance?.USDT
                              : usdtWithRule?.maxWithAmt,
                        })
                      }
                    >
                      <b>Max</b>
                    </div>
                  </div>

                  <p className="float-end mb-0 text-primary">Fee : ${withFee}</p>
                </div>

                <div className="form-group">
                  <div className="custom-checkbox mb-3 checkbox-info">
                    <input
                      type="checkbox"
                      checked={withdata.terms ? true : false}
                      onChange={(e) =>
                        setWithdata({
                          ...withdata,
                          terms: e.target.checked,
                        })
                      }
                      className="br-primary cursor-pointer form-check-input mt-3"
                      id="customCheckBox3"
                      required
                    />

                    <label
                      className="form-check-label cursor-pointer text-green"
                      htmlFor="customCheckBox3"
                    >
                      Withdrawals are approved within a 30-minute cycle, between
                      9am to 9pm.
                    </label>
                  </div>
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
                    onKeyDown={(e) =>
                      e.key === "Enter" && sendWithReq()
                    }
                    maxLength={4}
                    className="form-control"
                    placeholder="Enter Pin"
                    value={withdata.pin}
                    onChange={(e) =>
                      setWithdata({
                        ...withdata,
                        pin: e.target.value
                          .replace(/[^0-9]/g, "")
                          .replace(/(\..*)\./g, "$1"),
                      })
                    }
                  />
                </div>
              </div>

              {/* Remark */}
              <div className="col-md-12">
                <div className="form-group mb-3">
                  <label className="mb-1">
                    Remark
                  </label>

                  <select
                    className="form-control"
                    value={withdata.remark}
                    onChange={(e) =>
                      setWithdata({
                        ...withdata,
                        remark: e.target.value,
                      })
                    }
                  >
                    <option value="">Select Remark</option>
                    <option value="Personal Use">Personal Use</option>
                  </select>
                </div>
              </div>

              {/* Email OTP */}
              <div className="col-md-6">
                <div className="form-group mb-0">
                  <label className="mb-1">
                    Email OTP
                  </label>

                  <input
                    type="text"
                    onKeyDown={(e) =>
                      e.key === "Enter" && sendWithReq()
                    }
                    maxLength={6}
                    className="form-control"
                    placeholder="Email OTP"
                    value={withdata.emailOtp}
                    onChange={(e) =>
                      setWithdata({
                        ...withdata,
                        emailOtp: e.target.value
                          .replace(/[^0-9]/g, "")
                          .replace(/(\..*)\./g, "$1"),
                      })
                    }
                  />

                  <div
                    className={
                      "mt-1 text-end text-custom " +
                      (!emailOtptime ? "cursor-pointer" : "")
                    }
                    onClick={() => {
                      !emailOtptime && sendEmailOtp();
                    }}
                  >
                    <span className="text-primary">
                      {emailLoader ? (
                        <i className="fa fa-spin spinner-border otpSpin"></i>
                      ) : (
                        ""
                      )}
                      {emailOtptime ? "Resend after " : "Send OTP"}{" "}
                      {emailOtptime}
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile OTP / 2FA */}
              <div className="col-md-6">
                <div className="form-group">
                  <label className="mb-1">

                    {isTwoFaon ? "2FA Code" : "Mobile OTP"}

                  </label>

                  <input
                    type="text"
                    onKeyDown={(e) =>
                      e.key === "Enter" && sendWithReq()
                    }
                    maxLength={6}
                    className="form-control"
                    placeholder={isTwoFaon ? "2FA Code" : "Mobile OTP"}
                    value={withdata.mtOtp}
                    onChange={(e) =>
                      setWithdata({
                        ...withdata,
                        mtOtp: e.target.value
                          .replace(/[^0-9]/g, "")
                          .replace(/(\..*)\./g, "$1"),
                      })
                    }
                  />

                  {!isTwoFaon ? (
                    <div
                      className={
                        "mt-1 text-end text-custom " +
                        (!mobileOtptime ? "cursor-pointer" : "")
                      }
                      onClick={() => {
                        !mobileOtptime && sendMobileOtp();
                      }}
                    >
                      <span className="text-primary">
                        {mobileLoader ? (
                          <i className="fa fa-spin spinner-border otpSpin"></i>
                        ) : (
                          ""
                        )}
                        {mobileOtptime ? "Resend after " : "Send OTP"}{" "}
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
          <div className="row mt-4">
            {withPinSt &&
              authData?.kycStatus == 1 &&
              authData?.state &&
              usdtWithRule?.maxUsdtWithTime > usdtWithRule?.totalWithTime ? (
              <div className="col-md-6">
                <button
                  className="btn-dark-orange w-100 m-auto"
                  onClick={() => sendWithReq()}
                  disabled={addWAddLoader}
                >
                  <i
                    className={
                      addWAddLoader ? "p-1 fa fa-spin spinner-border" : ""
                    }
                  ></i>{" "}
                  Submit
                </button> </div>
            ) : (
              ""
            )}
            <div className="col-md-6 m-auto">
              <button className="btn-outline-secondary w-100" disabled={addWAddLoader} onClick={() => { !addWAddLoader && handleWithMdl(0) }}>Cancel</button>
            </div>
          </div>
        </Modal.Body>


      </Modal>
    </>
  );
};

export default UsdtWithdrawRequest;
