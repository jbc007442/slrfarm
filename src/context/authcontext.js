'use client'
import { getAuth, setAuth, setCookieData } from "@/utils/comman";
import { useRouter } from "next/navigation";
import { createContext, useEffect, useState } from "react";
export const ContextData = createContext();
function Authcontext({ children }) {
    const router = useRouter()
    const [authData, setAuthData] = useState({email:'',username:'',balance:{},referralCode:'',istwofa:0,nickname:'',kycStatus:0,isSetWithPin:'',state:''});
    const [pageLoader,setPageLoader] = useState(true);
    const [isLogout,setIsLogout] = useState(false);
    let authtkn = getAuth()
    const getuserDetail = async() =>{
        let response = await fetch(process.env.API_URL+"get-userdetails", {
          method: 'POST',
          headers:{'content-type': 'application/json','Authentication':'Bearer '+authtkn},
          body:JSON.stringify({
              a:0
          })
      });
      if(response.status == 200){
        response = await response.json()
        setAuthData(response.data)
      }else{
        response = await response.json()
        if(response?.message == 'Unauthorized'){
            setAuth('')
            setCookieData("openAirdropPopup",'false')
            router.push('/auth/login')
        }
      }
    }
    useEffect(()=>{
      if(authtkn){
        getuserDetail()
      }
    },[authtkn,router.asPath])
    useEffect(()=>{
      if(isLogout){
        setAuth('')
        setCookieData("openAirdropPopup",'false')
        router.push('/auth/login')
      }
    },[isLogout])
    return (
      <ContextData.Provider value={{ authData, setAuthData,pageLoader,setPageLoader,isLogout,setIsLogout }}>
        {children}
      </ContextData.Provider>
    );
  }
export default Authcontext