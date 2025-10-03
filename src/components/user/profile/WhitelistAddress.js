import {getAuth } from "@/utils/comman";
import { useState,useContext,useEffect  } from "react"
import toast from 'react-hot-toast';
import {ContextData} from "@/context/authcontext"
import {CopyToClipboard} from 'react-copy-to-clipboard';
import AddWhitelistAddress from "@/components/user/profile/AddWhitelistAddress";
const WhitelistAddress = (props) =>{
    const {setPageLoader,setIsLogout} = useContext(ContextData)
    const [whiteAddress,setWhiteAddress] = useState([])
    const [showMdl,setShowMdl] = useState(false)
    const [withPrimaryAdd,setWithPrimaryAdd] = useState('')
    const [depositPrimaryAdd,setDepositPrimaryAdd] = useState('')
    const [primaryAddresses,setPrimaryAddresses] = useState({deposit:'',withdraw:''})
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
          let depAdd = response.data?.filter((a)=>a.isDepositPrimary == 1)
          let withAdd = response.data?.filter((a)=>a.isWithdrawPrimary == 1)
          setPrimaryAddresses({deposit:(depAdd.length > 0 ? depAdd[0]['address'] : ''),withdraw:(withAdd.length > 0 ? withAdd[0]['address'] : '')})
          setDepositPrimaryAdd((depAdd.length > 0 ? depAdd[0]['address'] : ''))
          setWithPrimaryAdd((withAdd.length > 0 ? withAdd[0]['address'] : ''))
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

    const [depPriLoader,setDepPriLoader] = useState(false)
    const setDepositPrimary = async() =>{
        if(depPriLoader) return false
        if(!depositPrimaryAdd){
            toast.error("Select Address")
            return false
        }
        setDepPriLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"set-primary-address", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:1,
                address:depositPrimaryAdd
            })
        });
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                setDepPriLoader(false)
               toast.error(response.message)
            }
        }else{
            getWhiteListAddress()
            setDepositPrimaryAdd('')
            response = await response.json()
            toast.success(response.message)
            setDepPriLoader(false)
            
        }
    }
    const [withPriLoader,setWithPriLoader] = useState(false)
    const setWithdPrimary = async() =>{
        if(depPriLoader) return false
        if(!withPrimaryAdd){
            toast.error("Select Address")
            return false
        }
        setWithPriLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL+"set-primary-address", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                type:2,
                address:withPrimaryAdd
            })
        });
        if(response.status != 200){
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }else{
                setWithPriLoader(false)
               toast.error(response.message)
            }
        }else{
            getWhiteListAddress()
            setWithPrimaryAdd('')
            response = await response.json()
            toast.success(response.message)
            setWithPriLoader(false)
            
        }
    }
    return <>
        <div className="col-xl-12 mb-3 ">
            <div className="card">
                <div className="card-header pb-2 d-block  flex-wrap border-0">
                    <div className="row ">
                        <div className="col-md-7">
                            <h4 className="text-grediant">Whitelist Addresses</h4>
                        </div>
                        {whiteAddress.length < 10 ?
                        <div className="col-md-5 text-right">
                            <button className="btn-blue" onClick={()=>setShowMdl(true)}>Add Address</button>
                        </div>
                        :''}
                        {whiteAddress.length <= 0 ?
                        <div className="col-md-12">
                            <p className="text-danger"><i className="fa fa-info-circle mb-0"></i> You need to whitelist your crypto wallet address to deposit.</p>
                        </div>: ''}
                    </div>
                </div>
                <div className="card-body pt-2 mt-3">
                    <div className="row">
                       
                        {whiteAddress.map((a,k)=>{
                            return <div className="col-md-12  mb-3" key={k}>
                                <span className="whitelistbox d-flex">
                                    <span className="whitelistadd">{a.address}</span>
                                    <CopyToClipboard text={a.address} onCopy={() => toast.success("Address Copied")}><span className="whitelistcpy"><i className="fa fa-copy pl-3 cursor-pointer"></i></span></CopyToClipboard></span>
                            </div>
                        })}
                        {whiteAddress.length <= 0 ?
                            <div className="col-md-12 text-center">
                                <img src="/assets/images/nodata.png" className="nodataimg"/>
                                <p><b className="text-light">Whitelist Addresses Not Found</b></p>
                            </div>
                        :''}
                    </div>
                </div>
            </div>
        </div>
        <div className="col-xl-12">
            <div className="card mb-3">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-title section-title-center">
                            <h3 className="wow fadeInUp text-grediant mb-2">Set Primary Wallet  Address</h3>
                             {!primaryAddresses?.deposit || !primaryAddresses?.withdraw ? <h6 className="wow fadeInUp subheading mb-3" data-wow-delay="0.2s" data-cursor="-opaque">
                            <i className="fa fa-info-circle mb-0"></i> You need to set a primary wallet address before {!primaryAddresses?.deposit && !primaryAddresses?.withdraw ? 'deposit & withdrawal' : (!primaryAddresses?.deposit ? 'deposit' : 'withdrawal')}.
                            </h6> :''}
                        </div>
                    </div>
                </div>
                <div className="card-body pt-2 mt-3">
                    <div className="row">
                        <div className="col-md-9">
                            <div className="form-group mb-3">
                                <label className="mb-1"><strong>Deposit Primary {primaryAddresses?.deposit ? '('+primaryAddresses?.deposit.substr(0,5)+'.....'+primaryAddresses?.deposit.substr(-5)+')' : ''}</strong></label>
                                <select className="form-control" value={depositPrimaryAdd} onChange={(e)=>setDepositPrimaryAdd(e.target.value)}>
                                    <option value="">Select Address</option>
                                    {whiteAddress.map((a,k)=>{
                                    return <option key={k} value={a.address}>{a.address}</option>
                                    })}
                                </select>
                            </div>
                        </div>
                        <div className="col-md-3 align-content-center">
                            <button className=" btn-blue" onClick={()=>setDepositPrimary()} disabled={depPriLoader || primaryAddresses?.deposit == depositPrimaryAdd}><i className={(depPriLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Set</button>
                        </div>
                    </div>
                    <div className="row mt-2">
                            <div className="col-md-9">
                                 <div className="form-group mb-3">
                                    <label className="mb-1"><strong>Withdraw Primary {primaryAddresses?.withdraw ? '('+primaryAddresses?.withdraw.substr(0,5)+'.....'+primaryAddresses?.withdraw.substr(-5)+')' : ''}</strong></label>
                                    <select className="form-control" value={withPrimaryAdd} onChange={(e)=>setWithPrimaryAdd(e.target.value)}>
                                        <option value="">Select Address</option>
                                        {whiteAddress.map((a)=>{
                                        return <option value={a.address}>{a.address}</option>
                                        })}
                                    </select>
                                </div>
                            </div>
                            <div className="col-md-3 align-content-center">
                            <button className="btn-blue" onClick={()=>setWithdPrimary()} disabled={withPriLoader ||  primaryAddresses?.withdraw == withPrimaryAdd}><i className={(withPriLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Set</button>
                            </div>
                    </div>
                </div>
            </div>
        </div>
        <AddWhitelistAddress showMdl={showMdl} setShowMdl={setShowMdl} userData={props.userData}  />
    </>
 }
 export default WhitelistAddress