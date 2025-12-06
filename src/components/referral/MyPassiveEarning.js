
import { useEffect,useContext, useState } from "react"
import {getAuth, toFloat} from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import toast, { Toaster } from "react-hot-toast"
const MyPassiveEarning = (props) =>{
	const [referralData,setReferralData] = useState()
	const [passiveDataLoader,setPassiveDataLoader] = useState(true)
	const {setIsLogout,setAuthData,authData} = useContext(ContextData)
	const get_referraldata = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"my-passive-incomedata", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			a:1
		})
		});
		if(response.status == 200){
			response = await response.json()
			setReferralData(response.data.earnData)
			setPassiveDataLoader(false)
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
	const [harvestLoader,setHarvestLoader] = useState()
	const [harMdl,setHarMdl] = useState(false)
	const [harvestDetail,setHarvestDetail] = useState({totalAmt:0,serviceFee:0,tds:0,remainAmt:0})
	const handleHarMdl = (t) =>{
		if(t == 1 && parseFloat(referralData?.totalAmount) < parseFloat(process.env.MINIMUM_HARVEST_AMOUNT)){
			toast.error(`You can harvest minimum ₹${process.env.MINIMUM_HARVEST_AMOUNT}`)
			return false
		}
		setHarMdl(t == 1 ? true : false)
		setHarvestLoader(false)
		let service = toFloat((referralData?.totalAmount * 15) / 100)
		let afterFeeAmt = toFloat(referralData?.totalAmount - service)
		let tds = toFloat((afterFeeAmt * 5) / 100)
		let remainAmt = toFloat(afterFeeAmt - tds)
		if(t == 1){
		   setHarvestDetail({totalAmt:referralData?.totalAmount,serviceFee:service,tds,remainAmt})
		}else{
			setHarvestDetail({totalAmt:0,serviceFee:0,tds:0,remainAmt:0})
		}
	}
	const harvestAmt = async() =>{
		if(harvestLoader || !referralData?.totalAmount){
			return false
		}
		if(parseFloat(referralData?.totalAmount) < parseFloat(process.env.MINIMUM_HARVEST_AMOUNT)){
			toast.error(`You can harvest minimum ₹${process.env.MINIMUM_HARVEST_AMOUNT}`)
			return false
		}
		let authTkn = getAuth()
		setHarvestLoader(true)
		let response = await fetch(process.env.API_URL+"harvest-reward", {
			method: 'POST',
			headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
			body:JSON.stringify({
				a:1
			})
			});
			if(response.status == 200){
				response = await response.json()
				get_referraldata()
				props.getEarned()
				setAuthData({...authData,balance:{...authData.balance,INR:response?.inrBal}})
				toast.success(response.message)
				handleHarMdl(0)
			}else{
				response = await response.json()
				if(response.message == 'Unauthorized'){
					setIsLogout(true)
				}else{
					setHarvestLoader(false)
					toast.error(response.message)
				}
			}
			
	}
	
    return <>
		<Toaster position="top-right"/>
        <div className="card-body">
			<div className="mb-5"><h3>My Passive Earnings</h3></div>
			{passiveDataLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				: <>
			<div className="row">
				<div className="col-xl-3 col-md-6 col-sm-6 ">
					<div className="income-card card incbox">
						<div className="income-text card-body p-2">
							<div className="ai-icon media p-0 align-items-center">
							<span className="income-text-heading">
								<img src={"/assets/user/images/INR.png"}/>
							</span>
							<div className="media-body">
								<p className="mb-1 income-text-title">To Team Swap</p>
								<h5 className="mb-0 income-text-data">₹{referralData?.totalSwapAmount || 0}</h5>
							</div>
							</div>
						</div>
					</div>
				</div>
				<div className="col-xl-3 col-md-6 col-sm-6 ">
					<div className="income-card card incbox">
						<div className="income-text card-body p-2">
							<div className="ai-icon media p-0 align-items-center">
							<span className="income-text-heading">
								<img src={"/assets/user/images/INR.png"}/>
							</span>
							<div className="media-body">
								<p className="mb-1 income-text-title">To IFV Holding</p>
								<h5 className="mb-0 income-text-data">₹{referralData?.totalHoldIfvAmount || 0}</h5>
							</div>
							</div>
						</div>
					</div>
				</div>
				<div className="col-xl-3 col-md-6 col-sm-6 ">
					<div className="income-card card incbox">
						<div className="income-text card-body p-2">
							<div className="ai-icon media p-0 align-items-center">
							<span className="income-text-heading">
								<img src={"/assets/user/images/INR.png"}/>
							</span>
							<div className="media-body">
								<p className="mb-1 income-text-title">To VLP Holding</p>
								<h5 className="mb-0 income-text-data">₹{referralData?.totalHoldVlpAmount || 0}</h5>
							</div>
							</div>
						</div>
					</div>
				</div>
				<div className="col-xl-3 col-md-6 col-sm-6 ">
					<div className="income-card card incbox">
						<div className="income-text card-body p-2 bg-info-light">
							<div className="ai-icon media p-0 align-items-center">
								<span className="income-text-heading">
									<img src={"/assets/user/images/INR.png"}/>
								</span>
								<div className="media-body">
									<p className="mb-1 income-text-title">Total INR Earn</p>
									<h5 className="mb-0 income-text-data">₹{referralData?.totalAmount}</h5>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-md-12 text-right"><button className="income-harvest-btn py-2 px-5" disabled={harvestLoader || !referralData?.totalAmount} onClick={()=>{!harvestLoader && referralData?.totalAmount ? handleHarMdl(1) : ''}}>Harvest</button></div>
			</div></>}
		</div>
		<Modal show={harMdl} centered backdrop="static">
			<Modal.Header>
                 <h5>Passive Earnings Harvest</h5>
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
				    <button className='btn  btn-sm btn-success' disabled={harvestLoader} onClick={()=>harvestAmt()}><i className={(harvestLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Harvest</button>
				</div>
			</Modal.Body>
        </Modal>
    </>
 }
 export default MyPassiveEarning