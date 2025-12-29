import moment from "moment"
import { setCookie,getCookie  } from 'cookies-next';
var ethereum_address = require("ethereum-address");

export  function checkEmail(str){
    return str.match(/^[a-z_0-9]+(\.[a-z0-9]+)*@[a-z0-9]+(\.[a-z0-9]+)*(\.[a-z]{2,3})$/)
  }
  export  function checkFullname(str){
    return str.match(/^[a-zA-Z\s'-]+$/)
  }
  export  function checkIfscCode(str){
    return str.match(/^[A-Z]{4}0[A-Z0-9]{6}$/)
  }
  export  function checkUserName(str){
    return str.match(/^[a-zA-Z0-9_]{5,15}$/)
  }
  export  function checkNickname(str){
    return str.match(/^[a-zA-Z'-]+$/)
  }
  export  function toFloat(amt,decimal = 4){
    const multiplier = Math.pow(10, decimal);
    // return Math.floor(amt * multiplier) / multiplier
    return parseFloat(parseFloat(amt).toFixed(decimal))
  }
  export function dateconvert(date){
     return moment(new Date(date*1000).getTime()).format("Do MMM YYYY, h:mm a");
  }
  export function dateconverttime(date){
    return moment(new Date(date*1000).getTime()).format("HH:mm:ss");
 }
  export function get_currenttime(){
    return Math.floor(Date.now() / 1000)

  }

  export function setAccountVerifyToken(token){
    return setCookie('infaccverify',token,{ path: '/', domain: (process.env.MODE_TYPE == 'SERVER_DEV' ? 'slrfarm.infliv.in' : (process.env.MODE_TYPE == 'SERVER_PROD' ? 'www.infliv.in' : process.env.MODE_TYPE)) })
  }
  export function getAccountVerifyToken(){
    return getCookie('infaccverify') ? getCookie('infaccverify') : ''
  }
  export function setAuth(token){
    return setCookie('infivdfweauthck',token,{ path: '/', domain: (process.env.MODE_TYPE == 'SERVER_DEV' ? 'slrfarm.infliv.in' : (process.env.MODE_TYPE == 'SERVER_PROD' ? 'www.infliv.in' : process.env.MODE_TYPE)) })
  }
  export function setCookieData(name,value){
    return setCookie(name,value,{ path: '/', domain: (process.env.MODE_TYPE == 'SERVER_DEV' ? 'slrfarm.infliv.in' : (process.env.MODE_TYPE == 'SERVER_PROD' ? 'www.infliv.in' : process.env.MODE_TYPE)) })
  }
  export function getCookieData(name){
    return getCookie(name) ? getCookie(name) : ''
  }
  export function getAuth(){
    return getCookie('infivdfweauthck')
  }
 export function filterdate(date,type){
   let time = type == 1 ? '23:59:59' : '00:00:00'
   return Math.floor(new Date(new Date(date).getFullYear()+'-'+(parseInt(new Date(date).getMonth()) + 1)+'-'+new Date(date).getDate()+' '+time).getTime() / 1000);

 }
 export function calTimeDiff(startTime, endTime) {
  const startDate = new Date(startTime*1000);
  const endDate = new Date(endTime*1000);
  let timeDifference = endDate - startDate;
  if(timeDifference >= 0){
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    timeDifference -= days * (1000 * 60 * 60 * 24);
    const hours = Math.floor(timeDifference / (1000 * 60 * 60));
    timeDifference -= hours * (1000 * 60 * 60);
    const minutes = Math.floor(timeDifference / (1000 * 60));
    timeDifference -= minutes * (1000 * 60);
    const seconds = Math.floor(timeDifference / 1000);
    return {
      days,
      hours,
      minutes,
      seconds
    };
  }else{
    return '';
  }
}
export function isValidWalletAddress(address){
  return ethereum_address.isAddress(address) ? true : false
}
export function truncEmail(email){
  if(email != '-'){
     let e = email.split("@")
     return e[0].substr(0,3)+'....@'+e[1]
  }else{
    return '-'
  }
}
//export function formatCurrency(amount){
//  let currencyFormat=new Intl.NumberFormat('en-US', {
//    style: 'currency',
//    currency: 'INR',
//  })
//  return currencyFormat?.format((amount)) || 0
//}
export function formatCurrency(amount){
  if(amount){
    let amt = amount.toString().split('.')
    return (new Intl.NumberFormat().format(amt[0]))+(amt[1] ? '.'+amt[1] : '')
  }
  return 0
}