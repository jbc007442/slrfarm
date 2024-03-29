import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat,dateconvert, get_currenttime } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import Modal from 'react-bootstrap/Modal';
import CountFillingDays from "@/components/user/farm/CountFillingDays";
import CountLockingDays from "@/components/user/farm/CountLockingDays";
import CountRewardTime from "@/components/user/farm/CountRewardTime";
import Swal from 'sweetalert2';
import {useRouter } from "next/router";
import Link from "next/link";
export default function Farming() {
	const Router = useRouter()
	const {setPageLoader,setIsLogout,authData,setAuthData} = useContext(ContextData)
	const [planList,setPlanList] = useState([])
	const [gstPerc,setGstPerc] = useState(0)
	const [showMdl,setShowMdl] = useState(false)
	const [stakeLoader,setStakeLoader] = useState(false)
	const [openbox,setOpenbox] = useState([])
	const [openSubbox,setOpenSubbox] = useState([])
	const [cfmData,setCfmData] = useState({fee:0,gst:0,totalFee:0,farmName:'',farmId:'',farmKey:-1})
	const [activeFarmLoader,setActiveFarmLoader] = useState(false)
	const [activeFarmData,setActiveFarmData] = useState({})
	const [fillStakeMdl,setFillStakeMdl] = useState(false)
	const [fillStakeLoader,setFillStakeLoader] = useState(false)
	const [cfmStakeData,setCfmStakeData] = useState({remainStake:0,farmName:'',userfarmId:'',farmKey:-1})
	const [stakeAmt,setStakeAmt] = useState(0)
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
			setTimeout(()=>{
				$('[data-toggle="tooltip"]').tooltip()
			},[100])
		}else{
			response = await response.json()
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
		setCfmData({fee:0,gst:0,totalFee:0,farmName:'',farmId:'',farmKey:-1})
       if(t == 1){
		    let fee = planList[index]['feeAmount']
			let name = planList[index]['name']
		    let gstFee = gstPerc > 0 ? toFloat((fee * gstPerc) / 100,2) : 0
			setCfmData({fee:fee,gst:gstFee,totalFee:toFloat(toFloat(fee) + gstFee,2),farmName:name,farmId:planList[index]['_farm'],farmKey:index})
			if(toFloat(authData?.balance?.INR) < toFloat(toFloat(fee) + gstFee,2)){
                toast.error("INR balance is insufficiant")
				return false
			}
		    setShowMdl(true)
	   }else{
		setShowMdl(false)
	   }
	}
	const getActiveFarmData = async(k,isOpen=0) =>{
		console.log('ddddd',k)
		if(activeFarmLoader){ return false}
		if(!openbox[k] || isOpen == 1){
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
				setActiveFarmData({...activeFarmData,[k]:response.data})
				console.log('ind k openbox openSubbox ',k,openbox,openSubbox)
				openbox[k] = true
				setOpenbox([...openbox])
				if(isOpen == 1){
					openSubbox[k] = true
				   setOpenSubbox([...openSubbox])
				}else{
					openSubbox[k] = false
				   setOpenSubbox([...openSubbox])
				}
				setTimeout(()=>{
					$('[data-toggle="tooltip"]').tooltip()
				},[1000])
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
			openbox[k] = false
			setOpenbox([...openbox])
			setActiveFarmLoader(false)
			openSubbox[k] = false
			setOpenSubbox([...openSubbox])
			setActiveFarmData({...activeFarmData,[k]:[]})
			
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
			getActiveFarmData(cfmData.farmKey,1)
			setCfmData({fee:0,gst:0,totalFee:0,farmName:'',farmId:'',farmKey:-1})
			if(response.data){
			   setAuthData({...authData,balance:{...authData.balance,INR:response.data?.INR}})
			}
			setTimeout(()=>{
               Router.push('/farm-activation-history')
			},2000)
			handleBuyMdl(0)
			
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
	
	const handleFillStakeMdl=(t,name='',remainStake='',userFarm='',farmKey=-1)=>{
		setFillStakeLoader(false)
        if(t == 1){
			setCfmStakeData({remainStake:remainStake,farmName:name,userfarmId:userFarm,farmKey})
			setFillStakeMdl(true)
		}else{
			setCfmStakeData({remainStake:'',farmName:'',userfarmId:'',farmKey:-1})
			setFillStakeMdl(false)
		}
	}
	const fillStake = async() =>{
        if(fillStakeLoader || !cfmStakeData.userfarmId || cfmStakeData.farmKey == -1){
			return false
		}
		if(!stakeAmt || stakeAmt == 0){
			toast.error("Enter Amount")
			return false
		}
		if(toFloat(stakeAmt) > toFloat(cfmStakeData.remainStake)){
			toast.error("Your remain amount is "+toFloat(cfmStakeData.remainStake)+" LP")
			return false
		}
		if(toFloat(stakeAmt) > toFloat(authData?.balance?.LP)){
			toast.error("Your LP balance is insufficiant")
			return false
		}
		setFillStakeLoader(true)
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"fill-stake", {
			method: 'POST',
			headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
			body:JSON.stringify({
				_userFarmId:cfmStakeData.userfarmId,
				amount:stakeAmt
			})
		});
		if(response.status == 200){
			setFillStakeLoader(true)
			response = await response.json()
			setActiveFarmLoader(false)
			getActiveFarmData(cfmStakeData.farmKey,1)
			handleFillStakeMdl(0)
			setStakeAmt(0)
			setAuthData({...authData,balance:{...authData.balance,LP:response?.data?.LP}})
			toast.success(response.message)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}else{
				setFillStakeLoader(true)
				toast.error(response.message)
			}
		}

	}
	const openFarmdetails = (k) =>{
		openSubbox[k] = !openSubbox[k]
		setOpenSubbox([...openSubbox])
	}
	const [harvestLoader,setharvestLoader] = useState()
	const handleHarvest = async(k) =>{
        if(harvestLoader || activeFarmData[k]?.totalRemainHarvestEarn <= 0){
           return false
        }
        Swal.fire({
			title: 'Are you sure?',  
			html: `You want to harvest <b>${activeFarmData[k]?.totalRemainHarvestEarn} INR</b>`,  
			icon: 'warning',  
			showCancelButton: true,  
			confirmButtonColor: '#3085d6',  
			cancelButtonColor: '#d33',  
			confirmButtonText: 'Yes'  
		}).then(async(result) => {
			if (result.isConfirmed) {
                setharvestLoader(true)
                let authTkn = getAuth()
                let response = await fetch(process.env.API_URL+"harvest-farm-reward", {
                    method: 'POST',
                    headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                    body:JSON.stringify({
                        userFarmIds:activeFarmData[k]?.userFarmIds
                    })
                });
                if(response.status == 200){
                    setharvestLoader(false)
                    response = await response.json()
                    toast.success(response.message)
                    getActiveFarmData(k,1)
                }else{
                    response = await response.json()
                    if(response.message == 'Unauthorized'){
                        setIsLogout(true)
                    }else{
                        setharvestLoader(false)
                        toast.error(response.message)
                    }
                }
            }
            setharvestLoader(false)
        })
    } 
	useEffect(()=>{
		$('[data-toggle="tooltip"]').tooltip()
	},[])
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h2 className="font-w600 title mb-2 me-auto ">Farm</h2>
				</div>
				<div className="col-md-12">
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl  card-table">
							<tbody>
								{planList.map((s,k)=>{
								return <>
									<tr key={k}>
											<td>
												<div className="w-maxcontent">
													<h5 className="title font-w600 mb-2 w-maxcontent"><span><b className="text-black">{s.name}</b></span></h5>
													<div className="text-dark w-maxcontent">Filling Period <b>{s.fillPeriod} days</b> <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Filling Period"></i></div>
												</div>
											</td>
											<td>
												<div className="w-maxcontent">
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
											</td>
											<td>
												<div className="w-maxcontent">
													<div className="d-flex align-items-center w-maxcontent">
														<div className="ms-2">
															<span>APR <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="APR"></i></span>
															<div className="text-dark"><span><b>{s.aprPerc}%</b></span></div>
														</div>
													</div>
												</div>
											</td>
											<td>
												<div className="w-maxcontent">
													<div className="d-flex align-items-center w-maxcontent">
														<div className="ms-2">
															<span>Fee</span>
															<div className="text-dark"><span><b>{s.feeAmount} {s.feeTicker} + GST</b></span></div>
														</div>
													</div>
												</div>
											</td>
											<td>
												<div className="w-maxcontent">
													<div className="d-flex align-items-center w-maxcontent">
														<div className="ms-2">
															<span>Lock for</span>
															<h5 className="mb-0 pt-1 font-w50 text-black">{s.lockingPeriod} days</h5>
														</div>
													</div>
												</div>
											</td>
											<td>
												<div className="w-maxcontent">
													<div className="d-flex align-items-center w-maxcontent">
														<div className="ms-2">
															<span>Reward till <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Reward till"></i></span>
															<h5 className="mb-0 pt-1 font-w50 text-black">{s.rewardPeriod} days</h5>
														</div>
													</div>
												</div>
											</td>
											<td className="text-right">
												<button className="btn light mt-1 w-maxcontent btn-success btn-sm pt-2 pb-2" onClick={()=>getActiveFarmData(k)}>Details <i className={"fa fa-caret-"+(openbox[k] ? 'up' : 'down')}></i></button>
											</td>
									</tr>
									{openbox[k] ?
										<tr>
											<td colSpan={8} className="sec-tbl">
                                                 <table className="mb-0 table">
													<tbody>
														<tr>
															<td>
																<div className="w-maxcontent">
																	<Link href="/liquidity"><button className="btn  btn-outline-dark btn-sm pt-2 pb-2">Get LP</button></Link>
																</div>
															</td>
															<td>
																<div className="w-maxcontent">
																	<div><span>Available {s.ticker}</span></div>
																	<div className="text-dark"><b>{activeFarmData[k]?.LPbalance} {s.ticker}</b></div>
																</div>
															</td>
															<td>
																<div className="w-maxcontent">
																	<div><span>Total Staked {s.ticker}</span></div>
																	<div className="text-dark"><b>{activeFarmData[k]?.totalStakeLP} {s.ticker}</b></div>
																</div>
															</td>
															<td>
																<div className="w-maxcontent">
																	<div className="ms-2">
																		<p className="title font-w600 mb-0">Create New Farm</p>
																		<button className="btn btn-sm  btn-success pt-2 pb-2" onClick={()=>handleBuyMdl(1,k)}>Buy Farm <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Buy Farm"></i></button>
																	</div>
																</div>
															</td>
															<td>
																<div className="w-maxcontent">
																	<div className="ms-2">
																		<p className="title font-w600 mb-0">Active Farm</p>
																		<button className="btn btn-info light btn-sm pt-2 pb-2" onClick={()=>openFarmdetails(k)}>Farm Details <i className={"fa fa-caret-"+(openSubbox[k] ? 'up' : 'down')}></i></button>
																	</div>
																</div>
															</td>
															<td>
																<div className="w-maxcontent">
																	<button className="btn btn-outline-success btn-sm pt-2 pb-2" disabled={harvestLoader || !activeFarmData[k]?.totalRemainHarvestEarn} onClick={()=>handleHarvest(k,1)}> {harvestLoader ? <i className={'p-1 fa fa-spin spinner-border'}></i> : ''} Harvest</button>
																</div>
															</td>
															<td>
																<div className="w-maxcontent">
																	<div className="ms-2 text-center">
																		<span>Total Earned <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Total Earned"></i></span>
																		<h5 className="mb-0 pt-1 font-w50 text-black">{activeFarmData[k]?.totalRemainHarvestEarn || 0} INR</h5>
																	</div>
																</div>
															</td>
											            </tr>
														{activeFarmData[k]?.list?.length > 0 && openSubbox[k] ?
														<tr >
															<td colSpan={7}>
																<div className="stakebox">
																	<table className="table mb-0">
																		<tbody>
																			{activeFarmData[k].list.map((f,fk)=>{
																				return <tr key={fk}>
																				<td>
																					<div className="w-maxcontent">
																						{f?.invoiceId ? <small className="text-success font-w600">{f.invoiceId}</small> : ''}
																						<h5 className="title font-w600 mb-2"><span className="text-black">Farm Enabled</span></h5>
																						<div className="text-dark">{dateconvert(f.date)}</div>
																					</div>
																				</td>
																				<td>
																					<div className="w-maxcontent">
																						<span>Max Limit <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Max Limit"></i></span>
																						<div className="text-dark"><b>{f.stakeLimit} {f.ticker}</b></div>
																					</div>
																				</td>
																				<td>
																					<div className="w-maxcontent">
																						<span>Staked <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Staked"></i></span>
																						<div className="text-dark"><b>{f.filledStake} {f.ticker}</b></div>
																					</div>
																				</td>
																				<td>
																					<div className="w-maxcontent">
																						{f.remainStake > 0 ? 
																						<CountFillingDays fillingEndTime={f.fillPeriodEndOn} k={k+''+fk}/>
																						: 
																						<CountRewardTime rewardEndOn = {f.rewardPeriodEndOn} k={k+''+fk}/>
																						}
																						
																					</div>
																				</td>
																				<td>
																					<div className="w-maxcontent">
																						<span>Remaining LP</span>
																						<div className="text-dark"><b>{f.remainStake} {f.ticker}</b></div>
																					</div>
																				</td>
																				<td>
																					<div className="w-maxcontent">
																					<CountLockingDays stakeLimit = {f.stakeLimit} getActiveFarmData={()=>getActiveFarmData(k,1)} lockingEndTime={f.lockingPeriodEndOn} _userfarm={f._userfarm} status={f.status}  k={k+''+fk}/>
																					</div>
																				</td>
																				<td>
																					<div className="w-maxcontent">
																						{f.remainStake > 0 && f.fillPeriodEndOn > get_currenttime() ? 
																							<button className="btn btn-warning light mt-1 btn-sm pt-2 pb-2" onClick={()=>handleFillStakeMdl(1,s.name,f.remainStake,f._userfarm,k)} >Stake {f.ticker}</button>
																						
																						:
																						<>
																						<div><span>Earn Reward</span></div>
																							<div className="text-dark"><b>{f?.remainHarvestEarn || 0} INR</b></div>
																						</>
																						}
																					</div>
																				</td>
																			</tr>
																			})}
																		</tbody>
																	</table>
																</div>
															</td>
														</tr>
														:''}
													</tbody>
												 </table>
											</td>
										</tr>
										:''}
									</>
								})}
							</tbody>
						</table>
					</div>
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
			<Modal.Header>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50">Are you sure,You want to fillup in <span className="text-black">{cfmStakeData?.farmName}</span> farm?</h6>
			    </div>
			</Modal.Header>
			<Modal.Body>
				<div className="row text-start">
					<div className="col-md-12">
						<div className="form-group">
							<label><strong>Amount (LP Balance : {authData?.balance?.LP} LP)</strong></label>
							<input onChange={(e)=>setStakeAmt(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} type="text" placeholder="Enter Amount" value={stakeAmt} className="form-control"/>
						    <div className="mt-1"><span className="text-black">Remaining Stake LP : <b>{cfmStakeData.remainStake} LP</b></span></div>
						</div>
					</div>
				</div>
			</Modal.Body>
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