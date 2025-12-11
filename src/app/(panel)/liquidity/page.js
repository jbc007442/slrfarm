"use client"
import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { dateconvert, filterdate,formatCurrency,getAuth, setAuth, toFloat } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import Modal from 'react-bootstrap/Modal';
import Image from "next/image"
export default function Liquidity() {
	const {setPageLoader,setIsLogout,authData,setAuthData} = useContext(ContextData)
	const LiqType = ['INR-USDT']
	const [liqData,setLiqData] = useState({pair:LiqType[0],amount:'',liqAmount:0,lpAmount:0})
	const [LiqLoader,setLiqLoader] = useState(false)
	const [liqInfo,setLiqInfo] = useState()
	const [liqTerms,setLiqTerms] = useState(false)
	const [liquidityHis,setLiquidityHis] = useState([])
	const [liqHisLoader,setLiqHisLoader] = useState(false)
	const [page, setPage] = useState(0);  
	const [totalPage, setTotalPage] = useState(0);  
	const [type, setType] = useState(''); 
	const [removeLiqRate, setRemoveLiqRate] = useState(0); 
	const [LpToInr, setLpToInr] = useState(0); 

	const [removeLiqLoader,setRemoveLiqLoader] = useState(false)
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
	const [showMdl,setShowMdl] = useState(false)
	const [removelpMdl,setRemovelpMdll] = useState(false)
	const [lqLoader,setLqLoader] = useState(true)

	const getLiquidityHistory = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-liquidity-history", {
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
	
		setPageLoader(false)
		if(response.status == 200){
		response = await response.json()
		setLiqHisLoader(false)
		setLiquidityHis(response.data.liquiHisData)
		setTotalPage(response.data.totalPage)
		}else{
		response = await response.json()
		if(response.message == 'Unauthorized'){
			setIsLogout(true)
		}
		}
	}

	const getLiqData = async() =>{
		setLqLoader(true)
		let authTkn = getAuth()
       let response = await fetch(process.env.API_URL+"get-lpData", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			pair:liqData.pair
		})
		});
		if(response.status == 200){
			setLqLoader(false)
			response = await response.json()
			setLiqInfo(response.data)
			setRemoveLiqRate(response?.data?.removeLiqRate || 0)
			setLpToInr(response?.data?.lpToinrRate || 0)
			setLiqData({...liqData,amount:'',liqAmount:0,lpAmount:0})
			setPageLoader(false)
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
		getLiqData()
	},[liqData.pair])
    useEffect(()=>{
		setPageLoader(false)
	},[])
	const calAmount = (amount) =>{
        let amt = amount > 0 && amount != '' ? toFloat((amount / 2) * liqInfo.addLiqRate) : 0
		let lpAmt = amount > 0 && amount != '' ? toFloat(amount * liqInfo.LpMarketPrice,2) : 0
		setLiqData({...liqData,amount:amount,liqAmount:amt,lpAmount:lpAmt})
		
	}
	const addCoinLiq = async() =>{
		if(LiqLoader){
			setShowMdl(false)
			return false
		}
		if(!liqData.amount || liqData.amount == ''){
		   toast.error("Enter "+liqInfo.ticker+" amount")
		   setShowMdl(false)
		   return false
		}
		if(((liqData.amount-10000)/100)  % 1 != 0){ 
			toast.error('You can set liquidity like 10,000, 10,100, 10,200 and so on');
			setShowMdl(false)
			return false
		}
		if(parseFloat(liqInfo?.minLiquidityAmount) >  parseFloat(liqData.amount)){
			toast.error("You must be provide minimum "+liqInfo?.minLiquidityAmount+" "+liqInfo?.ticker)
			setShowMdl(false)
			return false
		}
		if(parseFloat(liqData.amount / 2) > parseFloat(liqInfo.coinBalance)){
			toast.error(liqInfo.ticker+" balance is insufficient")
			setShowMdl(false)
			return false
		 }
		if(parseFloat(liqData.liqAmount) > parseFloat(liqInfo.LiqCoinBalance)){
			toast.error(liqInfo.LiqCoinTicker+" balance is insufficient")
			setShowMdl(false)
			return false
		}
		if(!liqTerms){
			toast.error("Please accept liquidity principal")
			return false
		}
		let authTkn = getAuth()
		setLiqLoader(true)
		let response = await fetch(process.env.API_URL+"provide-liquidity", {
		 method: 'POST',
		 headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		 body:JSON.stringify({
			 pair:liqData.pair,
			 amount:parseFloat(liqData.amount)
		 })
		 });
		 if(response.status == 200){
			response = await response.json()
			getLiqData()
			if(page > 0){
				setPage(0)
			}else{
				getLiquidityHistory()
			}
			setAuthData({...authData,balance:{...authData.balance,INR:response?.inrBal,USDT:response?.usdtBal,LP:response?.lpBal,VLP:response?.vlpBal}})

			setLiqData({...liqData,amount:'',toAmount:0})
			setLiqTerms(false)
			setLiqLoader(false)
			setShowMdl(false)
			toast.success(response.message)
		 }else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}else{
				setLiqLoader(false)
				
				toast.error(response.message)
			}
		 }
	}


    // Liquidity List

	
	useEffect(()=>{
		getLiquidityHistory()
	},[page])
	
	const handlePageClick = (event) => {
		setPage(event.selected)
	};
	const searchdata = () =>{
		setLiqHisLoader(true)
		if(page > 0){
		setPage(0)
		}else{
		getLiquidityHistory()
		}
	}
    const removelp = async() =>{
		if(removeLiqLoader || liqInfo?.LPBalance <= 0){
           return false
		}
		if(!removeLpData?.isEnough){
			toast.error("system wallet balance is insufficient")
			return false
		 }
		if(!removeLpAmt || removeLpAmt == ''){
			toast.error("Enter LP Amount")
           return false
		}
		if(liqInfo?.LPBalance < parseFloat(removeLpAmt)){
			toast.error("Your LP balance is insufficient")
            return false
		}
		if(parseFloat(removeLpAmt) < 0.1){
			toast.error("You can redeem minimum 0.1 LP")
            return false
		}
		let authTkn = getAuth()
		setRemoveLiqLoader(true)
		let response = await fetch(process.env.API_URL+"remove-liquidity", {
			method: 'POST',
			headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
			body:JSON.stringify({
				amt:removeLpAmt,
				isBalType:removeLpData.isBalType
			})
			});
		if(response.status == 200){
			response = await response.json()
			getLiqData()
			if(page > 0){
				setPage(0)
			}else{
				getLiquidityHistory()
			}
			setAuthData({...authData,balance:{...authData.balance,INR:response?.inrBal,USDT:response?.usdtBal,LP:response?.lpBal,VLP:response?.vlpBal}})
			setRemoveLiqLoader(false)
			openRemoveLpCfmModal(0)
			toast.success(response.message)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}else{
				setRemoveLiqLoader(false)
				toast.error(response.message)
			}
		}
	}
	const openCfmModal = (t) =>{
		if(t == 1){
			if(LiqLoader){
				return false
			}
			if(!liqData.amount || liqData.amount == ''){
			   toast.error("Enter "+liqInfo.ticker+" amount")
			   return false
			}
			if(((liqData.amount-10000)/100)  % 1 != 0){ 
				toast.error('You can set liquidity like 10,000, 10,100, 10,200 and so on');
				return false
			}
			if(parseFloat(liqInfo?.minLiquidityAmount) >  parseFloat(liqData.amount)){
				toast.error("You must be provide minimum "+liqInfo?.minLiquidityAmount+" "+liqInfo?.ticker)
				return false
			}
			if(parseFloat(liqData.amount / 2) > parseFloat(liqInfo.coinBalance)){
				toast.error(liqInfo.ticker+" balance is insufficient")
				return false
			 }
			if(parseFloat(liqData.liqAmount) > parseFloat(liqInfo.LiqCoinBalance)){
				toast.error(liqInfo.LiqCoinTicker+" balance is insufficient")
				return false
			}
			setShowMdl(true)
		}else{
			if(t == 0 && LiqLoader){
				return false
			}
			setShowMdl(false)
			setLiqLoader(false)
	    }
	}
    const [removeLpAmt,setRemoveLpAmt] = useState('')
	const openRemoveLpCfmModal = (t) =>{
		if(parseFloat(liqInfo?.sysInrWallet) <= 0 && parseFloat(liqInfo?.sysUsdtWallet) <= 0){
			toast.error("system wallet balance is insufficient")
			return false
		 }
		setRemoveLpData({INR:0,USDT:0,isEnough:false,isBalType:0})
		if(t == 1){
			if(removeLiqLoader){
				return false
			}
			setRemovelpMdll(true)
		}else{
			if(t == 0 && LiqLoader){
				return false
			}
			setRemovelpMdll(false)
			setRemoveLiqLoader(false)

	    }
		setRemoveLpAmt('')
	}
	const [removeLpData,setRemoveLpData] = useState({INR:0,USDT:0,isEnough:false,isBalType:0})
	const countRemoveLpAmt = (amt) =>{
		if(amt > 0){
			let totalInr = toFloat(amt * LpToInr)
			let getInr = toFloat(totalInr/2)
			let getUsdt = toFloat(getInr * removeLiqRate)
			let isEnough = true
			let isBalType = 0
			if(parseFloat(liqInfo?.sysInrWallet) < getInr){
				if(parseFloat(liqInfo?.sysUsdtWallet) >= toFloat(getUsdt * 2)){
					getUsdt = getUsdt * 2
					getInr = 0
					isBalType = 1
				}else{
					getUsdt=0
					getInr=0
					isEnough = false
				}
			}
			if(parseFloat(liqInfo?.sysUsdtWallet) < getUsdt){
				if(parseFloat(liqInfo?.sysInrWallet) >= toFloat(totalInr)){
					getInr = totalInr
					getUsdt = 0
					isBalType = 2
				}else{
					getUsdt=0
					getInr=0
					isEnough = false
				}
			}
			setRemoveLpData({INR:getInr,USDT:getUsdt,isEnough:isEnough,isBalType:isBalType})
			if(!isEnough){
               toast.error("system wallet balance is insufficient")
			   return false
			}
		}else{
			setRemoveLpData({INR:0,USDT:0,isEnough:false,isBalType:0})
		}
		let dAmt = amt.split('.')
		let nAmt = 0
		if(dAmt[1] && dAmt[1].length > 2){
			nAmt = dAmt[0]+'.'+dAmt[1].substr(0,2)
		}else{
			nAmt = amt
		}
		setRemoveLpAmt(nAmt)
	}
    return (
		<>
		<div className='inner-section'>
            <div className='container'>
				<div className='row'>
					<div className='col-md-12'>
					<p className='page-title'>Liquidity</p>
					</div>
				</div>
				<div className="row">
					<div className="col-xl-12">
						<div className="row">
							<div className="col-xl-8 col-md-12">
								<div className="row">
									<div className="col-xl-6 col-sm-6 col-6 mb-4">
										<div className="card">
											{lqLoader ? 
									        <div className="preDataLoader h-100"><i className="fa fa-spin spinner-border"></i></div>
												:
                                                <div className='row'>
                                                    <div className='col-md-2'>
                                                        <div className='card-icon-box box-light-info'>
                                                            <Image src={'/assets/images/USDT.png'} alt={'USDT'} width={32} height={32} unoptimized />
                                                        </div>
                                                     </div>
                                                    <div className="col-md-10">
                                                        <p className='text-14 text-gray mb-0'>PRICE</p>
                                                        <p className='text-20 text-white font-w400 mb-0'>{liqInfo?.removeLiqINRprice} INR</p>
                                                        <div className="progress bg-light-info mb-2">
                                                            <div className="progress-bar progress-animated bg-info" style={{"width":"50%"}}></div>
                                                        </div>
                                                        <p className='text-12 text-gray mb-0'>USDT/INR</p>
                                                    </div>
                                                </div>
                                            }
										</div>
									</div>
									<div className="col-xl-6 col-sm-6 col-6 mb-4">
										<div className="card">
										{lqLoader ? 
									           <div className="preDataLoader h-100"><i className="fa fa-spin spinner-border"></i></div>
												:
                                                <div className='row'>
                                                    <div className='col-md-2'>
                                                        <div className='card-icon-box box-primary text-20 font-w400 text-white'>
                                                            LP
                                                        </div>
                                                     </div>
                                                    <div className="col-md-10">
                                                        <p className='text-14 text-gray mb-0'>PRICE</p>
                                                        <p className='text-20 text-white font-w400 mb-0'>{liqInfo?.lpToinrRate} INR</p>
                                                        <div className="progress bg-light-primary mb-2">
                                                            <div className="progress-bar progress-animated bg-primary" style={{"width":"70%"}}></div>
                                                        </div>
                                                        <p className='text-12 text-gray mb-0'>LP/{liqInfo?.ticker}</p>
                                                    </div>
                                                </div>
                                            }
										</div>
									</div>
								</div>
                                <div className="row mb-4">
                                    <div className="col-md-12">
                                        <div className="card">
                                            <div className="row">
                                                <div className="col-md-12"><p className="mb-2 text-white text-20 font-w600">Pool Status</p></div>
                                                <div className="col-xl-6 col-sm-6 col-6">
                                                    <div className="card">
                                                    {lqLoader ? 
                                                    <div className="preDataLoader h-100 mt-5 mb-5"><i className="fa fa-spin spinner-border"></i></div> :
                                                        <div className='row'>
                                                            <div className='col-md-12 d-flex align-items-center'>
                                                            <div className='card-icon-box box-primary'>
                                                                <Image src={"/assets/images/"+(liqInfo?.ticker == "INR" ? "rupees-icon.png" : "doller-icon.png")} alt="icon" width={24} height={24} unoptimized />
                                                            </div>
                                                            <div>
                                                                <p className='card-balance-label mb-0'>{liqInfo?.ticker} Balance</p>
                                                                <p className='card-balance mb-0'>{formatCurrency(liqInfo?.coinBalance)} <span><sub className='font-12'>{liqInfo?.ticker}</sub></span></p>
                                                            </div>
                                                            </div>
                                                        </div>
                                                    }
                                                    </div>
                                                </div>
                                                <div className="col-xl-6 col-sm-6 col-6">
                                                    <div className="widget-stat card liqblcard">
                                                    {lqLoader ? 
                                                    
                                                    <div className="preDataLoader h-100 mt-5 mb-5"><i className="fa fa-spin spinner-border"></i></div> :
                                                        <div className='row'>
                                                        <div className='col-md-12 d-flex align-items-center'>
                                                        <div className='card-icon-box box-success'>
                                                            <Image src={"/assets/images/"+(liqInfo?.LiqCoinTicker == "INR" ? "rupees-icon.png" : "doller-icon.png")} alt="icon" width={24} height={24} unoptimized />
                                                        </div>
                                                        <div>
                                                            <p className='card-balance-label mb-0'>{liqInfo?.LiqCoinTicker} Balance</p>
                                                            <p className='card-balance mb-0'>{formatCurrency(liqInfo?.LiqCoinBalance)} <span><sub className='font-12'>{liqInfo?.LiqCoinTicker}</sub></span></p>
                                                        </div>
                                                        </div>
                                                    </div>
                                                    }
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-12">
                                    <div className="card">
                                        <div className="row">
                                            <div className="col-md-12"><p className="mb-2 text-white text-20 font-w600">Open LP</p></div>
                                            {lqLoader ? 
                                                    <div className="preDataLoader mb-3 mt-3 h-100"><i className="fa fa-spin spinner-border"></i></div> :
                                                        
                                            <div className="col-md-12">
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <div className="card">
                                                            <div className='row'>
                                                                <div className='col-md-12 d-flex align-items-center'>
                                                                    <div className='card-icon-box box-purple'>
                                                                        <Image src={"/assets/images/trade-icon.png"} alt="icon" width={20} height={20} unoptimized />
                                                                    </div>
                                                                    <div>
                                                                        <p className='text-14 text-gray mb-0'>Total LPs</p>
                                                                    </div>
                                                                </div>
                                                                <div className="col-md-12 mt-2">
                                                                    <p className="text-lpbalance mb-0">{liqInfo?.LPBalance} LP</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="card">
                                                            <div className='row'>
                                                                <div className='col-md-12 d-flex align-items-center'>
                                                                    <div className='card-icon-box box-primary box-primary-40px'>
                                                                        <Image src={"/assets/images/rupees-icon.png"} alt="icon" width={20} height={20} unoptimized />
                                                                    </div>
                                                                    <div>
                                                                        <p className='text-14 text-gray mb-0'>Value (INR)</p>
                                                                    </div>
                                                                </div>
                                                                <div className="col-md-12 mt-2">
                                                                    <p className="text-lpbalance mb-0">{liqInfo?.LPBalance > 0 ? toFloat(liqInfo?.LPBalance * LpToInr) : 0} INR</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 mt-3">
                                                        <div><button className="btn-outline-secondary w-100" disabled={liqInfo?.LPBalance == 0} onClick={()=>{liqInfo?.LPBalance > 0 ? openRemoveLpCfmModal(1) : ''}}><i className={(removeLiqLoader ? 'fa fa-spin spinner-border mx-2' : 'fa fa-times mx-2')}></i>Remove</button></div>
                                                    </div>
                                                    <div className="col-md-6 mt-3">
                                                        <div><a href="/farming"><button className="btn-dark-orange w-100" disabled={removeLiqLoader}><Image className="mx-2" src={"/assets/images/trade-icon.png"} alt="icon" width={18} height={18} unoptimized/>Farming</button></a></div>
                                                    </div>
                                                </div>
                                            </div>
                                            }
                                        </div>
                                    </div>
                                    </div>
                                </div>
							</div>
							<div className="col-xl-4 col-md-12">
								<div className="row">
								<div className="col-md-12">
									<div className="row">
                                        <div className="col-md-6 col-sm-6 col-6 mb-4">
										    <div className="card pb-2 px-2">
											{lqLoader ? 
											<div className="preDataLoader h-100 mt-5 mb-5"><i className="fa fa-spin spinner-border"></i></div> :
												<div>
                                                    <div className="liquidity-lp-box m-auto mb-2"><Image alt="wallet" src="/assets/images/liq-wallet.png" width={20} height={20}/></div>
                                                    <div className="text-12 text-gray text-center mb-1">LP</div>
                                                    <div className="text-liq-success text-20 mb-0 text-center">{liqInfo?.vlpApr || 0}%</div>
                                                    <div>
                                                        <p className="mb-0 text-12 text-liq-success">APR <i className="fa fa-info-circle" data-toggle="tooltip" data-placement="top" title="Annual Percentage Rate(APR) refer to the early interest that is calculated on previous fee & distribution basis"></i></p>
                                                    </div>
                                                </div>
                                             }
											</div>
										</div>
										<div className="col-md-6 col-sm-6 col-6 mb-4">
										    <div className="card  pb-2 px-2">
											{lqLoader ? 
											<div className="preDataLoader h-100 mt-5 mb-5"><i className="fa fa-spin spinner-border"></i></div> :
												<div className="align-item-center">
                                                    <div className="liquidity-vlp-box m-auto mb-2"><Image alt="wallet" src="/assets/images/liq-wallet.png" width={20} height={20}/></div>
                                                    <div className="text-12 text-gray text-center mb-1">VLP</div>
                                                    <div className="text-liq-success text-20 mb-0 text-center">{liqInfo?.lpApr || 0}%</div>
                                                    <div>
                                                        <p className="mb-0 text-12 text-liq-success">APR <i className="fa fa-info-circle" data-toggle="tooltip" data-placement="top" title="Annual Percentage Rate(APR) refer to the early interest that is calculated on previous fee & distribution basis"></i></p>
                                                    </div>
												</div>
                                            }
											</div>
										</div>
									</div>
								    <div className="card h-auto">
										<div className="card-header d-block pb-0 border-0">
											<div className="row">
												<div className="col-md-5 col-5">
												    <h4 className="fs-20 text-black">Liquidity</h4>
												</div>
												<div className="col-md-7 col-7 text-end">
													{/* <div className="dropdown"> */}
														<button className="btn light btn-info p-1">
														<div className="header-info">
															<div className="align-items-center d-flex">
															<img className="w-25px " src={"/assets/user/images/"+liqData?.pair.split('-')[0]+".png"} alt="Icons"/>
																<img src={"/assets/user/images/"+liqData?.pair.split('-')[1]+".png"} alt="Icons" className="w-25px quisel"/>
																<h6 className="mb-0 px-2 font-14">{liqData?.pair}</h6></div></div>
														</button>
														{/* <div className="dropdown-menu dropdown-menu-end">
															<div className="dropdown-item ai-icon">
																{LiqType.filter((lqt)=>lqt != liqData?.pair).map((l,k)=>{
																	return <div className="header-info cursor-pointer" key={k} onClick={()=>setLiqData({pair:l,amount:0,liqAmount:0,lpAmount:0})}>
																	<div className="align-items-center d-flex">
																		<img src={"/assets/user/images/"+l.split('-')[0]+".png"} alt="Icons" className="w-25px"/>
																		<img className="w-25px quisel" src={"/assets/user/images/"+l.split('-')[1]+".png"} alt="Icons"/>
																		<h6 className="mb-0 px-2">{l}</h6>
																	</div>
																</div>
																})}
																
															</div>
														</div> */}
													{/* </div> */}
												</div>
												<div className="col-md-12 mt-2">
													{liqInfo?.isOffer ?
													<p className="mb-0 fs-12"><span className="badge badge-success offeranimation"><span className="">Enjoy {liqInfo?.offerPerc}% VLP Offer</span></span></p>
													: <p className="mb-0 fs-12"><span className="badge badge-success light">LP Balance : {liqInfo?.LPBalance} LP</span></p>
													}
												</div>
											</div>
											
										</div>
										<div className="card-body pt-3">
											<div className="form-wrapper">
												<div className="form-group">
													<div className="input-group">
														<div className="input-group-prepend">
															<span className="input-group-text qui-input">Value of INR-USDT</span>
														</div>
														<input type="text"  onChange={(e)=>calAmount(e.target.value.replace(/[^0-9]/g, '').replace(/(\..*)\./g, '$1'))} className="form-control" value={liqData.amount} placeholder="0"/>
													</div>
													<div className="mt-1 text-end"><span>Minimum Liquidity Value : <b className="text-black">{liqInfo?.minLiquidityAmount} {liqInfo?.ticker}</b></span></div>
												</div>
											</div>
											
											<div className="row pt-3 align-items-center">
												<div className="col-sm-12 text-end">
												<button className='btn  btn-common'  onClick={()=>openCfmModal(1)}>Confirm</button>

												</div>
											</div>
										</div>
									</div>
								</div>
								</div>
							</div>
						</div>
						
						<div className="row mt-4">
                            <div className="col-md-12">
                                <div className="card">
                                    <div className="col-md-12"><p className="mb-2 text-white text-20 font-w600">Liquidity History</p></div>
                                    <div className="row mt-2">
                                        <div className="col-xl-3 col-md-4 col-sm-5">
                                            <div className="form-group">
                                                <label className="mb-1">Date</label>
                                                <div>
                                                <Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-md-3 col-sm-4">
                                        <div className="form-group">
                                                <label className="mb-1">Type</label>
                                                <select className='form-control' value={type} onChange={(e)=>setType(e.target.value)}>
                                                <option value="">All</option>
                                                <option value="1">Add</option>
                                                <option value="2">Remove</option>
                                                
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-xl-2 col-md-3 col-sm-3 mb-3">
                                            <button className='btn-dark-orange ser-btn' disabled={liqHisLoader} onClick={()=>searchdata()}><i className={'p-1 '+(liqHisLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                                        </div>
                                    </div>
                                    <div className="row mt-2">
                                        <div className="col-md-12">
                                            <div className='table-box table-responsive'>
                                                <table className='table'>
                                                    <tbody>
                                                    {liquidityHis.map((s,k)=>{
                                                        return <tr key={k}>
                                                            <td>
                                                                <div className="w-maxcontent">
                                                                    <span>Date</span>
                                                                    <div className="text-dark"><b>{dateconvert(s.date)}</b></div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="w-maxcontent">
                                                                    <span>Mode</span>
                                                                    <div className="text-dark"><span className={"badge light badge-"+(s.mode == 2 ? 'danger' : 'success')}><b>{s.mode == 2 ? 'Remove' : 'Add'}</b></span></div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="w-maxcontent">
                                                                    <span>Pair</span>
                                                                    <div className="text-dark"><b>{s.pair}</b></div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="w-maxcontent">
                                                                    <span>Volume(LPs)</span>
                                                                    <div className="text-dark"><b>{s.lpToken} LP</b></div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="w-maxcontent">
                                                                    <span>Amount(INR)</span>
                                                                    <div className="d-flex align-items-center">
                                                                    {s.pair == 'USDT-USDT' ? 
                                                                        <h5>-</h5>
                                                                        :
                                                                        <>
                                                                        <div className="mt-1 project-media">
                                                                                <img src={"/assets/user/images/INR.png"} alt="" className="w-25px h-25px"/>
                                                                        </div>
                                                                        <div className="ms-1">
                                                                            <h5 className="mb-0 pt-1 font-w50 text-black">{s.pair == 'INR-INR' ? s.totalAmount : (s.ticker == 'INR' ? s.amount1 : s.amount2)} INR</h5>
                                                                        </div></>}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="w-maxcontent">
                                                                    <span>Amount(USDT)</span>
                                                                    <div className="d-flex align-items-center">
                                                                        {s.pair == 'INR-INR' ? 
                                                                        <h5>-</h5>
                                                                        :
                                                                        <>
                                                                        <div className="mt-1 project-media">
                                                                            <img src={"/assets/user/images/USDT.png"} alt="" className="w-25px h-25px"/>
                                                                        </div>
                                                                        <div className="ms-1">
                                                                            <h5 className="mb-0 pt-1 font-w50 text-black">{s.pair == 'USDT-USDT' ? toFloat(s.amount1 + s.amount2) : (s.ticker == 'USDT' ? s.amount1 : s.amount2)} USDT <small className="font-12">(₹{s.inrPrice} Each)</small></h5>
                                                                        </div></>
                                                                        }
                                                                            
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="w-maxcontent">
                                                                    <span>Total (INR)</span>
                                                                    <div className="d-flex align-items-center">
                                                                        <div className="mt-1 project-media">
                                                                            <img src={"/assets/user/images/INR.png"} alt="" className="w-25px h-25px"/>
                                                                        </div>
                                                                        <div className="ms-1">
                                                                            <h5 className="mb-0 pt-1 font-w50 text-black">{s.ticker == 'INR' ? s.totalAmount : s.amount2}</h5>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    })}
                                                    {liquidityHis.length <= 0 ?
                                                        <tr>
                                                            <td colSpan={7} className="col-md-12 pb-3 pt-3 text-center">
                                                                <img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
                                                                <p><b className="text-black">Liquidity History Not Found</b></p>
                                                            </td>
                                                        </tr>
                                                    :''}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        {liquidityHis.length > 0 ? 
                                        <div className="col-xl-12">
                                            <ReactPaginate
                                                breakLabel="..."
                                                nextLabel=">"
                                                onPageChange={handlePageClick}
                                                pageRangeDisplayed={process.env.PAGELIMIT}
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
                                </div>
                            </div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<Modal show={showMdl} centered onHide={()=>openCfmModal(0)}>
			<Modal.Header closeButton>
                 <h5>Liquidity Confirmation Details</h5>
			</Modal.Header>
			<Modal.Body>
			    <div className="col-md-12 mb-1">
					<div className="row ">
					{liqData?.liqAmount ? 
						<div className="col-md-4 border-right-warning">
							<label className="mb-1">Pay {liqInfo?.ticker}</label>
							<div>
								<img src={"/assets/user/images/"+liqInfo?.ticker+".png"} alt="Icons" className=" w-25px"/> <b className="text-black">{toFloat(liqData?.amount / 2,0)} {liqInfo?.ticker}</b>
							</div>
						</div>:''}
						{liqData?.liqAmount ? 
						<div className="col-md-4 border-right-warning">
							<label className="mb-1">Pay Liquidity Coin</label>
							<div>
								<img src={"/assets/user/images/"+liqInfo?.LiqCoinTicker+".png"} alt="Icons" className="w-25px"/> <b className="text-black">{liqData?.liqAmount} {liqInfo?.LiqCoinTicker}</b>
							</div>
						</div>:''}
						{liqData?.amount ? 
						<div className="col-md-4">
							<label className="mb-1">Total ₹Value</label>
							<div><b className="text-black">{liqData?.amount} {liqInfo?.ticker}</b></div>
					
						</div>
						: ''}
						</div>
						<hr/>
						{liqData?.lpAmount ? 
						<>
						<div className="row ">
							{liqInfo?.isOffer && <div className="col-md-6">
								<div className="border-bottom pb-3 text-center">
									<label className="mb-1">You will Get {liqInfo?.offerPerc}% VLP Offer</label>
									<div><b className="text-black">{parseFloat((liqData?.lpAmount * liqInfo?.offerPerc)/100,4)} VLP</b></div>
								</div>
							</div>}
							<div className="col-md-6 ml-auto">
								<div className="border-bottom pb-3 text-center">
									<label className="mb-1">You will Get</label>
									<div><b className="text-black">{liqData?.lpAmount} LP {liqInfo?.isOffer && liqInfo?.offerPerc > 0 ? '| '+toFloat(liqData?.lpAmount * (liqInfo?.offerPerc / 100))+' VLP' : ''}</b> </div>
								</div>
							</div>
						</div>
						</>
						: ''}
						
					    <div className="col-md-12">
						<div className="form-group">
							<div className="form-check custom-checkbox mt-3 checkbox-info">
								<input type="checkbox" checked={liqTerms ? true : false} onChange={(e)=>setLiqTerms(e.target.checked)} className="form-check-input"  id="customCheckBox3" required/>
								<label className="form-check-label cursor-pointer" for="customCheckBox3">I understand impermanent loss and no guaranteed APR.</label>
							</div>
						</div>
						</div>
				</div>
			   <div className="col-md-4 m-auto">
				    <button className='btn btn-block btn-sm btn-success' disabled={LiqLoader} onClick={()=>addCoinLiq()}><i className={(LiqLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> ADD LIQUIDITY</button>
				</div>
			</Modal.Body>
        </Modal>
		<Modal show={removelpMdl} centered onHide={()=>openRemoveLpCfmModal(0)}>
			<Modal.Header closeButton>
                 <h5>Remove Liquidity LPs</h5>
			</Modal.Header>
			<Modal.Body>
			    <div className="col-md-12 mb-1">
					<div className="col-md-12">
						 <div className="form-group">
							<label><strong>Available Lp : {liqInfo?.LPBalance} LP</strong></label>
							<input onChange={(e)=>countRemoveLpAmt(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} type="text" placeholder="0" value={removeLpAmt} className="form-control"/>
						</div>
					</div>
					<div className="row ">
						{removeLpData?.INR > 0 ?
						<div className="col-md-4 border-right-warning ml-auto">
							<label className="mb-1">Recieve INR</label>
							<div>
								<img src={"/assets/user/images/INR.png"} alt="Icons" className=" w-25px"/> <b className="text-black">{removeLpData?.INR} INR</b>
							</div>
						</div>
						:''}
						{removeLpData?.USDT > 0 ?
						<div className="col-md-4 border-right-warning ml-auto">
							<label className="mb-1">Recieve USDT</label>
							<div className="border-bottom pb-1">
								<img src={"/assets/user/images/USDT.png"} alt="Icons" className="w-25px"/> <b className="text-black">{removeLpData?.USDT} USDT</b>
							</div>
							<div><p className="mb-0"><small>Value : ₹{toFloat(removeLpData?.USDT / removeLiqRate)}</small></p></div>
						</div>
						:''}
						{removeLpData?.USDT > 0 || removeLpData?.INR > 0 ?
						<div className="col-md-4 mr-auto">
							<label className="mb-1">Net ₹Value</label>
							<div><b className="text-black">₹{removeLpAmt > 0 ? toFloat(removeLpAmt * LpToInr) : 0}</b></div>
						</div>
						:''}
					</div>
				</div>
			   <div className="col-md-12 text-center mt-4">
				    <button className='btn btn-dark light btn-sm me-1' disabled={removeLiqLoader} onClick={()=>openRemoveLpCfmModal(0)}>Cancel</button>
				    <button className='btn  btn-sm btn-success' disabled={removeLiqLoader} onClick={()=>removelp()}><i className={(removeLiqLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Remove</button>
				</div>
			</Modal.Body>
        </Modal>
		</>	 
    )
}