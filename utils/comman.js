import moment from "moment"
import { setCookie,getCookie  } from 'cookies-next';
export  function checkEmail(str){
    return str.match(/^[a-z_0-9]+(\.[a-z0-9]+)*@[a-z0-9]+(\.[a-z0-9]+)*(\.[a-z]{2,3})$/)
  }
  export  function checkUserName(str){
    return true
  }
  export  function toFloat(amt,decimal = 8){
    return parseFloat(parseFloat(amt).toFixed(decimal))
  }
  export function dateconvert(date){
     return moment(new Date(date).getTime()).format("Do MMM YYYY, h:mm a");
  }
  export function datetimeconvert(date){
     return moment(new Date(date*1000).getTime()).format("Do MMM YYYY, h:mm a");
  }
  export function filterdate(date){
    return new Date(date).getFullYear()+'-'+(parseInt(new Date(date).getMonth()) + 1)+'-'+new Date(date).getDate();

  }
  export function get_currenttime(){
    return Math.floor(Date.now() / 1000)

  }

  export function setAccountVerifyToken(token){
    return setCookie('infaccverify',token,{ path: '/', domain: 'localhost' })
  }
  export function getAccountVerifyToken(){
    return getCookie('infaccverify') ? getCookie('infaccverify') : ''
  }
  export function setAuth(token){
    return setCookie('infivdfweauthck',token,{ path: '/', domain: 'localhost' })
  }
  export function getAuth(){
    return getCookie('infivdfweauthck')
  }