
import { useEffect,useContext, useState } from "react"
import {getAuth} from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import Swal from 'sweetalert2';
const MyPassiveEarning = () =>{
	const [referralData,setReferralData] = useState()
	const [passiveDataLoader,setPassiveDataLoader] = useState(true)
	const {setIsLogout} = useContext(ContextData)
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
	const harvestAmt = () =>{
		console.log("aaaaa",referralData?.totalAmount)
		if(harvestLoader || (!referralData?.totalAmount && !referralData?.totalHoldIfvAmount && !referralData?.totalHoldVlpAmount && !referralData?.totalAmount)){
			console.log("aaaaa -- ")
			return false
		}
		Swal.fire({
			title: 'Are you sure?',  
			html: `You want to harvest <b>${referralData?.totalAmount} INR</b>`,  
			icon: 'warning',  
			showCancelButton: true,  
			confirmButtonColor: '#3085d6',  
			cancelButtonColor: '#d33',  
			confirmButtonText: 'Yes'  
		}).then(async(result) => {
			if (result.isConfirmed) {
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
						setHarvestLoader(false)
						toast.success(response.message)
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
			setHarvestLoader(false);
		})
	}
    return <>
        <div className="card-body">
			<div className="mb-5"><h3>My Passive Earnings</h3></div>
			{passiveDataLoader ? 
					<div className="preDataLoader h-300"><i class="fa fa-spin spinner-border"></i></div>
				: <>
			<div className="row">
				<div className="col-lg-3">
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
				<div className="col-lg-3">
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
				<div className="col-lg-3">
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
				<div className="col-lg-3">
					<div className="income-card card incbox">
						<div className="income-text card-body p-2">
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
			<div className="row mt-3">
				<div className="col-md-12 text-right"><button className="income-harvest-btn py-2 px-5" disabled={harvestLoader || !referralData?.totalAmount} onClick={()=>harvestAmt()}> {harvestLoader ? <i className={'p-1 fa fa-spin spinner-border'}></i> : ''} Harvest</button></div>
			</div></>}
		</div>
    </>
 }
 export default MyPassiveEarning