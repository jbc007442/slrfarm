import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat,dateconvert } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import Modal from 'react-bootstrap/Modal';
import CountFillingDays from "@/components/user/farm/CountFillingDays";
import CountLockingDays from "@/components/user/farm/CountLockingDays";
export default function Farming() {
	const {setPageLoader,setIsLogout,authData,setAuthData} = useContext(ContextData)
	const [planList,setPlanList] = useState([])
	const [gstPerc,setGstPerc] = useState(0)
	const [showMdl,setShowMdl] = useState(false)
	const [stakeLoader,setStakeLoader] = useState(false)
	const [openbox,setOpenbox] = useState(-1)
	const [openSubbox,setOpenSubbox] = useState(-1)
	const [cfmData,setCfmData] = useState({fee:0,gst:0,totalFee:0,farmName:'',farmId:''})
	const [activeFarmLoader,setActiveFarmLoader] = useState(false)
	const [activeFarmData,setActiveFarmData] = useState([])
	const [fillStakeMdl,setFillStakeMdl] = useState(false)
	const [fillStakeLoader,setFillStakeLoader] = useState(false)
	const [cfmStakeData,setCfmStakeData] = useState({remainStake:0,farmName:'',userfarmId:''})
	
	const getPlanList = async() =>{
        let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-farmPlanList", {
			method: 'POST',
			headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
			body:JSON.stringify({
				a:1
			})
		});
		if(response.status == 200){
			response = await response.json()
			setPlanList(response.data)
			setGstPerc(response.gstPer)
		}else{
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
    useEffect(()=>{
		getPlanList()
		setPageLoader(false)
	},[])
	const handleBuyMdl = (t,index = -1) =>{
		setStakeLoader(false)
		setCfmData({fee:0,gst:0,totalFee:0,farmName:'',farmId:''})
       if(t == 1){
		    let fee = planList[index]['feeAmount']
			let name = planList[index]['name']
		    let gstFee = gstPerc > 0 ? toFloat((fee * gstPerc) / 100,2) : 0
			setCfmData({fee:fee,gst:gstFee,totalFee:toFloat(toFloat(fee) + gstFee,2),farmName:name,farmId:planList[index]['_farm']})
			if(toFloat(authData?.balance?.INR) < toFloat(toFloat(fee) + gstFee,2)){
                toast.error("INR balance is insufficiant")
				return false
			}
		    setShowMdl(true)
	   }else{
		setShowMdl(false)
	   }
	}
	const stakeInFarm = async() =>{
		if(stakeLoader || !cfmData.farmId){
			return false
		}
		setStakeLoader(true)
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"add-to-stake", {
			method: 'POST',
			headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
			body:JSON.stringify({
				_farmId:cfmData.farmId
			})
		});
		if(response.status == 200){
			setStakeLoader(false)
			response = await response.json()
			toast.success(cfmData.farmName+" farm has been active successfully")
			setCfmData({fee:0,gst:0,totalFee:0,farmName:'',farmId:''})
			if(response.data){
			setAuthData({...authData,balance:{...authData.balance,INR:response.data}})
			}
			handleBuyMdl(0)
			getPlanList()
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}else{
				setStakeLoader(false)
                toast.error(response.message)
			}
		}
	}
	const getActiveFarmData = async(k) =>{
		if(activeFarmLoader){ return false}
		setOpenSubbox(-1)
		if(openbox != k){
			setActiveFarmLoader(true)
			let authTkn = getAuth()
			let response = await fetch(process.env.API_URL+"user-farm-data", {
				method: 'POST',
				headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
				body:JSON.stringify({
					_farmId:planList[k]['_farm']
				})
			});
			if(response.status == 200){
				setActiveFarmLoader(false)
				response = await response.json()
				setActiveFarmData(response.data)
				setOpenbox(k)
			}else{
				response = await response.json()
				if(response.message == 'Unauthorized'){
					setIsLogout(true)
				}else{
					setActiveFarmLoader(false)
					toast.error(response.message)
				}
			}
	    }else{
			setActiveFarmLoader(false)
			setActiveFarmData([])
			setOpenbox(-1)
		}

	}
	const handleFillStakeMdl=(t,name='',remainStake='',userFarm='')=>{
		setFillStakeLoader(false)
        if(t == 1){
			setCfmStakeData({remainStake:remainStake,farmName:name,userfarmId:userFarm})
			setFillStakeMdl(true)
		}else{
			setCfmStakeData({remainStake:'',farmName:'',userfarmId:''})
			setFillStakeMdl(false)
		}
	}
	const fillStake = () =>{

	}
	
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h2 className="font-w600 title mb-2 me-auto ">Farm</h2>
				</div>
				<div className="project-list-group">
						{planList.map((s,k)=>{
						return <div className="card table-responsive" key={k}>
									<div className="d-flex farm-card">
										<div className="my-3 projectrow">
											<h5 className="title font-w600 mb-2 w-maxcontent"><span><b className="text-black">{s.name}</b></span></h5>
											<div className="text-dark w-maxcontent">Filling Period <b>{s.fillPeriod} days</b></div>
										</div>
										<div className="my-3 projectrow">
											<div className="d-flex align-items-center w-maxcontent">
												<div className="project-media">
												    <div className="farm-pkg">
														<span>{s.ticker}</span>
													</div>
												</div>
												<div className="ms-2">
													<span>Maximum Stake</span>
													<h5 className="mb-0 pt-1 font-w50 text-black">{s.maxStakeLimit} {s.ticker}</h5>
												</div>
											</div>
										</div>
										<div className="my-3  projectrow">
											<div className="d-flex align-items-center w-maxcontent">
												<div className="ms-2">
													<h5 className="title font-w600 mb-0">Fee</h5>
													<div className="text-dark"><span>Swap fee : <b>{s.feeAmount} {s.feeTicker} + GST {gstPerc ? "("+gstPerc+"%)" : ""}</b></span></div>
												</div>
											</div>
										</div>
										<div className="my-3 projectrow">
											<div className="d-flex align-items-center w-maxcontent">
												<div className="ms-2">
													<span>Lock for</span>
													<h5 className="mb-0 pt-1 font-w50 text-black">{s.lockingPeriod} days</h5>
												</div>
											</div>
										</div>
										<div className="my-3 projectrow">
											<div className="d-flex align-items-center w-maxcontent">
												<div className="ms-2">
													<span>Reward till</span>
													<h5 className="mb-0 pt-1 font-w50 text-black">{s.rewardPeriod} days</h5>
												</div>
											</div>
										</div>
										<div className="my-3  projectrow">
										    <button className="btn light mt-1 w-maxcontent btn-success btn-sm pt-2 pb-2" onClick={()=>getActiveFarmData(k)}>Details <i className={"fa fa-caret-"+(openbox == k ? 'up' : 'down')}></i></button>
										</div>
									</div>
									<div className={"activefarmbox "+(openbox != k ? 'd-none' : '')}>
										<div className="d-flex farm-card">
										    <div className="my-3 projectrow">
												<button className="btn  btn-outline-dark btn-sm pt-2 pb-2">Get LP</button>
											</div>
											<div className="my-3 projectrow">
												<div><span>Available {s.ticker}</span></div>
												<div className="text-dark"><b>{activeFarmData?.LPbalance} {s.ticker}</b></div>
											</div>
											<div className="my-3 projectrow">
												<div><span>Total Staked {s.ticker}</span></div>
												<div className="text-dark"><b>{activeFarmData?.totalStakeLP} {s.ticker}</b></div>
											</div>
											<div className="my-3 projectrow">
												<div className="ms-2">
													<p className="title font-w600 mb-0">Create New Farm</p>
													<button className="btn btn-sm  btn-success pt-2 pb-2" onClick={()=>handleBuyMdl(1,k)}>Enable Farm</button>
												</div>
											</div>
											<div className="my-3 projectrow">
												<div className="ms-2">
													<p className="title font-w600 mb-0">Active Farm</p>
													<button className="btn btn-info light btn-sm pt-2 pb-2" onClick={()=>setOpenSubbox(openSubbox == k ? -1 : k)}>Farm Details <i className={"fa fa-caret-"+(openSubbox == k ? 'up' : 'down')}></i></button>
												</div>
											</div>
											<div className="my-3 projectrow">
												<button className="btn btn-outline-success btn-sm pt-2 pb-2">Harvest</button>
											</div>
											<div className="my-3 projectrow">
												<div className="ms-2 text-center">
													<span>Earned</span>
													<h5 className="mb-0 pt-1 font-w50 text-black">{activeFarmData?.totalEarn} IFV</h5>
												</div>
											</div>
											
										</div>
										{activeFarmData?.list?.length > 0 ?
										<div className={"stakebox "+(openSubbox != k ? 'd-none' : '')}>
											{activeFarmData.list.map((f,fk)=>{
                                                return <div className="d-flex farm-card" key={fk}>
											    <div className="my-3 projectrow">
													<h5 className="title font-w600 mb-2"><span className="text-black">Farn Enabled</span></h5>
													<div className="text-dark">{dateconvert(f.date)}</div>
												</div>
												<div className="my-3 projectrow">
													<div><span>Max Limit</span></div>
													<div className="text-dark"><b>{f.stakeLimit} {f.ticker}</b></div>
												</div>
												<div className="my-3 projectrow">
													<div><span>Staked</span></div>
													<div className="text-dark"><b>{f.filledStake} {f.ticker}</b></div>
												</div>
												<div className="my-3 projectrow">
													<CountFillingDays fillingEndTime={f.fillPeriodEndOn}/>
												</div>
												<div className="my-3 projectrow">
													<div><span>Remaining LP</span></div>
													<div className="text-dark"><b>{f.remainStake} {f.ticker}</b></div>
												</div>
												<div className="my-3 projectrow">
													<CountLockingDays lockingEndTime={f.lockingPeriodEndOn}/>
												</div>
												<div className="my-3 projectrow">
													<button className="btn btn-warning light mt-1 btn-sm pt-2 pb-2" onClick={()=>handleFillStakeMdl(1,s.name,f.remainStake,f._userfarm)} >Stake {f.ticker}</button>
												</div>
											</div>
											})}
											
										</div>
										:''}
									</div>
								</div>
						})}
					</div>
			</div>
		</div>
		<Modal show={showMdl} centered>
			<Modal.Body><div className="text-center">
				<h6 className="mb-0 text-black-50">Are you sure,You want to stake in <span className="text-black">{cfmData?.farmName}</span> farm with <span className="text-black">{cfmData?.totalFee} INR</span> fee with GST?</h6>
			</div></Modal.Body>
			<Modal.Footer className="justify-content-center">
				<button className="btn btn-dark light btn-sm" onClick={()=>handleBuyMdl(0)}>
					No
				</button>
				<button className="btn btn-success btn-sm" disabled={stakeLoader}  onClick={()=>stakeInFarm()}>
				<i className={(stakeLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Yes
				</button>
			</Modal.Footer>
        </Modal>
		<Modal show={fillStakeMdl} centered>
			<Modal.Body><div className="text-center">
				<h6 className="mb-0 text-black-50">Are you sure,You want to fillup in <span className="text-black">{cfmStakeData?.farmName}</span> farm?</h6>
			</div></Modal.Body>
			<Modal.Footer className="justify-content-center">

				<button className="btn btn-dark light btn-sm" onClick={()=>handleFillStakeMdl(0)}>
					Cancel
				</button>
				<button className="btn btn-success btn-sm" onClick={()=>fillStake()} disabled={fillStakeLoader}>
				<i className={(fillStakeLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Submit
				</button>
			</Modal.Footer>
        </Modal>
		</>	 
    )
}