import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat,dateconvert, filterdate } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
export default function Swap() {
	const {setPageLoader,setIsLogout} = useContext(ContextData)
	const swapTypes = ['INR-USDT','USDT-INR']
	const [swapData,setSwapData] = useState({pair:swapTypes[0],fromAmount:0,toAmount:0,buyFee:0,sellFee:0,totalGet:0,totalPay:0})
	const [swapLoader,setSwapLoader] = useState(false)
	const [swapInfo,setSwapInfo] = useState()
	const [pairLoader,setPairLoader] = useState(false)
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
			setSwapInfo(response.data)
			setSwapData({...swapData,fromAmount:0,toAmount:0,buyFee:0,sellFee:0,totalGet:0,totalPay:0})
			setPageLoader(false)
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
	const calAmount = (type,amount) =>{
		amount = amount ? toFloat(amount) : 0
		let pairArr=swapData.pair.split('-');
        if(type == 1){
			let sellFee = 0
			if(pairArr[0]=="INR" && amount > 0){ // Buy with INR (fee will deduct from INR wallet)
				sellFee = toFloat(amount * 0.005); // 1% fees with 18% GST
			}else{
				sellFee = 0
			}
			let amt = amount > 0 ? toFloat(amount * swapInfo.marketPrice) : 0
			let buyFee = 0
			if(pairArr[0] != "INR" && amt > 0){
				buyFee = toFloat((amt * 0.005) + (amt * 0.01)); // 1% fees with 18% GST // 1% TDS
			}else{
				buyFee = 0
			}
			let totalPay = toFloat(amount + sellFee)
			let totalGet = toFloat(amt - buyFee)
		   setSwapData({...swapData,fromAmount:amount,toAmount:amt,sellFee:sellFee,buyFee:buyFee,totalGet:totalGet,totalPay:totalPay})
		}else{
			let buyFee = 0
			if(pairArr[0] != "INR" && amount > 0){
				buyFee = toFloat((amount * 0.005) + (amount * 0.01)); // 1% fees with 18% GST  // 1% TDS
			}else{
				buyFee = 0
			}
			let amt = amount > 0 ? toFloat(amount / swapInfo.marketPrice) : 0
			let sellFee = 0
			if(pairArr[0]=="INR" && amt > 0){ // Buy with INR (fee will deduct from INR wallet)
				sellFee = toFloat(amt * 0.005); // 1% fees with 18% GST
			}else{
				sellFee = 0
			}
			let totalPay = toFloat(amt + sellFee)
			let totalGet = toFloat(amount - buyFee)
		   setSwapData({...swapData,toAmount:amount,fromAmount:amt,sellFee:sellFee,buyFee:buyFee,totalGet:totalGet,totalPay:totalPay})
		}
	}
	

	// Swap history

	const [swapList,setSwapList] = useState([])
	const [swapHisLoader,setSwapHisLoader] = useState(false)
	const [page, setPage] = useState(0);  
	const [totalPage, setTotalPage] = useState(0);  
	const [type, setType] = useState(''); 
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
	
	const getSwapHistory = async() =>{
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
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
	  useEffect(()=>{
		getSwapHistory()
	  },[page])
	 
	  const handlePageClick = (event) => {
		setPage(event.selected)
		console.log(event)
	  };
	  const searchdata = () =>{
		setSwapHisLoader(true)
		if(page > 0){
		  setPage(0)
		}else{
		  getSwapHistory()
		}
	  }


	  // market trade history
	  const [marketTradeList,setMarketTradeList] = useState([])
	  const getMarketTradeHis = async() =>{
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
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
	  useEffect(()=>{
		getMarketTradeHis()
	  },[])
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
		 if(parseFloat(swapData.fromAmount) + parseFloat(swapData.sellFee ? swapData.sellFee : 0) > parseFloat(swapInfo.sellCoinBalance)){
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
		 getMarketTradeHis()
		 if(page == 0){
			getSwapHistory()
		 }else{
			setPage(0)
		 }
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
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h2 className="font-w600 title mb-2 me-auto ">Swap</h2>
				</div>
				<div className="row">
					<div className="col-xl-7">
					    <div className="row">
						    <div className="col-md-12">
							    <div className="card">
								    <div className="card-header">
										<h4 className="mb-0">Market Trade History</h4>
									</div>
									<div className="card-body tbl-markethis customscroll pt-2">
									    <div className="table-responsive">
											<table className="table shadow-hover card-table border-no tbl-btn short-one">
											    <thead>
													<tr>
														<td className="text-black"><div className="w-maxcontent"><b>Pay</b></div></td>
													    <td className="text-black"><div className="w-maxcontent"><b>Receive</b></div></td>
														<td className="text-black"><div className="w-maxcontent"><b>Market Price</b></div></td>
														<td className="text-black"><div className="w-maxcontent"><b>Fee</b></div></td>
														<td className="text-black"><div className="w-maxcontent"><b>Date</b></div></td>
													</tr>
												</thead>
												<tbody>
													{marketTradeList.map((s,k)=>{
														return <tr key={k}>
															<td>
																<div className="align-items-center d-flex w-maxcontent">
																	<div>
																		<img src={"/assets/user/images/"+s.sellTicker+".png"}  className="w-30" alt=""/>
																	</div>
																	<div className="ms-2">
																		<h5 className="font-w50 mb-0 text-black">{s.sellAmount} {s.sellTicker}</h5>
																	</div>
																</div>
															</td>
															<td>
															    <div className="align-items-center d-flex w-maxcontent">
																	<div>
																		<img src={"/assets/user/images/"+s.buyTicker+".png"}  className="w-30" alt=""/>
																	</div>
																	<div className="ms-2">
																		<h5 className="font-w50 mb-0 text-black">{s.buyAmount} {s.buyTicker}</h5>
																	</div>
																</div>
															</td>
															<td>
																<div className="w-maxcontent"><span className="text-black">{s.marketPrice} {s.buyTicker}</span></div>
															</td>
															<td>
															    <div className="w-maxcontent">
																	{s.fee ? <div className="text-dark"><span>Swap fee : <b>{s.fee} {s.buyTicker}</b></span></div> : '-'}
																	{s.tds ? <div className="text-dark"><span>TDS : <b>{s.tds} {s.buyTicker}</b></span></div> : ''}
																</div>
															</td>
															<td>
															   <div className="w-maxcontent"><span className="text-black">{dateconvert(s.date)}</span></div>
															</td>
														</tr>
													})}
													
												</tbody>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="col-xl-5">
						<div className="row">
						    <div className="col-md-12">
								<div className="card">
									<div className="card-header">
										<h4>Swap {swapInfo?.pair}</h4>
									</div>
									<div className="card-body pt-3 pb-4">
									<div className="row">
										<div className="col-md-12 mb-2 text-center">
											<span className="badge me-2 badge-cyan">{swapInfo?.sellTicker} Balance : {swapInfo?.sellCoinBalance} {swapInfo?.sellTicker}</span>
											<span className="badge badge-cyan">{swapInfo?.buyTicker} Balance : {swapInfo?.buyCoinBalance} {swapInfo?.buyTicker}</span></div></div>
										<div className="row">
											<div className="swap-subbox col-md-12">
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
														{swapData?.sellFee > 0 ?
														<div className="mt-1 text-black text-end">Swap fee : <b>{swapData?.sellFee} {swapInfo?.sellTicker}</b></div>
														:''}
													</div>
												</div>
												</div>
											</div>
											<div className="swap-icon">
												<div className="px-2 py-3 rounded-5">
												<span className=" p-2 rounded-5 swapinner" onClick={()=>setSwapData({...swapData,pair:(swapData.pair == 'INR-USDT' ? 'USDT-INR' : 'INR-USDT')})}>
													{pairLoader ? <i className="fa fa-spin spinner-border"></i> : <img className="swapicon" src="/assets/user/images/swap.png"/>}
													</span>
												</div>
											</div>
											<div className="swap-subbox col-md-12">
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
														{swapData?.buyFee > 0 ?
														<div className="mt-1 text-black text-end">Swap fee : <b>{swapData?.buyFee} {swapInfo?.buyTicker}</b></div>
														:''}
														<div className="mt-1"><span className="text-dark">Market Price : <b className="text-black">1 {swapInfo?.sellTicker} = {swapInfo?.marketPrice} {swapInfo?.buyTicker}</b></span></div>
													</div>
												</div>
												</div>
											</div>
										</div>
										{swapData.fromAmount > 0 && swapData.toAmount > 0 ?
										<div className="col-md-12 mt-3">
                                             <p className="text-black">You will get <b>{swapData?.totalGet} {swapInfo?.buyTicker}</b> by swapping <b>{swapData?.totalPay} {swapInfo?.sellTicker}</b></p>
										</div>
										:''}
										<div className="col-md-12 text-center mt-3">
											<button className='btn  btn-common' disabled={swapLoader} onClick={()=>swapCoin()}><i className={(swapLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Swap</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">My Trade History</h3>
				</div>
				<div className="card">
					<div className="card-header pb-2 d-block border-0">
						<div className="row">
							<div className="col-md-3">
								<div className="form-group">
									<label className="mb-1"><strong>Date</strong></label>
									<div>
									<Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
									</div>
								</div>
							</div>
							<div className="col-md-2">
							<div className="form-group">
									<label className="mb-1"><strong>Type</strong></label>
									<select className='form-control' value={type} onChange={(e)=>setType(e.target.value)}>
									<option value="">All</option>
									{swapTypes.map((s,k)=>{
										return <option value={s}>{s.toUpperCase()}</option>
									})}
									
									</select>
								</div>
							</div>
							<div className="col-md-2 mb-3">
								<button className='btn click-btn btn-common ser-btn' disabled={swapHisLoader} onClick={()=>searchdata()}><i className={'p-1 '+(swapHisLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
							</div>
						</div>
					</div>
				</div>
				<div className="project-list-group">
					{swapList.map((s,k)=>{
						return <div className="card" key={k}>
						<div className="project-info">
							<div className="col-xl-3 my-2 col-lg-4 col-sm-6">
								<p className="text-primary mb-1"><b>{s.pair}</b></p>
								<h5 className="title font-w600 mb-2"><span className="text-black">Market price : {s.marketPrice} {s.buyTicker}</span></h5>
								<div className="text-dark"><i className="far fa-calendar me-3" aria-hidden="true"></i>Date : {dateconvert(s.date)}</div>
							</div>
							<div className="col-xl-3 my-2 col-lg-4 col-sm-6">
								<div className="d-flex align-items-center">
									<div className="project-media">
										<img src={"/assets/user/images/"+s.sellTicker+".png"} alt=""/>
									</div>
									<div className="ms-2">
										<span>Pay</span>
										<h5 className="mb-0 pt-1 font-w50 text-black">{s.sellAmount} {s.sellTicker}</h5>
									</div>
								</div>
							</div>
							<div className="col-xl-3 my-2 col-lg-4 col-sm-6">
								<div className="d-flex align-items-center">
									<div className="project-media">
										<img src={"/assets/user/images/"+s.buyTicker+".png"} alt=""/>
									</div>
									<div className="ms-2">
										<span>Receive</span>
										<h5 className="mb-0 pt-1 font-w50 text-black">{s.buyAmount} {s.buyTicker}</h5>
									</div>
								</div>
							</div>
							<div className="col-xl-2 my-2 col-lg-6 col-sm-6">
								<div className="d-flex align-items-center">
									<div className="ms-2">
										<h5 className="title font-w600 mb-0">Fee</h5>
										{s.fee ? <div className="text-dark"><span>Swap fee : <b>{s.fee} {s.buyTicker}</b></span></div> : '-'}
										{s.tds ? <div className="text-dark"><span>TDS : <b>{s.tds} {s.buyTicker}</b></span></div> : ''}
									</div>
								</div>
							</div>
							<div className="col-xl-1 my-2 text-end col-lg-6 col-sm-6">
							  <a download={true} href={"/invoices/swap/"+s.invoiceUrl}><span className="badge light badge-info"><i className="fa fa-download"></i></span></a>
							</div>
						</div>
					</div>
					})}
					{swapList.length <= 0 ?
						<div className="card">
							<div className="col-md-12 pb-3 pt-3 text-center">
								<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
								<p><b className="text-black">Trade History Not Found</b></p>
							</div>
						</div>
					:''}
				</div>
				{swapList.length > 0 ? 
						<div className="col-xl-12">
							<ReactPaginate
								breakLabel="..."
								nextLabel=">"
								onPageChange={handlePageClick}
								pageRangeDisplayed={process.env.ADM_PAGE_LIMIT}
								pageCount={totalPage}
								previousLabel="<"
								renderOnZeroPageCount={null}
								containerClassName="float-end pagination pagination-sm pagination-gutter pagination-primary"
								pageClassName="page-item"
								pageLinkClassName="page-link"
								previousLinkClassName="page-link"
								nextLinkClassName="page-link"
								activeClassName="active"
								previousClassName="page-item page-indicator"
								nextClassName="page-item page-indicator"
								/>
						</div>:''}
				
			</div>
		</div></>	 
    )
}