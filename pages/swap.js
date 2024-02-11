import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
export default function Swap() {
	const {setPageLoader,setIsLogout} = useContext(ContextData)
	const swapTypes = ['INR-USDT','USDT-INR']
	const [swapData,setSwapData] = useState({pair:swapTypes[0],fromAmount:0,toAmount:0})
	const [swapLoader,setSwapLoader] = useState(false)
	const [swapInfo,setSwapInfo] = useState()
	const getSwapdata = async() =>{
		let authTkn = getAuth()
       let response = await fetch(process.env.API_URL+"get-swapdata", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			pair:swapData.pair
		})
		});``	
		if(response.status == 200){
		response = await response.json()
		setSwapInfo(response.data)
		setSwapData({...swapData,fromAmount:0,toAmount:0})
		setPageLoader(false)
		}else{
		response = await response.json()
		if(response.message == 'Unauthorized'){
			setIsLogout(true)
		}
		}
	}
	useEffect(()=>{
		getSwapdata()
	},[swapData.pair])
    useEffect(()=>{
		setPageLoader(false)
	},[])
	const calAmount = (type,amount) =>{
        if(type == 1){
           let amt = amount > 0 ? toFloat(amount * swapInfo.marketPrice,2) : 0
		   setSwapData({...swapData,fromAmount:amount,toAmount:amt})
		}else{
			let amt = amount > 0 ? toFloat(amount / swapInfo.marketPrice,2) : 0
		   setSwapData({...swapData,toAmount:amount,fromAmount:amt})
		}
	}
	const swapCoin = async() =>{
		if(swapLoader){
            return false
		}
		if(!swapData.fromAmount || swapData.fromAmount == ''){
           toast.error("Enter "+swapInfo.sellTicker+" amount")
		   return false
		}
		if(parseFloat(swapData.fromAmount) < parseFloat(swapInfo.minSell)){
			toast.error("You must be sell minimum "+swapInfo.minSell+" "+swapInfo.sellTicker)
			return false
		 }
		 if(parseFloat(swapData.toAmount) < parseFloat(swapInfo.minBuy)){
			toast.error("You must be buy minimum "+swapInfo.minBuy+" "+swapInfo.buyTicker)
			return false
		 }
		 if(parseFloat(swapData.fromAmount) > parseFloat(swapInfo.sellCoinBalance)){
			toast.error(swapInfo.sellTicker+" balance is insufficiant")
			return false
		 }
		let authTkn = getAuth()
		setSwapLoader(true)
		let response = await fetch(process.env.API_URL+"create-swap", {
		 method: 'POST',
		 headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		 body:JSON.stringify({
			 pair:swapData.pair,
			 fromAmount:parseFloat(swapData.fromAmount),
			 tmpTtoAmount:parseFloat(swapData.toAmount)
		 })
		 });
		 if(response.status == 200){
		 response = await response.json()
		 getSwapdata()
		 setSwapData({...swapData,fromAmount:0,toAmount:0})
		 setSwapLoader(false)
		 toast.success(response.message)
		 }else{
		 response = await response.json()
		 if(response.message == 'Unauthorized'){
			 setIsLogout(true)
		 }else{
			setSwapLoader(false)
			toast.error(response.message)
		 }
		 }
	}
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid pt-0">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h2 className="font-w600 title mb-2 me-auto ">Swap</h2>
				</div>
				<div className="row">
					<div className="col-xl-9 m-auto">
						<div className="row">
						<div className="col-md-12">
						<div className="row">
							<div className="col-xl-4">
								<div className="widget-stat card bg-blue-light">
								<div className="card-body p-4">
									<div className="media">
									<span className="me-3">
										<img src={"/assets/user/images/"+swapInfo?.buyTicker+".png"}/>
									</span>
									<div className="media-body text-white">
										<p className="mb-1">Market price</p>
										<h6 className="text-white">{swapInfo?.marketPrice} {swapInfo?.buyTicker}</h6>
										<div className="progress mb-2 bg-blue-light">
										<div className="progress-bar progress-animated bg-light" style={{"width":"50%"}}></div>
										</div>
										<small>{swapInfo?.pair}</small>
									</div>
									</div>
								</div>
								</div>
							</div>
							<div className="col-xl-4">
								<div className="widget-stat card">
								<div className="card-body p-4">
									<div className="ai-icon media mt-2">
									<span className="bg-light me-3 text-black">
									<i className="fa fa-wallet"></i>
									</span>
									<div className="media-body">
										<p className="mb-1">{swapInfo?.sellTicker} Balance</p>
										<h4 className="mb-0">{swapInfo?.sellCoinBalance} {swapInfo?.sellTicker}</h4>
									</div>
									</div>
								</div>
								</div>
							</div>
							<div className="col-xl-4">
								<div className="widget-stat card">
								<div className="card-body p-4">
									<div className="ai-icon media mt-2">
									<span className="bgl-warning me-3 text-warning">
										<span><i className="fa fa-wallet"></i></span>
									</span>
									<div className="media-body text-warning">
										<p className="mb-1">{swapInfo?.buyTicker} Balance</p>
										<h4 className="mb-0">{swapInfo?.buyCoinBalance} {swapInfo?.buyTicker}</h4>
									</div>
									</div>
								</div>
								</div>
							</div>
							</div>
						</div>
						<div className="col-md-12">
							<div className="row">
							<div className="col-md-12">
								<div className="card">
								<div className="card-header">
									<h4>Swap {swapInfo?.pair}</h4>
								</div>
								<div className="card-body">
									<div className="swap-box">
										<div className="swap-subbox">
											<div className="p-4 p-sm-5 p-md-6">
											<div className="d-flex align-items-center gap-3 justify-content-between mb-3">
												<h5>Pay</h5>
												<div className="d-flex align-items-center gap-2">
												<i className="fa fa-wallet walleticon"></i>
												<span className="badge badge-warning badge-sm light">Min Sell: <b>{swapInfo?.minSell} {swapInfo?.sellTicker}</b>
												</span>
												</div>
											</div>
											<div className="d-flex align-items-center justify-content-between gap-3">
												<div className="text-end">
												<p className="me-2">
													<span>
													<img src={"/assets/user/images/"+swapInfo?.sellTicker+".png"} className="w-30"/>
													<span> {swapInfo?.sellTicker}</span>
													</span>
												</p>
												</div>
												<div className="form-group">
												<div className="input-group">
													<input type="text" className="form-control" value={swapData.fromAmount} onChange={(e)=>calAmount(1,e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} placeholder="Amount" />
												</div>
												</div>
											</div>
											</div>
										</div>
										<div className="swap-icon">
											<div className="px-2 py-3 rounded-5">
											<i className="fa fa-exchange-alt  p-2 rounded-5 swapinner" onClick={()=>setSwapData({...swapData,pair:(swapData.pair == 'INR-USDT' ? 'USDT-INR' : 'INR-USDT')})}></i>
											</div>
										</div>
										<div className="swap-subbox">
											<div className="p-4 p-sm-5 p-md-6">
											<div className="d-flex align-items-center gap-3 justify-content-between mb-3">
												<h5>Receive</h5>
												<div className="d-flex align-items-center gap-2">
												<i className="fa fa-wallet walleticon"></i>
												<span className="badge badge-success badge-sm light">Min Buy: <b>{swapInfo?.minBuy} {swapInfo?.buyTicker}</b>
												</span>
												</div>
											</div>
											<div className="d-flex align-items-center justify-content-between gap-3">
												<div className="text-end">
												<p className="me-2">
													<span>
													<img src={"/assets/user/images/"+swapInfo?.buyTicker+".png"} className="w-30"/>
													<span> {swapInfo?.buyTicker}</span>
													</span>
												</p>
												</div>
												<div className="form-group">
												<div className="input-group">
													<input type="text" className="form-control" value={swapData.toAmount} onChange={(e)=>calAmount(2,e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} placeholder="Amount"/>
												</div>
												</div>
											</div>
											</div>
										</div>
									</div>
									<div className="col-md-12 text-center mt-3">
										<button className='btn  btn-common' disabled={swapLoader} onClick={()=>swapCoin()}><i className={(swapLoader ? 'p-1 fa fa-spin spinner-border' : 'p-1 fa fa-exchange-alt')}></i> Swap</button>
									</div>
								</div>
								</div>
							</div>
							</div>
						</div>
						</div>
					</div>
					</div>
			</div>
		</div></>	 
    )
}