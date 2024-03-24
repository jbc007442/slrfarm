import Layout from "@/components/user/include/Layout"
import LendingLayout from "@/components/landing/Layout"
import ReferralLayout from "@/components/referral/Layout"
import AuthLayout from "@/components/user/auth/Layout"
import {useRouter} from "next/router"
import Authcontext from "@/context/authcontext"
export default function App({ Component, pageProps }) {
   let router = useRouter()
   if(router?.pathname == '/' || router?.pathname == '/terms-condition'){
   return <Authcontext><LendingLayout><Component {...pageProps} /></LendingLayout></Authcontext>
  }else if(router?.pathname == '/referral'){
    return <Authcontext><ReferralLayout><Component {...pageProps} /></ReferralLayout></Authcontext>
   }else if(router?.pathname.includes('auth')){
    return <Authcontext><AuthLayout><Component {...pageProps} /></AuthLayout></Authcontext>
   }else{
   return <Authcontext><Layout><Component {...pageProps} /></Layout></Authcontext>
  }
  
}
