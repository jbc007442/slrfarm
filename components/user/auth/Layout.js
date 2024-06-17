import Head from "next/head"
import { useRouter } from "next/router"
const Layout = (props) =>{
    const router = useRouter()
   return <>
        <Head>
      <title>INFLIV - भारत का Live & Transparent Crypto Exchange</title>
      <meta charSet="utf-8"/>
    <meta httpEquiv="X-UA-Compatible" content="IE=edge"/>
    <meta name="keywords" content=""/>
	<meta name="author" content=""/>
	<meta name="robots" content=""/>
    <meta name="viewport" content="width=device-width,initial-scale=1"/>
    <link rel="icon" type="image/png" sizes="16x16" href="/assets/logo/favicon.png"/>
    <link rel="icon" type="image/png" sizes="16x16" href="images/favicon.png"/>
	<link href="/assets/user/vendor/bootstrap-select/dist/css/bootstrap-select.min.css" rel="stylesheet"/>
    <link href="/assets/user/css/style.css" rel="stylesheet"/>
    <script src="/assets/user/vendor/global/global.min.js"></script>
    <script src="/assets/user/vendor/bootstrap-select/dist/js/bootstrap-select.min.js"></script>
    <script src="/assets/user/js/custom.js"></script>
    <script src="/assets/user/js/deznav-init.js"></script> 
    <script src="/assets/user/js/demo.js"></script>

      </Head>
      <div className="authincation h-100 vh-100 demo-wrap">
        <div className="container h-100">
            <div className="row justify-content-center h-100 align-items-center">
                <div className={router.pathname == "/auth/register" ? "col-12 col-md-12 col-xl-7" : "col-12 col-md-8 col-xl-5"}>
                    <div className="authincation-content">
                        <div className="row no-gutters">
                            <div className="col-xl-12">
                                <div className="auth-form">
									<div className="text-center mb-3">
										<a href="/" className="brand-logo">
											<img src="/assets/logo/logo.png" className="authlogo"/>
										</a>
									</div>
          {props.children}
          </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
   </>
     
   
}
export default Layout