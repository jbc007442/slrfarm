import {getAuth } from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast, { Toaster } from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import {CopyToClipboard} from 'react-copy-to-clipboard';
export default function Wallet() {
    const {setPageLoader,setIsLogout,authData} = useContext(ContextData)
    const [whiteAddress,setWhiteAddress] = useState([])
    const getWhiteListAddress = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-whitelist-address", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			a:1
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setWhiteAddress(response.data)
          setPageLoader(false)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	}
    useEffect(()=>{
        getWhiteListAddress()
    },[])
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">Wallet</h3>
				</div>
				<div className="row">
                    <div className="col-xl-12">
						<div className="card">
                            <div className="card-header pb-2 d-block  flex-wrap border-0">
                                <div className="row">
                                    <div className="col-md-8">
                                        <h4 className="fs-20 text-black">Whitelist Addresses</h4>
                                    </div>
                                    <div className="col-md-4 text-right">
                                        <button className="btn btn-common">Add Address</button>
                                    </div>
                                </div>
                            </div>
                            <div className="card-body pt-2">
                                <div className="row">
                                    {whiteAddress.map((a,k)=>{
                                        return <div className="col-md-4 d-flex mb-3" key={k}>
                                            <span className="whitelistbox"><span className="whitelistadd">{a}</span><CopyToClipboard text={a} onCopy={() => toast.success("Address Copied")}><span><i className="fa fa-copy pl-3 cursor-pointer"></i></span></CopyToClipboard></span>
                                        </div>
                                    })}
                                    {whiteAddress.length <= 0 ?
                                        <div className="col-md-12 text-center">
                                            <img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
                                            <p><b className="text-black">Whitelist Addresses Not Found</b></p>
                                        </div>
                                    :''}
                                </div>
                            </div>
						</div>
					</div>
				</div>
			</div>
		</div></>	 
    )
}