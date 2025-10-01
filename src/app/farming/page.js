'use client'
import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat,dateconvert, get_currenttime } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import Modal from 'react-bootstrap/Modal';
import CountFillingDays from "@/components/user/farm/CountFillingDays";
import CountLockingDays from "@/components/user/farm/CountLockingDays";
import CountRewardTime from "@/components/user/farm/CountRewardTime";
import {useRouter } from "next/navigation";
import Link from "next/link";
import $ from "jquery"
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
	const [farmTerms,setFarmTerms] = useState(false)
	const [cfmStakeData,setCfmStakeData] = useState({remainStake:0,farmName:'',userfarmId:'',farmKey:-1})
	const [stakeAmt,setStakeAmt] = useState('')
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
			// setTimeout(()=>{
			// 	$('[data-toggle="tooltip"]').tooltip()
			// },[100])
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
		    let fee = toFloat(planList[index]['feeAmount'])
			let name = planList[index]['name']
		    let gstFee = gstPerc > 0 ? toFloat((fee * gstPerc) / 100) : 0
			setCfmData({fee:fee,gst:gstFee,totalFee:toFloat(fee + gstFee),farmName:name,farmId:planList[index]['_farm'],farmKey:index})
			if(toFloat(authData?.balance?.INR) < toFloat(fee + gstFee)){
                toast.error("INR balance is insufficient")
				return false
			}
		    setShowMdl(true)
	   }else{
		setShowMdl(false)
	   }
	}
	const getActiveFarmData = async(k,isOpen=0) =>{
	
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
				setActivefarmUpd({_id:planList[k]['_farm'],index:k})
				//console.log("openbox",openbox)
				openbox[k] = true
				let updopenbox = openbox.map((o,k1)=>{
                     if(k == k1){
						return true
					 }else{
						return false
					 }
				})
				setOpenbox([...updopenbox])
				let updsubOpenbox = openbox.map((o,k2)=>{
					if(k == k2){
					   return isOpen == 1 ? true : false
					}else{
					   return false
					}
			   })
			   setOpenSubbox([...updsubOpenbox])
				// if(isOpen == 1){
				// 	openSubbox[k] = true
				//    setOpenSubbox([...openSubbox])
				// }else{
				// 	openSubbox[k] = false
				//    setOpenSubbox([...openSubbox])
				// }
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
			setActivefarmUpd({_id:'',index:-1})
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
		if(!farmTerms){
			toast.error("Please accept purchase fam terms")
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
			setFarmTerms(false)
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
	
	const handleFillStakeMdl=(t,name='',remainStake='',userFarm='',fillPeriodEndOn=0,farmKey=-1)=>{
		setFillStakeLoader(false)
        if(t == 1){
			if(fillPeriodEndOn > get_currenttime()){
				setCfmStakeData({remainStake:remainStake,farmName:name,userfarmId:userFarm,farmKey})
				setFillStakeMdl(true)
			}else{
				toast.error("Your fillup validity time is expired")
			}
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
		if(parseFloat(stakeAmt) < 0.01){
			toast.error("Enter Minimum 0.01 LP")
			return false
		}
		if(parseFloat(stakeAmt) > parseFloat(cfmStakeData.remainStake)){
			toast.error("Your remain amount is "+cfmStakeData.remainStake+" LP")
			return false
		}
		if(parseFloat(stakeAmt) > parseFloat(authData?.balance?.LP)){
			toast.error("Your LP balance is insufficient")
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
			setStakeAmt('')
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
		//console.log("openSubbox[k]",openSubbox[k])
		//console.log("activeFarmData",activeFarmData[k].list)
		setOpenSubbox([...openSubbox])
	}
	const [harvestLoader,setharvestLoader] = useState()
	const [harMdl,setHarMdl] = useState(false)
	const [harKey,setHarKey] = useState(-1)
	const [harvestDetail,setHarvestDetail] = useState({totalAmt:0,serviceFee:0,tds:0,remainAmt:0})
	const handleHarMdl = (t,key=-1) =>{
		if(t == 1 && parseFloat(activeFarmData[key]?.totalRemainHarvestEarn) < parseFloat(process.env.MINIMUM_HARVEST_AMOUNT)){
			toast.error(`You can harvest minimum ₹${process.env.MINIMUM_HARVEST_AMOUNT}`)
			return false
		}
		setHarMdl(t == 1 ? true : false)
		setharvestLoader(false)
		setHarKey(t == 1 ? key : -1)
		let service = toFloat((activeFarmData[key]?.totalRemainHarvestEarn * 15) / 100)
		let afterFeeAmt = toFloat(activeFarmData[key]?.totalRemainHarvestEarn - service)
		let tds = toFloat((afterFeeAmt * 5) / 100)
		let remainAmt = toFloat(afterFeeAmt - tds)
		if(t == 1){
		   setHarvestDetail({totalAmt:activeFarmData[key]?.totalRemainHarvestEarn,serviceFee:service,tds,remainAmt})
		}else{
			setHarvestDetail({totalAmt:0,serviceFee:0,tds:0,remainAmt:0})
		}
	}
	const handleHarvest = async() =>{
		let k = harKey
        if(harvestLoader || k < 0 || activeFarmData[k]?.totalRemainHarvestEarn <= 0){
           return false
        }
		if(parseFloat(activeFarmData[k]?.totalRemainHarvestEarn) < parseFloat(process.env.MINIMUM_HARVEST_AMOUNT)){
			toast.error(`You can harvest minimum ₹${process.env.MINIMUM_HARVEST_AMOUNT}`)
			return false
		}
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
			handleHarMdl(0)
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
	// useEffect(()=>{
	// 	$('[data-toggle="tooltip"]').tooltip()
	// },[])
	const calStakeAmt = (amt) =>{
        let dAmt = amt.split('.')
		let nAmt = 0
		if(dAmt[1] && dAmt[1].length > 2){
			nAmt = dAmt[0]+'.'+dAmt[1].substr(0,2)
		}else{
			nAmt = amt
		}
		setStakeAmt(nAmt)
		
	}
	const [activefarmUpd,setActivefarmUpd] = useState({_id:'',index:-1})
	const getupdatedharvestAmt = async() =>{
        let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-updated-farmharvest", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			balfId:activefarmUpd._id
		  })
		});
	   
		if(response.status == 200){
		    response = await response.json()
			//console.log("response?.data?.reward",response?.data?.reward)
            if(response?.data?.reward){
				//console.log("old ",activeFarmData[activefarmUpd.index])
				//console.log("aaaaa ",{...activeFarmData,[activefarmUpd.index]:{...activeFarmData[activefarmUpd.index],totalRemainHarvestEarn:response?.data?.reward}})
                setActiveFarmData({...activeFarmData,[activefarmUpd.index]:{...activeFarmData[activefarmUpd.index],totalRemainHarvestEarn:response?.data?.reward}})
            }
            
		}else{
            //console.log("inter",inter)
		   if(inter){
             clearInterval(inter)
           }
		}
    }
	let inter;
	  useEffect(()=>{
		//console.log("inter",activeFarmData[activefarmUpd.index])
		if(inter){clearInterval(inter)}
		if(activefarmUpd._id && activefarmUpd.index >= 0 && activeFarmData[activefarmUpd.index]?.list?.length > 0){
			inter = setInterval(()=>{
				getupdatedharvestAmt(1)
			},5000)
		}
		return () => {(inter) ? clearInterval(inter) : '' }
	  },[activefarmUpd])
	
    return (
		<>
		<Toaster position="top-right"/>
        <div className='mainPage'>
			<div className="container">
				<div className="card">
					<div className="col-lg-12">
						<div className="section-title section-title-center">
						<h3 className="wow fadeInUp text-grediant"  data-wow-delay="0.2s">Farming</h3>
						</div>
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
														<h5 className="title font-w600 mb-2 w-maxcontent"><span><b>{s.name}</b></span></h5>
														<div className="tblrowdate w-maxcontent">Filling Period <b>{s.fillPeriod} days</b> <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Max LP limit filling day’s in Farm"></i></div>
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
																<h5 className="mb-0 pt-1 font-w50">{s.maxStakeLimit} {s.ticker}</h5>
															</div>
														</div>
													</div>
												</td>
												<td>
													<div className="w-maxcontent">
														<div className="d-flex align-items-center w-maxcontent">
															<div className="ms-2">
																<span>APR <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Annual Percentage Rate(APR) refer to the early interest that is calculated on previous fee & distribution basis"></i></span>
																<div className="text-success font-17"><span><b>{s.aprPerc}%</b></span></div>
															</div>
														</div>
													</div>
												</td>
												<td>
													<div className="w-maxcontent">
														<div className="d-flex align-items-center w-maxcontent">
															<div className="ms-2">
																<span>Fee</span>
																<div className="text-blue"><span><b>₹{s.feeAmount} + GST</b></span></div>
															</div>
														</div>
													</div>
												</td>
												<td>
													<div className="w-maxcontent">
														<div className="d-flex align-items-center w-maxcontent">
															<div className="ms-2">
																<span>Lock for</span>
																<h5 className="mb-0 pt-1 font-w50">{s.lockingPeriod} days</h5>
															</div>
														</div>
													</div>
												</td>
												<td>
													<div className="w-maxcontent">
														<div className="d-flex align-items-center w-maxcontent">
															<div className="ms-2">
																<span>Reward till <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Farm valid days for reward"></i></span>
																<h5 className="mb-0 pt-1 font-w50">{s.rewardPeriod} days</h5>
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
															<tr className="sub-menu-package">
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
																			<button className="btn btn-sm  btn-success pt-2 pb-2" onClick={()=>handleBuyMdl(1,k)}>Buy Farm <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Action to purchase a LP farm space"></i></button>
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
																		<button className="btn btn-outline-success btn-sm pt-2 pb-2" disabled={harvestLoader || !activeFarmData[k]?.totalRemainHarvestEarn} onClick={()=>{!harvestLoader && activeFarmData[k]?.totalRemainHarvestEarn ? handleHarMdl(1,k) : ''}}>Harvest</button>
																	</div>
																</td>
																<td>
																	<div className="w-maxcontent">
																		<div className="ms-2 text-center">
																			<span>Total Earned <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Sum of all earning of the same farm plan"></i></span>
																			<h5 className="mb-0 pt-1 font-w50 text-black">{activeFarmData[k]?.totalRemainHarvestEarn || 0} INR</h5>
																		</div>
																	</div>
																</td>
															</tr>
															{activeFarmData[k]?.list?.length > 0 && openSubbox[k] ?
															<tr>
																<td colSpan={7}>
																	<div className="stakebox">
																		<table className="table mb-0">
																			<tbody>
																				{activeFarmData[k].list.map((f,fk)=>{
																					return <tr key={fk+k}>
																					<td style={{"borderBottom": "#33a0964f 1px solid"}}>
																						<div className="w-maxcontent">
																							{f?.invoiceId ? <small className="text-success font-w600">{f.invoiceId}</small> : ''}
																							<h5 className="title font-w600 mb-2"><span className="text-black">Farm Enabled</span></h5>
																							<div className="text-dark">{dateconvert(f.date)}</div>
																						</div>
																					</td>
																					<td style={{"borderBottom": "#33a0964f 1px solid"}}>
																						<div className="w-maxcontent">
																							<span>Max Limit <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Max limit of LP staking"></i></span>
																							<div className="text-dark"><b>{f.stakeLimit} {f.ticker}</b></div>
																						</div>
																					</td>
																					<td style={{"borderBottom": "#33a0964f 1px solid"}}>
																						<div className="w-maxcontent">
																							<span>Staked <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="LP staked on this farm of max limit"></i></span>
																							<div className="text-dark"><b>{f.filledStake} {f.ticker}</b></div>
																						</div>
																					</td>
																					<td style={{"borderBottom": "#33a0964f 1px solid"}}>
																						<div className="w-maxcontent">
																							{f.remainStake > 0 ? 
																							<CountFillingDays fillingEndTime={f.fillPeriodEndOn} k={k+''+fk}/>
																							: 
																							<CountRewardTime rewardEndOn = {f.rewardPeriodEndOn} k={k+''+fk}/>
																							}
																							
																						</div>
																					</td>
																					<td style={{"borderBottom": "#33a0964f 1px solid"}}>
																						<div className="w-maxcontent">
																							<span>Remaining LP</span>
																							<div className="text-dark"><b>{f.remainStake} {f.ticker}</b></div>
																						</div>
																					</td>
																					<td style={{"borderBottom": "#33a0964f 1px solid"}}>
																						<div className="w-maxcontent">
																						<CountLockingDays filledStake = {f.filledStake} getActiveFarmData={()=>getActiveFarmData(k,1)} lockingEndTime={f.lockingPeriodEndOn} _userfarm={f._userfarm} status={f.status}  k={k+''+fk}/>
																						</div>
																					</td>
																					<td style={{"borderBottom": "#33a0964f 1px solid"}}>
																						<div className="w-maxcontent">
																							{f.remainStake > 0 && f.fillPeriodEndOn > get_currenttime() && f.isValidForFill ? 
																								<button className="btn btn-warning light mt-1 btn-sm pt-2 pb-2" onClick={()=>handleFillStakeMdl(1,s.name,f.remainStake,f._userfarm,f.fillPeriodEndOn,k)} >Stake {f.ticker}</button>
																							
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
		</div>
		<Modal show={showMdl} centered backdrop="static">
			<Modal.Body className="pb-0"><div className="text-center">
				<h6 className="mb-0 text-black-50">Are you sure,You want to purchase <span className="text-black">{cfmData?.farmName}</span> Farm!<br/> <span className="text-black">You will pay ₹{cfmData?.totalFee}</span>(incl.GST)  which is not canceled or refundable further</h6>
			</div>
			<div className="col-md-12 text-center">
				<div className="form-group">
					<div className="custom-checkbox mt-3 checkbox-info">
						<input type="checkbox" checked={farmTerms ? true : false} onChange={(e)=>setFarmTerms(e.target.checked)} className="form-check-input"  id="customCheckBox3" required/>
						<label className="form-check-label text-black cursor-pointer" for="customCheckBox3"><b>I Agree to purchase</b></label>
					</div>
				</div>
			</div>
			</Modal.Body>
			<Modal.Footer className="justify-content-center">
				<button className="btn btn-dark light btn-sm" onClick={()=>handleBuyMdl(0)}>
					Cancel
				</button>
				<button className="btn btn-success btn-sm" disabled={stakeLoader}  onClick={()=>stakeInFarm()}>
				<i className={(stakeLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Purchase
				</button>
			</Modal.Footer>
        </Modal>
		<Modal show={fillStakeMdl} backdrop="static" centered>
			<Modal.Header>
			    <div className="text-center">
				    <h6 className="mb-0 text-black-50"><span className="text-black">{cfmStakeData?.farmName}</span> Farm Filling</h6>
			    </div>
			</Modal.Header>
			<Modal.Body>
				<div className="row text-start">
					<div className="col-md-12">
						<div className="form-group">
							<label>Available LP Balance :<strong> {authData?.balance?.LP} LP</strong></label>
							<input onChange={(e)=>calStakeAmt(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} type="text" placeholder="0" value={stakeAmt} className="form-control"/>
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
		<Modal show={harMdl} centered backdrop="static">
			<Modal.Header>
                 <h5>Farm Earning Harvest</h5>
			</Modal.Header>
			<Modal.Body className="pt-4">
			    <div className="col-md-12 mb-1">
					<div className="col-md-12">	
						 <div>
							<p><label className="w-100"><strong>Harvest Total </strong><span className="float-end">₹{harvestDetail?.totalAmt || 0}</span></label></p>
						</div>
						<div>
						   <p><label className="w-100"><strong>Service Fee </strong><span className="float-end">₹{harvestDetail?.serviceFee || 0}</span></label></p>
						</div>
						<div>
						    <p><label className="w-100"><strong>TDS </strong><span className="float-end">₹{harvestDetail?.tds || 0}</span></label></p>
						</div>
						<hr/>
						<div>
						   <p><label className="w-100"><strong>PAID TOTAL </strong><span className="float-end">₹{harvestDetail?.remainAmt || 0}</span></label></p>
						</div>
					</div>
				</div>
			   <div className="col-md-12 text-center mt-4">
				    <button className='btn btn-dark light btn-sm me-1' disabled={harvestLoader} onClick={()=>handleHarMdl(0)}>Cancel</button>
				    <button className='btn  btn-sm btn-success' disabled={harvestLoader} onClick={()=>handleHarvest()}><i className={(harvestLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Harvest</button>
				</div>
			</Modal.Body>
        </Modal>
		</>	 
    )
}