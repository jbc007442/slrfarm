'use client'; // Mark as client component due to state and effects

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import toast, { Toaster } from 'react-hot-toast';
import { checkEmail, setAccountVerifyToken } from '@/utils/comman';
import { useRouter } from 'next/navigation';
// import { SliderCaptcha } from '@tokensuite/react-slider-captcha-v2-react';

export default function SignUp() {
  const router = useRouter();
  const reffer = router?.query?.ref ? router.query.ref : '';

  const [ref, setRef] = useState('');
  const [signUpLoader, setSignUpLoader] = useState(false);
  const [passTlg, setPassTlg] = useState(true);
  const [cfmpassTlg, setCfmpassTlg] = useState(true);
  const [capchaTkn, setCapchaTkn] = useState('');
  const [signUpData, setSignUpData] = useState({
    username: '',
    email: '',
    mobile: '',
    code: 'in',
    password: '',
    cfmPassword: '',
    terms: false,
  });

  // Use refs to replace jQuery for password validation
  const er1Ref = useRef(null);
  const er2Ref = useRef(null);
  const er3Ref = useRef(null);
  const er4Ref = useRef(null);
  const er5Ref = useRef(null);

  const getphoneData = (e) => {
    setSignUpData({ ...signUpData, mobile: e });
  };

  let passerror = '';
  const chk_psw = () => {
    let v = signUpData.password;
    const cap = /[A-Z]/;
    const lower = /[a-z]/;
    const digit = /[0-9]/;
    const spchar = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;

    if (!v || v === undefined) {
      [er1Ref, er2Ref, er3Ref, er4Ref, er5Ref].forEach((ref) => {
        ref.current?.classList.add('text-danger');
        ref.current?.classList.remove('text-success');
      });
    } else {
      const c = v.length;
      er1Ref.current?.classList.add(v.match(digit) ? 'text-success' : 'text-danger');
      er1Ref.current?.classList.remove(v.match(digit) ? 'text-danger' : 'text-success');
      er2Ref.current?.classList.add(v.match(lower) ? 'text-success' : 'text-danger');
      er2Ref.current?.classList.remove(v.match(lower) ? 'text-danger' : 'text-success');
      er3Ref.current?.classList.add(v.match(spchar) ? 'text-success' : 'text-danger');
      er3Ref.current?.classList.remove(v.match(spchar) ? 'text-danger' : 'text-success');
      er4Ref.current?.classList.add(c < 8 || c > 32 ? 'text-danger' : 'text-success');
      er4Ref.current?.classList.remove(c < 8 || c > 32 ? 'text-success' : 'text-danger');
      er5Ref.current?.classList.add(v.match(cap) ? 'text-success' : 'text-danger');
      er5Ref.current?.classList.remove(v.match(cap) ? 'text-danger' : 'text-success');

      if (
        er1Ref.current?.classList.contains('text-success') &&
        er2Ref.current?.classList.contains('text-success') &&
        er3Ref.current?.classList.contains('text-success') &&
        er4Ref.current?.classList.contains('text-success') &&
        er5Ref.current?.classList.contains('text-success')
      ) {
        passerror = '';
      } else {
        passerror = 'Password should contain 8 - 32 characters, contains capital, lowercase, number and special character';
      }
    }
  };

  useEffect(() => {
    setRef(reffer);
  }, [reffer]);

  const signFirstStep = async () => {
    if (signUpLoader) return false;

    if (signUpData.username === '') {
      toast.error('Enter Full Name');
      return false;
    } else if (signUpData.email === '') {
      toast.error('Enter email');
      return false;
    } else if (!checkEmail(signUpData.email)) {
      toast.error('Invalid email');
      return false;
    } else if (signUpData.mobile === '' || signUpData.mobile.length < 10) {
      toast.error('Enter mobile number');
      return false;
    } else if (signUpData.password === '') {
      toast.error('Enter password');
      return false;
    } else if (passerror !== '') {
      toast.error(passerror);
      return false;
    } else if (signUpData.cfmPassword === '') {
      toast.error('Enter confirm password');
      return false;
    } else if (signUpData.password !== signUpData.cfmPassword) {
      toast.error('Password & Confirm password not match');
      return false;
    } else if (!signUpData.terms) {
      toast.error('Please accept Term and Condition');
      return false;
    }

    // if (capchaTkn === '') {
    //   toast.error('Please verify you are human');
    //   return false;
    // }

    setSignUpLoader(true);
    let response = await fetch(process.env.API_URL + 'register', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        data: { ...signUpData, refCode: reffer ? reffer : ref },
      }),
    });

    if (response.status !== 200) {
      response = await response.json();
      setSignUpLoader(false);
      toast.error(response.message);
    } else {
      response = await response.json();
      toast.success('Registration successfully');
      setAccountVerifyToken(response.data);
      setTimeout(() => {
        router.push('/auth/verifyaccount');
      }, 1000);
    }
  };

  function verifiedCallback(token) {
    setCapchaTkn(token);
  }

  return (
    <>
      <Toaster />
    <div className='mainPage'>
        <div className='container'>
            <div className='justify-content-center m-auto row authform'>
                <div><Link href="/auth/login"><button className='btn-common wow fadeInUp'  data-wow-delay="0.2s"><i className='fa fa-arrow-circle-left'></i> Back</button></Link></div>
                <div className='col-md-6 align-items-center d-flex'><img className='wow fadeInUp' data-wow-delay="0.2s" src="/assets/images/login.png"/></div>
                <div className='col-md-6'>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title section-title-center">
                            <h3 className="wow fadeInUp">Register</h3>
                            <h6 className="wow fadeInUp mb-5 subheading" data-wow-delay="0.2s" data-cursor="-opaque">
                            Sign up to access a secure trading experience and start earning with our exclusive bonus system. Get started in just a few steps with verified identity protection!
                            </h6>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-3 wow fadeInUp" data-wow-delay="0.3s" data-cursor="-opaque">
                        <div className="col-md-6 mb-3">
                            <div className="form-group">
                                <label className="mb-1">
                                <strong>Full Name</strong>
                                </label>
                                <input
                                type="text"
                                className="form-control"
                                value={signUpData.username}
                                onKeyDown={(e) => e.key === 'Enter' && signFirstStep()}
                                onChange={(e) => setSignUpData({ ...signUpData, username: e.target.value })}
                                placeholder="Enter full name as on PAN card"
                                />
                            </div>
                        </div>
                        <div className="col-md-6 mb-3">
                            <div className="form-group">
                                <label className="mb-1">
                                <strong>Email</strong>
                                </label>
                                <input
                                type="text"
                                className="form-control"
                                value={signUpData.email}
                                onKeyDown={(e) => e.key === 'Enter' && signFirstStep()}
                                onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                                placeholder="Email"
                                />
                            </div>
                        </div>
                        <div className="col-md-6 mb-3">
                            <div className="form-group">
                                <label className="mb-1">
                                <strong>Password</strong>
                                </label>
                                <div className="input-group">
                                <input
                                    type={passTlg ? 'password' : 'text'}
                                    className="form-control"
                                    value={signUpData.password}
                                    onKeyDown={(e) => e.key === 'Enter' && signFirstStep()}
                                    onKeyUp={chk_psw}
                                    onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                                    placeholder="Password"
                                />
                                <div className="input-group-text" onClick={() => setPassTlg(!passTlg)}>
                                    <i className={`fa fa-${!passTlg ? 'eye' : 'eye-slash'}`}></i>
                                </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group">
                                <label className="mb-1">
                                <strong>Confirm Password</strong>
                                </label>
                                <div className="input-group">
                                <input
                                    type={cfmpassTlg ? 'password' : 'text'}
                                    className="form-control"
                                    value={signUpData.cfmPassword}
                                    onKeyDown={(e) => e.key === 'Enter' && signFirstStep()}
                                    onChange={(e) => setSignUpData({ ...signUpData, cfmPassword: e.target.value })}
                                    placeholder="Confirm Password"
                                />
                                <div className="input-group-text" onClick={() => setCfmpassTlg(!cfmpassTlg)}>
                                    <i className={`fa fa-${!cfmpassTlg ? 'eye' : 'eye-slash'}`}></i>
                                </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-12 mb-3">
                            <p className="mb-0 font-12">
                                At least{' '}
                                <span ref={er4Ref} id="er4">
                                8 to 32 characters
                                </span>{' '}
                                long with{' '}
                                <span ref={er5Ref} id="er5">
                                one uppercase letter
                                </span>
                                ,{' '}
                                <span ref={er2Ref} id="er2">
                                one lowercase letter
                                </span>
                                ,{' '}
                                <span ref={er3Ref} id="er3">
                                one special character
                                </span>
                                , and{' '}
                                <span ref={er1Ref} id="er1">
                                one number
                                </span>
                                .
                            </p>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group">
                                <label className="mb-1">
                                <strong>Mobile</strong>
                                </label>
                                <PhoneInput
                                countryCodeEditable={false}
                                searchClass={true}
                                className="w-100"
                                onKeyDown={(e) => e.key === 'Enter' && signFirstStep()}
                                value={signUpData.mobile}
                                country={signUpData.code}
                                onChange={(e) => getphoneData(e)}
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group">
                                <label className="mb-1">
                                <strong>Referral code (Optional)</strong>
                                </label>
                                <input
                                type="text"
                                className="form-control"
                                value={ref}
                                onKeyDown={(e) => e.key === 'Enter' && signFirstStep()}
                                readOnly={reffer ? true : false}
                                onChange={(e) => setRef(e.target.value)}
                                placeholder="Referral Code"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="form-group mt-1  wow fadeInUp" data-wow-delay="0.3s" data-cursor="-opaque">
                        <div className="form-check custom-checkbox mb-3 checkbox-info">
                        <input
                            type="checkbox"
                            checked={signUpData.terms}
                            onChange={(e) => setSignUpData({ ...signUpData, terms: e.target.checked })}
                            className="form-check-input"
                            id="customCheckBox3"
                            required
                        />
                        <label className="form-check-label mt-1" htmlFor="customCheckBox3">
                            I agree{' '}
                            <a target="_blank" href="/assets/terms-condition.pdf">
                            term of use & privacy
                            </a>
                            <a target="_blank" href="/assets/kyc-condition.pdf">
                            , KYC policy
                            </a>
                        </label>
                        </div>
                    </div>
                    {/* <SliderCaptcha
                        create={process.env.BASE_URL + 'api/captcha/create'}
                        verify={process.env.BASE_URL + 'api/captcha/verify'}
                        callback={verifiedCallback}
                    /> */}

                    <div className="col-md-3 col-md-4 m-auto mt-3 wow fadeInUp" data-wow-delay="0.3s" data-cursor="-opaque">
                        <button
                        className="btn-primary-grediant w-100"
                        disabled={signUpLoader}
                        onClick={() => signFirstStep()}
                        >
                        {signUpLoader ? <i className="fa fa-spinner fa-spin"></i> : 'Register'}
                        </button>
                    </div>

                    <div className="new-account mt-2 wow fadeInUp" data-wow-delay="0.3s" data-cursor="-opaque">
                        <p className="mb-0">
                        Already have an account?{' '}
                        <Link href="/auth/login" className="text-primary">
                            Login
                        </Link>
                        </p>
                    </div>
                </div>
           </div>
        </div>
    </div>
    </>
  );
}