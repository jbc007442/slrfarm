
import { useEffect,useContext, useState } from "react"
import {getAuth, toFloat} from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
const MyActiveEarning = () =>{
	const [activeDataLoader,setActiveDataLoader] = useState(true)
	const {setPageLoader,setIsLogout} = useContext(ContextData)
	const [activeEarning,setActiveEarning] = useState([])
	const get_referraldata = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-active-incomedata", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			a:1
		})
		});
		setPageLoader(false)
		if(response.status == 200){
			response = await response.json()
			setActiveEarning(response.data?.activeEarning || [])
			setActiveDataLoader(false)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	useEffect(()=>{
		get_referraldata()
	},[])
    return <>
			{activeDataLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
				<div className="mb-4"><p className="ref-title">My Active VLPs</p></div>
				<div className="mb-3 row">
					<div className="col-md-4 d-flex mb-2">
						<div className="vlpcard">
							<p className="mb-0 text-14 text-gray">Liquid Level VLP</p>
							<p className="mb-0 text-20 text-white">{activeEarning?.vlpFromRefLiq} VLP</p>
						</div>
					</div>
					<div className="col-md-4 d-flex mb-2">
						<div className="vlpcard">
							<p className="mb-0 text-14 text-gray">Self VLPs</p>
							<p className="mb-0 text-20 text-white">{activeEarning?.vlpFromSelf} VLP</p>
						</div>
					</div>
					<div className="col-md-4 d-flex mb-2">
						<div className="vlpcard">
							<p className="mb-0 text-14 text-gray">Balance</p>
							<p className="mb-0 text-20 text-white">{activeEarning?.vlpBalance} VLP</p>
						</div>
					</div>
				</div>
				<div className="fromlevelcard">
					<div className="col-md-12 mb-4"><p className="text-20 text-white mb-0"> Farm Level VLP</p></div>
					<div className="row activeincome">
						{activeEarning?.data?.map((e,k)=>{
							return <div className={"col-md-4 col-xl-2 col-sm-6 col-6 text-center "+(k==1 || k==3 ? "vbr-sm" : (k==2 ? "bbr-sm" : ""))} key={k}>
										<div>
											<h5 className="activeincome-heading">{e.name}</h5>
											<p className="activeincome-data">{e.amount} VLP</p>
										</div>
									</div>
						})}
					</div>
				</div>
				</>}
    </>
 }
 export default MyActiveEarning