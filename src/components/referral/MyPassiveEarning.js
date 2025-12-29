
import { useEffect, useContext, useState } from "react"
import { getAuth, toFloat } from "@/utils/comman"
import { ContextData } from "@/context/authcontext"
import Modal from 'react-bootstrap/Modal';
import toast, { Toaster } from "react-hot-toast"
import Image from "next/image";
import { MINIMUM_HARVEST_AMOUNT } from "@/utils/constants"

const MyPassiveEarning = (props) => {
	const [referralData, setReferralData] = useState()
	const [passiveDataLoader, setPassiveDataLoader] = useState(true)
	const { setIsLogout, setAuthData, authData } = useContext(ContextData)
	const get_referraldata = async () => {
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL + "my-passive-incomedata", {
			method: 'POST',
			headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
			body: JSON.stringify({
				a: 1
			})
		});
		if (response.status == 200) {
			response = await response.json()
			setReferralData(response.data.earnData)
			setPassiveDataLoader(false)
		} else {
			response = await response.json()
			if (response.message == 'Unauthorized') {
				setIsLogout(true)
			}
		}
	}
	useEffect(() => {
		get_referraldata()
	}, [])
	const [harvestLoader, setHarvestLoader] = useState()
	const [harMdl, setHarMdl] = useState(false)
	const [harvestDetail, setHarvestDetail] = useState({ totalAmt: 0, serviceFee: 0, tds: 0, remainAmt: 0 })
	const handleHarMdl = (t) => {
		if (t == 1 && parseFloat(referralData?.totalAmount) < parseFloat(MINIMUM_HARVEST_AMOUNT)) {
			toast.error(`You can harvest minimum ₹${MINIMUM_HARVEST_AMOUNT}`)
			return false
		}
		setHarMdl(t == 1 ? true : false)
		setHarvestLoader(false)
		let service = toFloat((referralData?.totalAmount * 15) / 100)
		let afterFeeAmt = toFloat(referralData?.totalAmount - service)
		let tds = toFloat((afterFeeAmt * 5) / 100)
		let remainAmt = toFloat(afterFeeAmt - tds)
		if (t == 1) {
			setHarvestDetail({ totalAmt: referralData?.totalAmount, serviceFee: service, tds, remainAmt })
		} else {
			setHarvestDetail({ totalAmt: 0, serviceFee: 0, tds: 0, remainAmt: 0 })
		}
	}
	const harvestAmt = async () => {
		if (harvestLoader || !referralData?.totalAmount) {
			return false
		}
		if (parseFloat(referralData?.totalAmount) < parseFloat(MINIMUM_HARVEST_AMOUNT)) {
			toast.error(`You can harvest minimum ₹${MINIMUM_HARVEST_AMOUNT}`)
			return false
		}
		let authTkn = getAuth()
		setHarvestLoader(true)
		let response = await fetch(process.env.API_URL + "harvest-reward", {
			method: 'POST',
			headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
			body: JSON.stringify({
				a: 1
			})
		});
		if (response.status == 200) {
			response = await response.json()
			get_referraldata()
			props.getEarned()
			setAuthData({ ...authData, balance: { ...authData.balance, INR: response?.inrBal } })
			toast.success(response.message)
			handleHarMdl(0)
		} else {
			response = await response.json()
			if (response.message == 'Unauthorized') {
				setIsLogout(true)
			} else {
				setHarvestLoader(false)
				toast.error(response.message)
			}
		}

	}

	return <>

		{passiveDataLoader ?
			<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
			: <>
				<div className="row mb-4">
					<div className="col-md-10 col-sm-6  mb-2"><p className="ref-title">My Passive Earnings</p></div>
					<div className="col-md-2 col-sm-6"><button className="w-100 btn-dark-orange" disabled={harvestLoader || !referralData?.totalAmount} onClick={() => { !harvestLoader && referralData?.totalAmount ? handleHarMdl(1) : '' }}>Harvest</button></div>
				</div>
				<div className="row">
					<div className="col-xl-3 col-md-6 col-sm-6 d-flex mb-2">
						<div className="income-card">
							<div className="d-flex align-items-center">
								<p className="income-text-heading">
									<Image alt="rupees-icon" loading="lazy" width="24" height="24" src="/assets/images/rupees-icon.png" />
								</p>
								<p className="mb-1 income-text-title">To Team Swap</p>
							</div>
							<div className="col-md-12">
								<p className="mb-0 income-text-data">₹{referralData?.totalSwapAmount || 0}</p>
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-md-6 col-sm-6 d-flex mb-2">
						<div className="income-card">
							<div className="d-flex align-items-center">
								<p className="income-text-heading">
									<Image alt="rupees-icon" loading="lazy" width="24" height="24" src="/assets/images/rupees-icon.png" />
								</p>
								<p className="mb-1 income-text-title">To IFV Holding</p>
							</div>
							<div className="col-md-12">
								<p className="mb-0 income-text-data">₹{referralData?.totalHoldIfvAmount || 0}</p>
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-md-6 col-sm-6 d-flex mb-2">
						<div className="income-card">
							<div className="d-flex align-items-center">
								<p className="income-text-heading">
									<Image alt="rupees-icon" loading="lazy" width="24" height="24" src="/assets/images/rupees-icon.png" />
								</p>
								<p className="mb-1 income-text-title">To VLP Holding</p>
							</div>
							<div className="col-md-12">
								<p className="mb-0 income-text-data">₹{referralData?.totalHoldVlpAmount || 0}</p>
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-md-6 col-sm-6 d-flex mb-2">
						<div className="income-card bg-success">
							<div className="d-flex align-items-center">
								<p className="income-text-heading">
									<Image alt="rupees-icon" loading="lazy" width="24" height="24" src="/assets/images/rupees-icon.png" />
								</p>
								<p className="mb-1 income-text-title">Total INR Earn</p>
							</div>
							<div className="col-md-12">
								<p className="mb-0 income-text-data">₹{referralData?.totalAmount || 0}</p>
							</div>
						</div>
					</div>
				</div>
			</>}
		<Modal show={harMdl} centered backdrop="static">
			<Modal.Header>
				<h5>Passive Earnings Harvest</h5>
			</Modal.Header>
			<Modal.Body>
				<div className="col-md-12 mb-1">
					<div className="col-md-12">
						<div>
							<p className="mb-3"><label className="w-100"><b className="text-14 text-white">Harvest Total </b><span className="float-end text-14 text-gray">₹{harvestDetail?.totalAmt || 0}</span></label></p>
						</div>
						<div>
							<p className="mb-3"><label className="w-100"><b className="text-14 text-white">Service Fee </b><span className="float-end text-14 text-gray">₹{harvestDetail?.serviceFee || 0}</span></label></p>
						</div>
						<div>
							<p className="mb-3"><label className="w-100"><b className="text-14 text-white">TDS </b><span className="float-end text-14 text-gray">₹{harvestDetail?.tds || 0}</span></label></p>
						</div>
						<hr />
						<div>
							<p><label className="w-100"><b className="text-14 text-white">PAID TOTAL </b><span className="float-end text-14 text-gray">₹{harvestDetail?.remainAmt || 0}</span></label></p>
						</div>
					</div>
				</div>
				<div className="col-md-12 text-center mt-4">
					<div className="row">
						<div className="col-md-6">
							<button className='btn-dark-orange w-100' disabled={harvestLoader} onClick={() => harvestAmt()}><i className={(harvestLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Harvest</button>
						</div>
						<div className="col-md-6">
							<button className='btn-outline-secondary w-100' disabled={harvestLoader} onClick={() => handleHarMdl(0)}>Cancel</button>
						</div>
					</div>
				</div>
			</Modal.Body>
		</Modal>
	</>
}
export default MyPassiveEarning