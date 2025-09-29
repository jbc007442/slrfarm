'use client'
import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat,dateconvert,dateconverttime, filterdate, formatCurrency, getCookieData, setCookieData } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import Modal from 'react-bootstrap/Modal';
import Link from "next/link";
export default function Swap() {
	const {setPageLoader,setIsLogout,authData,setAuthData} = useContext(ContextData)
	const swapTypes = ['INR-USDT','USDT-INR']
	const [swapData,setSwapData] = useState({pair:swapTypes[0],fromAmount:'',toAmount:'',buyFee:0,sellFee:0,totalGet:0,totalPay:0})
	const [swapLoader,setSwapLoader] = useState(false)
	const [swapInfo,setSwapInfo] = useState()
	const [pairLoader,setPairLoader] = useState(false)
	const [swapDataLoader,setSwapDataLoader] = useState(true)
	const [swapMarketLoader,setSwapMarketLoader] = useState(true)
	const [swapListLoader,setSwapListLoader] = useState(true)
	const [showMdl,setShowMdl] = useState(false)
	const [orderDetails,setOrderDetails] = useState({})
	const [stmodel,setStmodel] = useState(false)

	let feeAmt = 0.005
	let gstAmt = 0.0009
	const calAmount = (type,amount, iType="T") =>{ //"T" = typing , "M" = max
		let pairArr=swapData.pair.split('-');
        if(type == 1){
			let sellFee = 0
			if(pairArr[0]=="INR" && amount > 0){ // Buy with INR (fee will deduct from INR wallet)
				sellFee = toFloat(amount * feeAmt); // 1% fees 
				sellFee += toFloat(amount * gstAmt); //  18% GST
			}else{
				sellFee = 0
			}
			let amt = amount > 0 ? toFloat(amount * swapInfo.marketPrice) : 0
			let buyFee = 0
			if(pairArr[0] != "INR" && amt > 0){
				buyFee = toFloat(amt * feeAmt); // 1% fees with 
				buyFee += toFloat(amt * gstAmt); // 18% GST 
				buyFee += toFloat(toFloat(amt - buyFee) * 0.01);// 1% TDS
			}else{
				buyFee = 0
			}
			let totalPay = toFloat(amount + sellFee)
			let totalGet = toFloat(amt - buyFee)
			console.log({amount, fromAmount:(iType=="M" ? toFloat(amount-toFloat(sellFee)) : amount), sellFee})
		   setSwapData({...swapData, fromAmount:(iType=="M" ? toFloat(amount-toFloat(sellFee)) : amount), toAmount:amt, sellFee:toFloat(sellFee),buyFee:toFloat(buyFee),totalGet:totalGet,totalPay:totalPay})
		}else{
			let buyFee = 0
			if(pairArr[0] != "INR" && amount > 0){
				buyFee = toFloat(amount * feeAmt); // 1% fees with 
				buyFee += toFloat(amount * gstAmt); //18% GST  // 1% TDS
				buyFee += toFloat(toFloat(amount - buyFee) * 0.01); // 1% TDS
			}else{
				buyFee = 0
			}
			let amt = amount > 0 ? toFloat(amount / swapInfo.marketPrice) : 0
			let sellFee = 0
			if(pairArr[0]=="INR" && amt > 0){ // Buy with INR (fee will deduct from INR wallet)
				sellFee = toFloat(amt * feeAmt); // 1% fees 
				sellFee += toFloat(amt * gstAmt); // 18% GST
			}else{
				sellFee = 0
			}
			let totalPay = toFloat(amt + sellFee)
			let totalGet = toFloat(amount - buyFee)
			
		   setSwapData({...swapData,toAmount:amount,fromAmount:amt,sellFee:toFloat(sellFee),buyFee:toFloat(buyFee),totalGet:totalGet,totalPay:totalPay})
		}
	}
	

	// Swap history

	const [swapList,setSwapList] = useState([])
	const [swapHisLoader,setSwapHisLoader] = useState(false)
	const [totalPage, setTotalPage] = useState(0);  
	const [type, setType] = useState(''); 
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
	
	 const getSwapHistory = async(page) =>{
		setSwapListLoader(true)
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-swaplist", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			page,
			type,
			sdate:filterdate(dateRange[0],0),
			edate:filterdate(dateRange[1],1),
			limit:process.env.PAGELIMIT
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setSwapHisLoader(false)
		  setSwapList(response.data.swapData)
		  setTotalPage(response.data.totalPage)
		  setSwapListLoader(false)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
	 
	  const handlePageClick = (event) => {
		getSwapHistory(event.selected)
	  };
	  const searchdata = () =>{
		setSwapHisLoader(true)
		getSwapHistory(0)
	  }


	  // market trade history
	  const [marketTradeList,setMarketTradeList] = useState([])
	  const getMarketTradeHis = async(t=0) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-markettrade-history", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			limit:10
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setMarketTradeList(response.data.tradeData)
		  setSwapMarketLoader(false)
		  if(t==0){
		      getSwapHistory(0)
		  }
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
	  let inter;
	  useEffect(()=>{
		getMarketTradeHis()
		inter = setInterval(()=>{
			getMarketTradeHis(1)
		  },5000)
		  return () => {(inter) ? clearInterval(inter) : '' }
	  },[])
	  const [promoFlag,setPromoFlag] = useState(0)
	  const getSwapdata = async() =>{
		if(pairLoader){
			return false
		}
		setPairLoader(true)
		let authTkn = getAuth()
       let response = await fetch(process.env.API_URL+"get-swapdata", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			pair:swapData.pair
		})
		});
		if(response.status == 200){
			setPairLoader(false)
			response = await response.json()
			let sinfo = response.data
			let calslt = toFloat(sinfo?.sellTicker == 'INR' ? sinfo?.maxBuyUsdt / sinfo?.marketPrice : sinfo?.maxBuyInr / sinfo?.marketPrice)
			let limitBal = toFloat(sinfo?.sellTicker == 'INR' ? sinfo?.inrBalance : sinfo?.usdtBalance)
			let sl = toFloat(limitBal < calslt ? limitBal : calslt)
			let buyLmt = toFloat(sl * sinfo?.marketPrice)
			setSwapInfo({...sinfo,sellLimit:sl,buyLimit:buyLmt})
			setSwapData({...swapData,fromAmount:'',toAmount:'',buyFee:0,sellFee:0,totalGet:0,totalPay:0})
			setPageLoader(false)
			setSwapDataLoader(false)
			if(promoFlag == 0){
			   setPromoFlag(1)
			   let getCnt = localStorage.getItem("sctpreiinfstliwchneivw")
				getCnt = getCnt ? JSON.parse(getCnt) : {}
				setFollowStatus({_t:(getCnt?._t || 0),_tg:(getCnt?._tg || 0),_i:(getCnt?._i || 0),_y:(getCnt?._y || 0)})
			}
			
			
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}else{
				setPairLoader(false)
			}
		}
	}
	useEffect(()=>{
		getSwapdata()
	},[swapData.pair])
	const swapCoin = async() =>{
		if(swapLoader || !swapInfo?.userState){
            return false
		}
		//if(swapInfo.sellTicker == 'INR'){
		//	toast.error("Buy order is temporarily disabled")
		//	return false
		//}
		if(!swapData.fromAmount || swapData.fromAmount == ''){
           toast.error("Enter "+swapInfo.sellTicker+" amount")
		   return false
		}
		if(parseFloat(swapData.fromAmount) < parseFloat(swapInfo.sellTicker == 'USDT' ? swapInfo.minSell : swapInfo.minBuy)){
			toast.error("You must be "+(swapInfo.sellTicker == 'INR' ? 'buy' : "sell")+" minimum "+ parseFloat(swapInfo.sellTicker == 'USDT' ? swapInfo.minSell : swapInfo.minBuy)+" "+swapInfo.sellTicker)
			return false
		}
		if(parseFloat(swapData.fromAmount) > parseFloat(swapInfo.sellLimit)){
			toast.error("You must be sell maximum "+swapInfo.sellLimit+" "+swapInfo.sellTicker)
			return false
		}
		if(parseFloat(swapData.toAmount) > parseFloat(swapInfo.buyLimit)){
			toast.error("You must be buy maximum "+swapInfo.buyLimit+" "+swapInfo.buyTicker)
			return false
		}
		if(parseFloat(swapData.fromAmount) > parseFloat(swapInfo.sellCoinBalance)){
			toast.error(swapInfo.sellTicker+" balance is insufficient")
			return false
		}
		let totalAmt=toFloat(parseFloat(swapData.fromAmount) + parseFloat(swapData.sellFee ? swapData.sellFee : 0))
		if(totalAmt > parseFloat(swapInfo.sellCoinBalance)){
			toast.error(swapInfo.sellTicker+" fee balance is insufficient")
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
		    setAuthData({...authData,balance:{...authData.balance,
				INR:(swapInfo.sellTicker == 'INR' ? response?.remainFromBal : response?.remainToBal),
				USDT:(swapInfo.sellTicker == 'USDT' ? response?.remainFromBal : response?.remainToBal)
			}})
			getSwapdata()
			getSwapHistory(0)
			setSwapData({...swapData,fromAmount:0,toAmount:0,buyFee:0,sellFee:0,totalGet:0,totalPay:0})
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
	const handleOrderModel = (t,k=-1) =>{
		setOrderDetails(t && k != -1 ? swapList[k] : {})
		setShowMdl(t)
	}

	// PROMO reward

	const [showPromoMdl,setShowPromoMdl] = useState(false)
	const [followStatus,setFollowStatus] = useState({_t:0,_tg:0,_i:0,_y:0})
	const [rloader,setRloader] = useState(false)
	useEffect(()=>{
		if(authData?.email && swapInfo){
			console.log({"aaaaa ->":authData,swapInfo})
			if(authData?.email && authData?.amlData?.status == 1 && (authData?.kycStatus!=1 || !authData?.state || !authData?.bankVerify || !authData?.whitelistCrypto || !authData?.whitePrimaryAdd || !authData?.isSetWithPin)){
				setStmodel(true)
			}
			if(authData?.amlData?.status == 1 && getCookieData('openAirdropPopup') != "true" && Object.values(swapInfo?.promoReward || {}).includes(0)){
				setShowPromoMdl(true)
			}
		}
	},[authData,swapInfo?.promoReward])
	const fllowSocial = async(t,swapvar) =>{
		let getCnt = localStorage.getItem("sctpreiinfstliwchneivw")
		getCnt = getCnt ? JSON.parse(getCnt) : {}
		console.log({getCnt})
		let _v = t == 1 ? "_t" : (t == 2 ? "_tg" : (t == 3 ? "_i" : "_y"))
		if(parseInt(getCnt[_v]) >= 2){
			if(rloader){
				return false
			}
			setRloader(true)
			let authTkn = getAuth()
			let response = await fetch(process.env.API_URL+"follow-social-channel", {
				method: 'POST',
				headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
				body:JSON.stringify({
					type:parseInt(t)
				})
				});
				if(response.status == 200){
					setRloader(false)
					getCnt[_v] = "-1"
					followStatus[_v] = "-1"
					setFollowStatus({...followStatus})
					setSwapInfo({...swapInfo,promoReward:{...swapInfo.promoReward,[swapvar]:true}})
				    response = await response.json()
				    toast.success(response.message)
				}else{
					setRloader(false)
					response = await response.json()
					if(response.message == 'Unauthorized'){
						setIsLogout(true)
					}else{
					   toast.error(response.message)
					}
				}
		}else if(parseInt(getCnt[_v]) != -1){
			getCnt[_v] = (getCnt[_v] ? parseInt(getCnt[_v]) : 0) + 1
		}
		localStorage.setItem("sctpreiinfstliwchneivw",JSON.stringify(getCnt))
	}

	
	const setShowPromoMdl2 = (t) =>{
		setStmodel(t)
	}
	const closeAirdropModel = () =>{
		setShowPromoMdl(false)
		setCookieData("openAirdropPopup",'true')
	}
    return (
		<>
		<Toaster position="top-right"/>
        <div className='mainPage'>
			<div className="container">
				<div className="row">
					<div className="col-xl-7">
					    <div className="row">
						    <div className="col-md-12">
							    <div className="card">
									{swapMarketLoader ? 
									    <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
									: 
									<>
									<div className="row">
                                        <div className="col-lg-12">
                                            <div className="section-title section-title-center">
                                            <h3 className="wow fadeInUp text-grediant">Market History</h3>
                                            <h6 className="wow fadeInUp subheading mb-3" data-wow-delay="0.2s" data-cursor="-opaque">
                                            showcasing real-time swap activity on our platform. Stay updated with transparent trade history, reflecting competitive rates and seamless exchanges.
                                            </h6>
                                            </div>
                                        </div>
                                    </div>
									<div className="card-body customscroll pt-2 pb-0">
										<div className="table-responsive wow fadeInUp" data-wow-delay="0.3s">
											<table className="table-striped table shadow-hover card-table border-no tbl-btn short-one mb-0">
												<thead>
													<tr>
														<td><div className="w-maxcontent"><b>Time</b></div></td>
														<td><div className="w-maxcontent"><b>Price</b></div></td>
														<td><div className="w-maxcontent"><b>Volume</b></div></td>
														<td><div className="w-maxcontent"><b>Oder</b></div></td>
														<td><div className="w-maxcontent"><b>State</b></div></td>
													</tr>
												</thead>
												<tbody>
													{marketTradeList.map((s,k)=>{
														return <tr key={k}>
															<td>
															<div className="w-maxcontent"><span>{dateconverttime(s.date)}</span></div>
															</td>
															<td>
																<div className="align-items-center d-flex w-maxcontent">
																	<div>
																		<img src={"/assets/images/INR.png"}  className="wp-25" alt=""/>
																	</div>
																	<div className="ms-1">
																		<span className="font-w50 mb-0">{s.inrPrice}</span>
																	</div>
																</div>
															</td>
															<td>
																<div className="align-items-center d-flex w-maxcontent">
																	<div>
																		<img src={"/assets/images/USDT.png"}  className="wp-25" alt=""/>
																	</div>
																	<div className="ms-1">
																		<span className="font-w50 mb-0  ">{s.sellTicker == 'INR' ? s.buyAmount : s.sellAmount}</span>
																	</div>
																</div>
															</td>
															<td>
																<div className="w-maxcontent"><span className={"text-"+(s.buyTicker == 'INR' ? 'danger' : 'success')}>{s.buyTicker == 'INR' ? "Sell" : "Buy"}</span></div>
															</td>
															<td>
																<div className="w-maxcontent"><span className=" ">{s.state}</span></div>
															</td>
															
														</tr>
													})}
													{marketTradeList.length <= 0 ?
														<tr>
															<td colSpan={5} className="text-center bg-white">
																<img src="/assets/images/nodata.jpg" className="pt-5 pb-5 nodataimg"/>
																<p><b className=" ">History Not Found</b></p>
															</td>
														</tr>
													:''}
												</tbody>
											</table>
										</div>
									</div>
									</>
									}
								</div>
							</div>
						</div>
					</div>
					<div className="col-xl-5">
						<div className="row">
						    <div className="col-md-12">
								<div className="card">
									
									{swapDataLoader ? 
									    <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
									: 
									<>
									<div className="row">
                                        <div className="col-lg-12">
                                            <div className="section-title section-title-center">
                                            <h3 className="wow fadeInUp text-grediant">Swap {swapInfo?.pair}</h3>
                                            <h6 className="wow fadeInUp subheading mb-3" data-wow-delay="0.2s" data-cursor="-opaque">
                                            Forgot your password? Enter your email to receive a one-time password (OTP) and securely reset your account.
                                            </h6>
                                            </div>
                                        </div>
                                    </div>
									<div className="card-body wow fadeInUp"  data-wow-delay="0.2s" data-cursor="-opaque">
										{!swapInfo?.userState ?
												<p className="deposit-warning">
													<span className="text-warning">
														<i className="fa fa-info-circle"></i> Please fillup your state in profile section. <Link href="/profile"><b className="text-warning">Click Here</b></Link>
													</span>
												</p>
												:''}
											<div className={!swapInfo?.userState ? "position-relative" : ""}>
											{!swapInfo?.userState ?
											<div className="swapover"></div>
											:''}
											<div className="row mbbal">
											    {/*<div className="col-md-12 mb-2 text-center swapbal-mob">
													<span className="badge me-2 badge-cyan mb-1">Balance : {formatCurrency(swapInfo?.sellCoinBalance)} {swapInfo?.sellTicker}</span>
													<span className="badge badge-cyan mb-1">Balance : {formatCurrency(swapInfo?.buyCoinBalance)} {swapInfo?.buyTicker}</span>
												</div>*/}
												<div className="col-md-12 mb-2 text-center swapbal">
													<span className="badge badge-trader mb-1 me-2"><img src={"/assets/images/USDT.png"} className="w-25px"/> BUY&nbsp;&nbsp;  ₹ {formatCurrency(swapInfo?.buyPrice)}</span>
													<span className="badge badge-trader mb-1 me-2"><img src={"/assets/images/USDT.png"} className="w-25px"/> SELL&nbsp;&nbsp;  ₹ {formatCurrency(swapInfo?.sellPrice)}</span>
												</div>
											</div>
											<div className="row">
												<div className="swap-subbox col-md-12">
													<div className="p-4">
														<div className="d-flex align-items-center gap-3 justify-content-between mb-3">
															<h5>From</h5>
															<div className="d-flex align-items-center swaplimitbox">
															<span>Limit : <b> {formatCurrency(swapInfo?.sellLimit)} {swapInfo?.sellTicker}</b>
															</span>
															</div>
														</div>
														<div className="d-flex align-items-center justify-content-between gap-3">
															<div className="text-end">
															<p className="me-2">
																<span>
																<img src={"/assets/images/"+swapInfo?.sellTicker+".png"} className="w-40px"/>
																<span className="shidetext"> {swapInfo?.sellTicker}</span>
																</span>
															</p>
															</div>
															<div className="form-group">
																<div className="input-group">
																	<input type="text" className="form-control swaptobox" value={swapData.fromAmount} onChange={(e)=>calAmount(1,e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} placeholder="0" />
																	<div className="input-group-text swaptomax cursor-pointer text-primary" onClick={()=>calAmount(1,swapInfo.sellLimit, 'M')}><b>Max</b></div>

																</div>
																{swapData?.sellFee > 0 ?
																<div className="mt-1 text-white text-end"><span className="mkp swapfeefont">Swap fee : <b>{formatCurrency(swapData?.sellFee)} {swapInfo?.sellTicker}</b></span></div>
																:''}
															</div>
														</div>
													</div>
												</div>
												<div className="swap-icon">
													<div className="px-2 py-3 rounded-5">
													<span className=" p-2 rounded-5 swapinner" onClick={()=>setSwapData({...swapData,pair:(swapData.pair == 'INR-USDT' ? 'USDT-INR' : 'INR-USDT')})}>
														{pairLoader ? <i className="fa fa-spin spinner-border"></i> : <img className="swapicon" src="/assets/images/swap.png"/>}
														</span>
													</div>
												</div>
												<div className="swap-subbox col-md-12">
													<div className="p-4">
														<div className="d-flex align-items-center gap-3 justify-content-between mb-3">
															<h5>To</h5>
															<div className="d-flex align-items-center swaplimitbox">
																<span>Buy Limit : <b>{formatCurrency(swapInfo?.buyLimit)} {swapInfo?.buyTicker}</b>
																</span>
															</div>
														</div>
														<div className="d-flex  justify-content-between gap-3">
															<div className="mt-2 text-end">
															<p className="mb-1">
																<span>
																<img src={"/assets/images/"+swapInfo?.buyTicker+".png"} className="w-40px"/>
																<span className="shidetext"> {swapInfo?.buyTicker}</span>
																</span>
															</p>
															</div>
															<div className="form-group mb-1">
																<div className="input-group">
																	<input type="text" className=" form-control" value={swapData.toAmount} onChange={(e)=>calAmount(2,e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} placeholder="0"/>
																</div>
																{swapData?.buyFee > 0 ?
																<div className="mt-1 text-white text-end"><span className="mkp swapfeefont">Swap fee : <b>{swapData?.buyFee} {swapInfo?.buyTicker}</b></span></div>
																:''}
															</div>
														</div>
														<div className="row">
															<div className="col-md-7 col-6">
																<span className="text-white mkp swapfeefont">Market Price : <b className="text-white">{swapInfo?.sellTicker == 'INR' ? '₹' : '$'}1 = {swapInfo?.sellTicker == 'INR' ? '$' : '₹'}{toFloat(swapInfo?.marketPrice)}</b></span>
															</div>
															<div className="col-md-5 col-6 text-right tswap">
																<p className="text-white mkp swapfeefont">Swap fee : <b>0.5%+GST</b></p>
															</div>
														</div>
														{swapData.fromAmount > 0 && swapData.toAmount > 0 ?
															<div className="col-md-12">
																{swapInfo?.sellTicker == 'INR' ? 
																<p className="text-white font-12 swapfeefont mb-0">You will get <b>{swapData.toAmount} {swapInfo?.buyTicker}</b> by swapping <b>{swapData.fromAmount} {swapInfo?.sellTicker}</b> in which fee & tax additionally</p>

																: <p className="text-white font-12 swapfeefont mb-0">Here you will get <b>{toFloat(swapData.toAmount - swapData.buyFee)} {swapInfo?.buyTicker}</b> by swapping <b>{swapData.fromAmount} {swapInfo?.sellTicker}</b> after fees & taxation</p>
															}
															</div>
															:''}
													</div>
												</div>
											</div>
											<div className="col-md-4 m-auto text-center mt-3">
												<button className='btn-primary-grediant w-100' disabled={swapLoader} onClick={()=>swapCoin()}><i className={(swapLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Swap</button>
											</div>
										</div>
									</div></>
                                    }
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="card mt-5">
					{swapListLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
						: 
					<>
					<div className="row">
						<div className="col-lg-12">
							<div className="section-title section-title-center">
							<h3 className="wow fadeInUp text-grediant"  data-wow-delay="0.2s" >My Trade History</h3>
							</div>
						</div>
					</div>
					<div className="pb-2">
						<div className="row wow fadeInUp"  data-wow-delay="0.3s" >
							<div className="col-xl-3 col-md-4 col-sm-5">
								<div className="form-group">
									<label className="mb-1"><strong>Date</strong></label>
									<div>
									<Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateformat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
									</div>
								</div>
							</div>
							<div className="col-xl-2 col-md-3 col-sm-4">
								<div className="form-group">
									<label className="mb-1"><strong>Type</strong></label>
									<select className='form-control' value={type} onChange={(e)=>setType(e.target.value)}>
									<option value="">All</option>
									{swapTypes.map((s,k)=>{
										return <option key={k} value={s}>{s.toUpperCase()}</option>
									})}
									
									</select>
								</div>
							</div>
							<div className="col-xl-2 col-md-3 col-sm-3 mb-3">
								<button className='btn-default btn-highlighted ser-btn' disabled={swapHisLoader} onClick={()=>searchdata()}><i className={'p-1 '+(swapHisLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
							</div>
						</div>
					</div>
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl  card-table">
							<tbody>
							{swapList.map((s,k)=>{
								return <tr className="wow fadeInUp" data-wow-delay={`${(k + 1) * 0.3}s`} key={k}>
									<td>
										<div className="w-maxcontent">
											<span>Date</span>
											<div className="tblrowdate"><b>{dateconvert(s.date)}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Swap For</span>
											<div className={"mt-6px"}><b className={(s.sellTicker == 'INR' ? 'badge-sm badge-success' : 'badge-sm badge-danger')}>{s.sellTicker == 'INR' ? 'Buy' : 'Sell'}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Amount (USDT)</span>
											<div className="d-flex align-items-center">
												<div className="project-media pt-1">
													<img src={"/assets/images/USDT.png"} className="w-25px h-25px" alt=""/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 tblamount">{s.sellTicker == 'INR' ? s.buyAmount : s.sellAmount} USDT</h5>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Price (INR)</span>
											<div className="d-flex align-items-center">
												<div className="project-media pt-1">
													<img src={"/assets/images/INR.png"} className="w-25px h-25px" alt=""/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 tblamount">{s.inrPrice} INR</h5>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Trade Total</span>
											<div className="d-flex align-items-center">
												<div className="project-media pt-1">
													<img src={"/assets/images/INR.png"} className="w-25px h-25px" alt=""/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 tblamount">{s.totalTrade} INR</h5>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="text-right w-maxcontent">
										<button className="btn-default btn-sm" onClick={()=>handleOrderModel(true,k)}><i className="fa fa-list me-1"></i> Order Details</button>
										<a download={true} href={"/invoices/swap/"+s.invoiceUrl} className="ml-11"><span className="btn-download-sm btn"><i className="fa fa-download"></i></span></a>	

										</div>
									</td>
							</tr>
							})}
							{swapList.length <= 0 ?
								<tr>
									<td colSpan={6} className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/images/nodata.jpg" className="nodataimg"/>
										<p><b className=" ">Trade History Not Found</b></p>
									</td>
								</tr>
							:''}
							</tbody>
						</table>
					</div>
					</>
					}
				</div>
				
				{swapList.length > 0 ? 
						<div className="col-xl-12 page-pagination">
							<ReactPaginate
								breakLabel="..."
								nextLabel=">"
								onPageChange={handlePageClick}
								pageRangeDisplayed={process.env.PAGELIMIT}
								pageCount={totalPage}
								previousLabel="<"
								renderOnZeroPageCount={null}
								containerClassName="pagination "
								activeClassName="active"
								/>
						</div>:''}
				
			</div>
		</div>
		<Modal show={showMdl} centered onHide={()=>handleOrderModel(false)}>
			<Modal.Header closeButton>
                 <h5>Order Details</h5>
			</Modal.Header>
			<Modal.Body>
				<div className="col-md-12">
					<table className="table orderdetail">
					    <tr className={"badge-"+(orderDetails.sellTicker == 'INR' ? 'success' : 'danger')+" light"}>
							<th>{orderDetails.pair}</th>
							<td className="text-end">{orderDetails.sellTicker == 'INR' ? 'Buy' : 'Sell'}</td>
						</tr>
						<tr>
							<th>Placed On</th>
							<td className="text-end">{dateconvert(orderDetails.date)}</td>
						</tr>
						<tr>
							<th>Swap Amount</th>
							<td className="text-end">{orderDetails.sellTicker == 'INR' ? orderDetails.buyAmount : orderDetails.sellAmount} {orderDetails.sellTicker == 'INR' ? orderDetails.buyTicker : orderDetails.sellTicker}</td>
						</tr>
						<tr>
							<th>Price</th>
							<td className="text-end">₹{orderDetails.inrPrice}</td>
						</tr>
						<tr>
							<th>Trade Total</th>
							<td className="text-end font-w900">₹{orderDetails.sellTicker == 'INR' ? toFloat(orderDetails.totalTrade + orderDetails.fee + orderDetails.gst + orderDetails.tds) : orderDetails.totalTrade}</td>
						</tr>
					</table>
					<hr/>
					<table className="table orderdetail mb-0">
						<tr>
							<th>Fee</th>
							<td className="text-end">₹{orderDetails.fee}</td>
						</tr>
						<tr>
							<th>GST</th>
							<td className="text-end">₹{orderDetails.gst}</td>
						</tr>
						{orderDetails.tds ?
						<tr>
							<th>TDS</th>
							<td  className="text-end">₹{orderDetails.tds}</td>
						</tr>:''}
					</table>
			   </div>
			   
			</Modal.Body>
        </Modal>
		<Modal show={showPromoMdl} size="lg" centered  backdrop="static" onHide={()=>closeAirdropModel()}>
			<Modal.Header closeButton>
                 <h5>Get ₹100 worth of IFV token PROMO Airdrop</h5>
			</Modal.Header>
			<Modal.Body>
				<div className="row">
					<div className="col-xl-3 col-sm-6 m-t35">
						<div className={"card card-coin promobox-"+(swapInfo?.promoReward?.kycVerify ? "success" : "secondary")}>
							<div className="card-body pl-1 pr-1 text-center">
							<p className={'currency-icon mb-3 user-box userbox-'+(swapInfo?.promoReward?.kycVerify ? "success" : "secondary")}><i className="fa fa-check-circle"></i></p>
							<h6 className="font-14 font-w600 mb-2  ">Get ₹{swapInfo?.promoIfvAmtData?.KYC_PROMO_AMOUNT} worth PROMO IFV</h6>
							{!swapInfo?.promoReward?.kycVerify ? <Link href="/kyc"><button className="btn btn-sm btn-success mt-2 promobtn">Verify KYC</button></Link> : ''}
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-sm-6 m-t35">
						<div className={"card card-coin promobox-"+(swapInfo?.promoReward?.swapSell ? "success" : "secondary")}>
							<div className="card-body pl-1 pr-1 text-center">
							<p className={'currency-icon mb-3 user-box userbox-'+(swapInfo?.promoReward?.swapSell ? "success" : "secondary")}><i className="fa fa-check-circle"></i></p>
							<h6 className="font-14 font-w600 mb-2  ">First Sell {swapInfo?.promoIfvAmtData?.SWAP_LIMIT_PROMOBAL} USDT+ & Get ₹{swapInfo?.promoIfvAmtData?.SWAP_PROMO_AMOUNT} worth PROMO IFV</h6>
							{!swapInfo?.promoReward?.swapSell ?
							<button className="btn btn-sm btn-youtube mt-2 promobtn" onClick={()=>setShowPromoMdl(false)}>Sell Now</button>
							:''}
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-sm-6 m-t35">
						<div className={"card card-coin promobox-"+(swapInfo?.promoReward?.swapBuy ? "success" : "secondary")}>
							<div className="card-body pl-1 pr-1 text-center">
							<p className={'currency-icon mb-3 user-box userbox-'+(swapInfo?.promoReward?.swapBuy ? "success" : "secondary")}><i className="fa fa-check-circle"></i></p>
							<h6 className="font-14 font-w600 mb-2  ">First Buy {swapInfo?.promoIfvAmtData?.SWAP_LIMIT_PROMOBAL} USDT+ & Get ₹{swapInfo?.promoIfvAmtData?.SWAP_PROMO_AMOUNT} worth PROMO IFV</h6>
							{!swapInfo?.promoReward?.swapBuy ? <button className="btn btn-sm btn-success mt-2 promobtn" onClick={()=>setShowPromoMdl(false)}>Buy Now</button> : ''}
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-sm-6 m-t35">
						<div className={"card card-coin promobox-"+(swapInfo?.promoReward?.refKycVerify ? "success" : "secondary")}>
							<div className="card-body pl-1 pr-1 text-center">
							<p className={'currency-icon mb-3 user-box userbox-'+(swapInfo?.promoReward?.refKycVerify ? "success" : "secondary")}><i className="fa fa-check-circle"></i></p>
							<h6 className="font-14 font-w600 mb-2  ">“{swapInfo?.promoIfvAmtData?.KYC_SP_PROMO_AMOUNT} IFV” token to KYC verified by Referral</h6>
							<Link href="/referral"><button className="btn btn-sm btn-twitter mt-2 promobtn">Referr</button></Link>
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-sm-6 m-t35">
						<div className={"card card-coin promobox-"+(swapInfo?.promoReward?.followTwitter ? "success" : "secondary")}>
							<div className="card-body pl-1 pr-1 text-center">
							<p className={'currency-icon mb-3 user-box userbox-'+(swapInfo?.promoReward?.followTwitter ? "success" : "secondary")}><i className="fa fa-check-circle"></i></p>
							<h6 className="font-13 font-w600 mb-2  ">Follow Twitter & Get ₹{swapInfo?.promoIfvAmtData?.SOCIAL_PROMO_AMOUNT} worth PROMO IFV</h6>
							{swapInfo?.promoReward?.followTwitter ? 
								<button className="btn btn-sm btn-twitter mt-2 promobtn cursor-not-allowed"><i className="mdi mdi-twitter"></i> Following</button>
							: 
								<a  href={followStatus._t  >= "2" ? "#" : process.env.TWITTER}><button className="btn btn-sm btn-twitter mt-2 promobtn" onClick={()=>fllowSocial(1,"followTwitter")}><i className="mdi mdi-twitter"></i> {followStatus._t  >= "2" ? "Get Reward" : "Follow"}</button></a>

							}
							
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-sm-6 m-t35">
						<div className={"card card-coin promobox-"+(swapInfo?.promoReward?.followTelegram ? "success" : "secondary")}>
							<div className="card-body pl-1 pr-1 text-center">
							<p className={'currency-icon mb-3 user-box userbox-'+(swapInfo?.promoReward?.followTelegram ? "success" : "secondary")}><i className="fa fa-check-circle"></i></p>
							<h6 className="font-13 font-w600 mb-2  ">Join Telegram & Get ₹{swapInfo?.promoIfvAmtData?.SOCIAL_PROMO_AMOUNT} worth PROMO IFV</h6>
							{swapInfo?.promoReward?.followTelegram ?
								<button className="btn btn-sm btn-tumblr  mt-2 promobtn cursor-not-allowed"><i className="mdi mdi-telegram"></i> Joined</button>
							: 
								<a  href={followStatus._tg  >= "2" ? "#" : process.env.TELEGRAM}><button className="btn btn-sm btn-tumblr  mt-2 promobtn" onClick={()=>fllowSocial(2,"followTelegram")}><i className="mdi mdi-telegram"></i> {followStatus._tg  >= "2" ? "Get Reward" : "Join"}</button></a>

							}
							
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-sm-6 m-t35">
						<div className={"card card-coin promobox-"+(swapInfo?.promoReward?.followInstagram ? "success" : "secondary")}>
							<div className="card-body pl-1 pr-1 text-center">
							<p className={'currency-icon mb-3 user-box userbox-'+(swapInfo?.promoReward?.followInstagram ? "success" : "secondary")}><i className="fa fa-check-circle"></i></p>
							<h6 className="font-13 font-w600 mb-2  ">Follow Instagram & Get ₹{swapInfo?.promoIfvAmtData?.SOCIAL_PROMO_AMOUNT} worth PROMO IFV</h6>
							{swapInfo?.promoReward?.followInstagram ?
								<button className="btn btn-sm btn-instagram  mt-2 promobtn cursor-not-allowed" ><i className="mdi mdi-instagram"></i> Following</button>
							: 
								<a  href={followStatus._i  >= "2" ? "#" : process.env.INSTAGRAM}><button className="btn btn-sm btn-instagram  mt-2 promobtn" onClick={()=>fllowSocial(3,"followInstagram")}><i className="mdi mdi-instagram"></i> {followStatus._i  >= "2" ? "Get Reward" : "Follow"}</button></a>

							}
							
							</div>
						</div>
					</div>
					<div className="col-xl-3 col-sm-6 m-t35">
						<div className={"card card-coin promobox-"+(swapInfo?.promoReward?.followYoutube ? "success" : "secondary")}>
							<div className="card-body pl-1 pr-1 text-center">
							<p className={'currency-icon mb-3 user-box userbox-'+(swapInfo?.promoReward?.followYoutube ? "success" : "secondary")}><i className="fa fa-check-circle"></i></p>
							<h6 className="font-13 font-w600 mb-2  ">Subscribe Youtube & Get ₹{swapInfo?.promoIfvAmtData?.SOCIAL_PROMO_AMOUNT} worth PROMO IFV</h6>
							{swapInfo?.promoReward?.followYoutube ? 
							<button className="btn btn-sm btn-youtube mt-2 promobtn cursor-not-allowed"><i className="mdi mdi-youtube"></i> Subscribed</button>
							: 
							<a  href={followStatus._y  >= "2" ? "#" : process.env.YOUTUBE}><button className="btn btn-sm btn-youtube mt-2 promobtn" onClick={()=>fllowSocial(4,"followYoutube")}><i className="mdi mdi-youtube"></i> {followStatus._y  >= "2" ? "Get Reward" :"Subscribe"}</button></a>

							}
							
							</div>
						</div>
					</div>
			   </div>
			   
			</Modal.Body>
        </Modal>

		<Modal show={stmodel}  centered  backdrop="static" >
			<Modal.Body className="pb-2">
				<div className="row pb-3 sthead">
					<div className="col-11">
						<div className="text-dark font-w600 font-17">Complete mandatory step to continue
						</div>
					</div>
					<div className="col-1">
						<div className="text-center cursor-pointer" onClick={()=>setShowPromoMdl2(false)}><i className="fa fa-times"></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t25 stborder">
					<div className="col-10">
						<div className="text-info"><Link href="/kyc">KYC Verification
						</Link></div>
					</div>
					<div className="col-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle "+(authData?.kycStatus == 1 ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t25 stborder">
					<div className="col-10">
						<div className="text-info"><Link href="/profile">My State</Link>
						</div>
					</div>
					<div className="col-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle"+(authData?.state ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t25 stborder">
					<div className="col-10">
						<div className="text-info"><Link href="/profile">Bank A/C Verification</Link>
						</div>
					</div>
					<div className="col-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle"+(authData?.bankVerify ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t25 stborder">
					<div className="col-10">
						<div className="text-info"><Link href="/profile">Whitelist Crypto Address</Link>
						</div>
					</div>
					<div className="col-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle "+(authData?.whitelistCrypto ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t25 stborder">
					<div className="col-10">
						<div className="text-info"><Link href="/profile">Set Primary Wallet Address</Link>
						</div>
					</div>
					<div className="col-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle "+(authData?.whitePrimaryAdd ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   <div className="row m-t25 align-items-center">
					<div className="col-10">
						<div className="text-info"><Link href="/security">Set a Withdrawal Password</Link>
						</div>
					</div>
					<div className="col-2">
						<div className="text-center"><i className={"status-task fa fa-check-circle "+(authData?.isSetWithPin ? " status-cmp" : "")}></i>
						</div>
					</div>
			   </div>
			   
			</Modal.Body>
        </Modal>
		</>	 
    )
}