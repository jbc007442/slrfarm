import {verifyCaptcha} from '@tokensuite/react-slider-captcha-v2-core';
import Cookies from 'cookies'
const Verify =  async(req, res)=>{
  const cookies = new Cookies(req, res)
  console.log("cookies.get('captcha')",cookies.get('captcha'))
  verifyCaptcha(cookies.get('captcha'), req.body).then(function (verification) {
    res.status(200).send(verification);
  });
}
export default Verify