import Layout from "@/components/user/include/Layout"
import LendingLayout from "@/components/landing/Layout"
import {useRouter} from "next/router"
export default function App({ Component, pageProps }) {
   let router = useRouter()
   console.log('router ->',router)
   if(router?.pathname == '/'){
   return <LendingLayout><Component {...pageProps} /></LendingLayout>
   }else{
   return <Layout><Component {...pageProps} /></Layout>
  }
  
}
