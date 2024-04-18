import {createCaptcha} from '@tokensuite/react-slider-captcha-v2-core';
import Cookies from 'cookies'
 const Create = async(req, res)=>{
  const cookies = new Cookies(req, res)
  createCaptcha()
    .then((resp) => {
      cookies.set('captcha', resp.solution, {
        httpOnly: true
    })
      res.status(200).send(resp.data);
    })
    .catch((err) => {
      res.status(500).send(err);
    });
}
export default Create