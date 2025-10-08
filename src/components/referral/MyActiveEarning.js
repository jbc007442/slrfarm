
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
        <div className="card">
			<div className="mb-4"><h3>My Active VLPs</h3></div>
			<div className="pt-3">
			{activeDataLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
				<div className="mb-5 row">
					<div className="col-md-12 col-xl-8  m-auto">
						<div className="row">
							<div className="col-sm-6 col-md-8 col-xl-8 text-center self-vlp">
								<div className="row">
                                     <div className="col-md-6 col-xl-7 mb-1">
										<div className="active-er">
											<div className=" mb-2"><span className="activeincome-heading">Liquid Level VLP</span></div>
											<div><span className="activeincome-data">{activeEarning?.vlpFromRefLiq} VLP</span></div>
										</div>
									 </div>
									 <div className="col-md-6  col-xl-5 mb-1">
									    <div className="active-er">
											<div className="mb-2"><span className="activeincome-heading">Self VLPs</span></div>
											<div><span className="activeincome-data">{activeEarning?.vlpFromSelf} VLP</span></div>
										</div>
									 </div>
								</div>
							</div>
							<div className="col-sm-6 col-md-4 col-xl-4 text-center vlpbalbox d-flex align-items-center justify-content-center">
								<div className="d-grid">
									<span className="activeincome-heading">Balance</span>
									<span className="activeincome-data">{activeEarning?.vlpBalance} VLP</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-12 mb-4 text-center"><h4 className="font-23"> Farm Level VLP</h4></div>
				<div className="row activeincome">
					{activeEarning?.data?.map((e,k)=>{
						return <div className={"col-md-4 col-xl-2 col-sm-6 col-6 text-center "+(k==1 || k==3 ? "vbr-sm" : (k==2 ? "bbr-sm" : ""))} key={k}>
									<div>
										<h5 className="activeincome-heading">{e.name}</h5>
										<p className="activeincome-data">{e.amount} VLP</p>
									</div>
								</div>
					})}
					
				</div></>}
			</div>
		</div>
    </>
 }
 export default MyActiveEarning