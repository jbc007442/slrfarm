
import { useEffect,useContext, useState } from "react"
import {getAuth} from "@/utils/comman"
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
        <div className="card-body">
			<div className="mb-4"><h3>My Active VLPs</h3></div>
			<div className="activeinc-box pt-3">
			{activeDataLoader ? 
					<div className="preDataLoader h-300"><i class="fa fa-spin spinner-border"></i></div>
				:<>
				<div className="mb-5 row">
					<div className="col-md-7 m-auto">
						<div className="row">
							<div className="col-md-7 text-center self-vlp">
								<div className="row">
                                     <div className="col-md-6">
										<div className="active-er">
											<div><span class="activeincome-heading">Team Liquid VLP</span></div>
											<div><span class="activeincome-data">{activeEarning?.totalAcEar} VLP</span></div>
										</div>
									 </div>
									 <div className="col-md-6">
									    <div className="active-er">
											<div><span class="activeincome-heading">Self VLPs</span></div>
											<div><span class="activeincome-data">{activeEarning?.vlpFromSelf} VLP</span></div>
										</div>
									 </div>
								</div>
							</div>
							<div className="col-md-4 text-center vlpbalbox">
								<div><span class="activeincome-heading">Balance</span></div>
								<div><span class="activeincome-data">{activeEarning?.vlpBalance} VLP</span></div>
							</div>
						</div>
					</div>
				</div>
				<div className="row activeincome">
					{activeEarning?.data?.map((e,k)=>{
						return <div className="col-md-2 text-center" key={k}>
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