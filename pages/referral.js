import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { dateconvert, filterdate,getAuth, toFloat } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import ReactPaginate from 'react-paginate';
import Swal from 'sweetalert2';
import Myfriendlist from "@/components/referral/Myfriendlist";
import Levelfriendlist from "@/components/referral/Levelfriendlist";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import {CopyToClipboard} from 'react-copy-to-clipboard';

export default function Referral() {
	const [tabType, setTabType] = useState(0);  
	const {setPageLoader,setIsLogout} = useContext(ContextData)
    const [referralData,setReferralData] = useState()
    const [activeEarning,setActiveEarning] = useState([])
    const [teamFarmActiveAmt,setTeamFarmActiveAmt] = useState(0)
    const [referralCode,setReferralCode] = useState('')
    const [fdType,setFdType] = useState(0)
	
	const get_referraldata = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-referral-data", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			a:1
		})
		});
		setPageLoader(false)
		if(response.status == 200){
			response = await response.json()
		    setReferralData(response.data.earnData)
		    setReferralCode(response.data.referralCode)
		    setActiveEarning(response.data?.activeEarning || [])
		    setTeamFarmActiveAmt(response.data?.teamFarmActiveAmt || 0)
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
	const [swapLoader,setSwapLoader] = useState()
	const [swapList,setSwapList] = useState([])
	const [swapPage, setSwapPage] = useState(0);  
	const [swapTotalPage, setSwapTotalPage] = useState(0);  
	const get_swapearn_history = async() =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-from-swaphistory", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:swapPage,
			limit:process.env.EARNLIMIT
		})
		});
		setPageLoader(false)
		if(response.status == 200){
			response = await response.json()
			setSwapLoader(false)
			setSwapList(response.data.swapData)
		    setSwapTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	useEffect(()=>{
		get_swapearn_history()
	},[swapPage])
	const handleSwapPageClick = (event) => {
		setSwapPage(event.selected)
	};



	const [vlpLoader,setVlpLoader] = useState()
	const [vlpList,setVlpList] = useState([])
	const [vlpTotalPage, setVlpTotalPage] = useState(0);  
	const get_vlpearn_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-vlphistory", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setVlpLoader(false)
			setVlpList(response.data.vlpData)
		    setVlpTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleVlpPageClick = (event) => {
		get_vlpearn_history(event.selected)
	};

	const [earnInrLoader,setEarnInrLoader] = useState()
	const [earnInrList,setEarnInrList] = useState([])
	const [earnInrTotalPage, setEarnInrTotalPage] = useState(0);  
	const get_earninr_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-from-farmactive-downline", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setEarnInrLoader(false)
			setEarnInrList(response.data.earnData)
		    setEarnInrTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleEarnInrPageClick = (event) => {
		get_earninr_history(event.selected)
	};


	const [ifvLoader,setIfvLoader] = useState()
	const [ifvList,setIfvList] = useState([])
	const [ifvTotalPage, setIfvTotalPage] = useState(0);  
	const get_hold_ifv_reward_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-from-holdifv", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setIfvLoader(false)
			setIfvList(response.data.earnData)
		    setIfvTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleIfvPageClick = (event) => {
		get_hold_ifv_reward_history(event.selected)
	};


	const [holdVlpLoader,setHoldVlpLoader] = useState()
	const [holdVlpList,setHoldVlpList] = useState([])
	const [holdVlpTotalPage, setHoldVlpTotalPage] = useState(0);  
	const get_hold_vlp_reward_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-from-holdvlp", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setHoldVlpLoader(false)
			setHoldVlpList(response.data.earnData)
		    setHoldVlpTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleHoldVlpPageClick = (event) => {
		get_hold_vlp_reward_history(event.selected)
	}
	const [harvestLoader,setHarvestLoader] = useState()
	const harvestAmt = () =>{
		if(harvestLoader || !referralData?.totalAmount){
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

	const [harvestTeamRewardLoader,setHarvestTeamRewardLoader] = useState()
	const harvestTeamrewardAmt = () =>{
		if(harvestTeamRewardLoader || !teamFarmActiveAmt){
			return false
		}
		Swal.fire({
			title: 'Are you sure?',  
			html: `You want to harvest <b>${teamFarmActiveAmt} INR</b>`,  
			icon: 'warning',  
			showCancelButton: true,  
			confirmButtonColor: '#3085d6',  
			cancelButtonColor: '#d33',  
			confirmButtonText: 'Yes'  
		}).then(async(result) => {
			if (result.isConfirmed) {
				let authTkn = getAuth()
		        setHarvestTeamRewardLoader(true)
				let response = await fetch(process.env.API_URL+"harvest-team-farmactive-reward", {
					method: 'POST',
					headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
					body:JSON.stringify({
						a:1
					})
					});
					if(response.status == 200){
						response = await response.json()
						get_referraldata()
						setHarvestTeamRewardLoader(false)
						toast.success(response.message)
					}else{
						response = await response.json()
						if(response.message == 'Unauthorized'){
							setIsLogout(true)
						}else{
							setHarvestTeamRewardLoader(false)
							toast.error(response.message)
						}
					}
			}
			setHarvestTeamRewardLoader(false);
		})
	}


  const [harvestData,setHarvestData] = useState([])
  const [harvestListLoader,setHarvestListLoader] = useState(false)
  const [hrtotalPage, setHrTotalPage] = useState(0);
  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate,edate]); 
  const get_harvest_history = async(page) =>{
	let authTkn = getAuth()
    let response = await fetch(process.env.API_URL+"get-harvest-history", {
      method: 'POST',
      headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
      body:JSON.stringify({
        page,
        sdate:filterdate(dateRange[0],0),
        edate:filterdate(dateRange[1],1),
		limit:process.env.EARNLIMIT
      })
    });
    if(response.status == 200){
      response = await response.json()
      setHarvestListLoader(false)
      setHarvestData(response.data.harvestData)
      setHrTotalPage(response.data.totalPage)
    }else{
      response = await response.json()
      if(response.message == 'Unauthorized'){
        setIsLogout(true)
      }
    }
  }
 
  const handlePageClick = (event) => {
	get_harvest_history(event.selected)
    console.log(event)
  };
  const searchdata = () =>{
    setHarvestListLoader(true)
    get_harvest_history(0)
  }
  return (
    <>
	<Toaster/>
	<section id="home" className="home-area hero-equal-height section-padding">
		<div className="container">
			<div className="row">
				<div className="col-lg-6 col-md-12">
					<div className="home-content z-index position-relative">
						<h1><span className="text-primary">Invite your friends.</span> Earn passive and active income together</h1>
						<p>Multi-type referral program Invite your friends & earn an active income of up to 70% as a reward every time with a flexible stake & premium farm</p>
					    <p className="mt-2">
							<span className="reflinkbox">
								<span className="reflink">Referral Link : {process.env.BASE_URL+"auth/register?ref="+referralCode}</span>
								<CopyToClipboard text={process.env.BASE_URL+"auth/register?ref="+referralCode} onCopy={() => toast.success("Referral Link Copied")}><span className="text-center cursor-pointer"><i class="fa fa-copy"></i></span></CopyToClipboard>
							</span>
						</p>
					</div>
				</div>
				<div className="col-lg-6 col-md-12">
					<div className="home-content-image">
						<img src="/assets/landing/home-front.png" alt="home images"/>
					</div>
				</div>
			</div>
		</div>
	</section>
	<section className="income-area section-padding">
		<div className="container">
		    <div className="col-md-12 mb-5 text-center">
			    <h2><b>My Passive Earnings</b></h2>
			</div>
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
								<h5 className="mb-0 income-text-data">{referralData?.totalSwapAmount || 0} INR</h5>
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
								<h5 className="mb-0 income-text-data">{referralData?.totalHoldIfvAmount || 0} INR</h5>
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
								<h5 className="mb-0 income-text-data">{referralData?.totalHoldVlpAmount || 0} INR</h5>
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
									<h5 className="mb-0 income-text-data">{referralData?.totalAmount} INR</h5>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="row mt-3">
				<div className="col-md-12 text-center"><button className="income-harvest-btn py-2 px-5" disabled={harvestLoader || !referralData?.totalAmount} onClick={()=>harvestAmt()}> {harvestLoader ? <i className={'p-1 fa fa-spin spinner-border'}></i> : ''} Harvest</button></div>
			</div>
		</div>
	</section>
    <section className="work-process section-padding">
        <div className="container">
			<div className="row">
				<div className="col-md-12">
					<div className="section-title mb-0">
						<h2>My Active Earnings</h2>
					</div>
				</div>
			</div>
			<div className="activeinc-box">
				<div className="mb-5 row">
					<div className="col-md-5 m-auto">
						<div className="row">
							<div className="col-md-6 text-center self-vlp">
								<div><span class="activeincome-heading">Self VLPs</span></div>
								<div><span class="activeincome-data">{activeEarning?.vlpFromSelf} VLP</span></div>
							</div>
							<div className="col-md-6 text-center vlpbalbox">
								<div><span class="activeincome-heading">Balance</span></div>
								<div><span class="activeincome-data">{activeEarning?.vlpBalance} VLP</span></div>
							</div>
						</div>
					</div>
				</div>
				<div className="row activeincome">
					{activeEarning?.data?.map((e,k)=>{
                        return <div className="col-md-2 text-center" key={k}>
									<div>
										<h5 className="activeincome-heading">{e.name}</h5>
										<p className="activeincome-data">{e.amount} VLP</p>
									</div>
								</div>
					})}
					
				</div>
			</div>
			<div className="row mt-5 mb-5">
				<div className="col-md-12">
					<div className="section-title mb-0">
						<h2>To Team Farm Activation</h2>
					</div>
				</div>
			</div>
			<div className="mb-5 row">
				<div className="col-md-5 m-auto">
					<div className="row">
						<div className="col-md-6 text-center team-farm">
							<div><span class="activeincome-heading">Earnings</span></div>
							<div className="mt-2"><span class="activeincome-data"><img className="w-30px" src={"/assets/user/images/INR.png"}/> {teamFarmActiveAmt} INR</span></div>
						</div>
						<div className="col-md-6 income-harvest-btn text-center big-harvest-btn">
							<div onClick={()=>harvestTeamrewardAmt()}>{harvestTeamRewardLoader ? <i className={'p-1 fa fa-spin spinner-border'}></i> : ''} Harvest</div>
						</div>
					</div>
				</div>
			</div>
        </div>
    </section>
	<section className="income-area section-padding">
		<div className="container">
		    <div className="col-md-12 mb-5 text-center">
			    <h2><b>Refer Friends List</b></h2>
			</div>
			<div className="row">
				<div className="col-lg-12">
					<div className="fribox">
						<div className="col-md-12">
							<div className="row pt-4 pb-4">
								<div className={"col-md-2 fdboxtab ml-auto "+(fdType== 0 ? 'fdboxtab-active' : '')+" mr-2"} onClick={()=>setFdType(0)}>
									<div><span>My Friends</span></div>
								</div>
								<div className={"col-md-2 fdboxtab  "+(fdType == 1 ? 'fdboxtab-active' : '')+" mr-auto ml-2"} onClick={()=>setFdType(1)}>
									<div><span>Level Friends</span></div>
								</div>
							</div>
						</div>
						{fdType == 0 ? <Myfriendlist /> : <Levelfriendlist/> }
						
						
					</div>
				</div>
			</div>
			
		</div>
	</section>
	<section id="team" className="team-area section-padding">
		<div className="container">
			<div className="row">
				<div className="col-md-12">
					<div className="section-title">
						<h2>Earning History</h2>
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-lg-12">
				<ul className="nav nav-tabs" role="tablist">
					<li className="nav-item">
					    <a className={"nav-link cursor-pointer "+(tabType == 0 ? 'active' : '')} onClick={()=>setTabType(0)} data-toggle="tab">Swapping</a>
					</li>
					<li className="nav-item">
					    <a className={"nav-link cursor-pointer "+(tabType == 1 ? 'active' : '')} onClick={()=>{setTabType(1);get_vlpearn_history(0)}} data-toggle="tab">LP Liquidity</a>
					</li>
					<li className="nav-item">
					    <a className={"nav-link cursor-pointer "+(tabType == 2 ? 'active' : '')} onClick={()=>{setTabType(2);get_earninr_history(0)}} data-toggle="tab">Farm Activation</a>
					</li>
					<li className="nav-item">
					    <a className={"nav-link cursor-pointer "+(tabType == 3 ? 'active' : '')} onClick={()=>{setTabType(3);get_hold_ifv_reward_history(0)}} data-toggle="tab">IFV Holding</a>
					</li>
					<li className="nav-item">
					    <a className={"nav-link cursor-pointer "+(tabType == 4 ? 'active' : '')} onClick={()=>{setTabType(4);get_hold_vlp_reward_history(0)}} data-toggle="tab">VLP Holding</a>
					</li>
					<li className="nav-item">
					    <a className={"nav-link cursor-pointer "+(tabType == 5 ? 'active' : '')} onClick={()=>{setTabType(5);get_harvest_history(0)}} data-toggle="tab">Harvest History</a>
					</li>
				</ul>

				<div className="tab-content">
					<div className={"container tab-pane "+(tabType == 0 ? 'active' : '')}><br/>
					    <div className="project-list-group">
							{swapList.map((s,k)=>{
                                return <div className="card table-responsive" key={k}>
								<div className="d-flex">
									<div className="my-2 projectrow">
										<span>Date</span>
										<div className="text-dark w-maxcontent"><b><i className="fa fa-calendar me-2" aria-hidden="true"></i> Date : {dateconvert(s.date)}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Type</span>
										<div className="text-dark w-maxcontent">{s.type}</div>
									</div>
									<div className="my-2 projectrow">
										<span>Earn (INR)</span>
										    <div className="d-flex align-items-center">
											   <div className="project-media">
													<img src={"/assets/user/images/INR.png"} alt="" className="w-25px h-25px"/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 font-w50 text-black">{s.amount} INR</h5>
												</div>
											</div>
									</div>
									<div className="my-2 projectrow">
										<span>Level</span>
										<div className="w-maxcontent text-cyan"><b>L{s.level}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Email</span>
										<div className="text-dark w-maxcontent"><b>{s.email}</b></div>
									</div>
								</div>
							</div>
							})}
							{swapList.length <= 0 ?
								<div className="card">
									<div className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">History Not Found</b></p>
									</div>
								</div>
							:''}
						</div>
						{swapList.length > 0 ? 
									<ReactPaginate
										breakLabel="..."
										nextLabel=">"
										onPageChange={handleSwapPageClick}
										pageRangeDisplayed={process.env.EARNLIMIT}
										pageCount={swapTotalPage}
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
								:''}
					</div>
					<div className={"container tab-pane "+(tabType == 1 ? 'active' : '')}><br/>
					    <div className="project-list-group">
							{vlpList.map((l,k)=>{
                                return <div className="card table-responsive" key={k}>
								<div className="d-flex">
									<div className="my-2 projectrow">
										<span>Date</span>
										<div className="text-dark w-maxcontent"><b><i className="fa fa-calendar me-2" aria-hidden="true"></i> Date : {dateconvert(l.date)}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Type</span>
										<div className="text-dark w-maxcontent">{l.type == 0 ? 'Self' : 'Friend'}</div>
									</div>
									<div className="my-2 projectrow">
										<span>Reward (VLP)</span>
										<div className="w-maxcontent text-cyan"><b>{l.amount} VLP</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Level</span>
										<div className="w-maxcontent text-cyan"><b>L{l.level}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Email</span>
										<div className="text-dark w-maxcontent"><b>{l.email}</b></div>
									</div>
								</div>
							</div>
							})}
							{vlpList.length <= 0 ?
								<div className="card">
									<div className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">History Not Found</b></p>
									</div>
								</div>
							:''}
						</div>
						{vlpList.length > 0 ? 
									<ReactPaginate
										breakLabel="..."
										nextLabel=">"
										onPageChange={handleVlpPageClick}
										pageRangeDisplayed={process.env.EARNLIMIT}
										pageCount={vlpTotalPage}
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
								:''}
					</div>
					<div className={"container tab-pane "+(tabType == 2 ? 'active' : '')}><br/>
					    <div className="project-list-group">
							{earnInrList.map((i,k)=>{
                                return <div className="card table-responsive" key={k}>
								<div className="d-flex">
									<div className="my-2 projectrow">
										<span>Date</span>
										<div className="text-dark w-maxcontent"><b><i className="fa fa-calendar me-2" aria-hidden="true"></i> Date : {dateconvert(i.date)}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Farm Name</span>
										<div className="text-dark w-maxcontent">{i.farmName}</div>
									</div>
									<div className="my-2 projectrow">
										<span>Earn (INR)</span>
										<div className="d-flex align-items-center">
											<div className="project-media">
												<img src={"/assets/user/images/INR.png"} alt="" className="w-25px h-25px"/>
											</div>
											<div className="ms-1">
												<h5 className="mb-0 pt-1 font-w50 text-black">{i.amount} INR</h5>
											</div>
										</div>
									</div>
									<div className="my-2 projectrow">
										<span>Level</span>
										<div className="w-maxcontent text-cyan"><b>L{i.level}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Email</span>
										<div className="text-dark w-maxcontent"><b>{i.email}</b></div>
									</div>
								</div>
							</div>
							})}
							{earnInrList.length <= 0 ?
								<div className="card">
									<div className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">History Not Found</b></p>
									</div>
								</div>
							:''}
						</div>
						{earnInrList.length > 0 ? 
									<ReactPaginate
										breakLabel="..."
										nextLabel=">"
										onPageChange={handleEarnInrPageClick}
										pageRangeDisplayed={process.env.EARNLIMIT}
										pageCount={earnInrTotalPage}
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
								:''}
					</div>
					<div className={"container tab-pane "+(tabType == 3 ? 'active' : '')}><br/>
					    <div className="project-list-group">
							{ifvList.map((i,k)=>{
                                return <div className="card table-responsive" key={k}>
								<div className="d-flex">
									<div className="my-2 projectrow">
										<span>Date</span>
										<div className="text-dark w-maxcontent"><b><i className="fa fa-calendar me-2" aria-hidden="true"></i> Date : {dateconvert(i.date)}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Balance (IFV)</span>
										<div className="text-dark w-maxcontent">{i.balance} IFV</div>
									</div>
									<div className="my-2 projectrow">
										<span>Earn (INR)</span>
										<div className="d-flex align-items-center">
											<div className="project-media">
												<img src={"/assets/user/images/INR.png"} alt="" className="w-25px h-25px"/>
											</div>
											<div className="ms-1">
												<h5 className="mb-0 pt-1 font-w50 text-black">{i.amount} IFV</h5>
											</div>
										</div>
									</div>
								</div>
							</div>
							})}
							{ifvList.length <= 0 ?
								<div className="card">
									<div className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">History Not Found</b></p>
									</div>
								</div>
							:''}
						</div>
						{ifvList.length > 0 ? 
									<ReactPaginate
										breakLabel="..."
										nextLabel=">"
										onPageChange={handleIfvPageClick}
										pageRangeDisplayed={process.env.EARNLIMIT}
										pageCount={ifvTotalPage}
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
								:''}
					</div>
					<div className={"container tab-pane "+(tabType == 4 ? 'active' : '')}><br/>
					    <div className="project-list-group">
							{holdVlpList.map((i,k)=>{
                                return <div className="card table-responsive" key={k}>
								<div className="d-flex">
									<div className="my-2 projectrow">
										<span>Date</span>
										<div className="text-dark w-maxcontent"><b><i className="fa fa-calendar me-2" aria-hidden="true"></i> Date : {dateconvert(i.date)}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Balance (VLP)</span>
										<div className="text-dark w-maxcontent">{i.balance} VLP</div>
									</div>
									<div className="my-2 projectrow">
										<span>Earn (INR)</span>
										<div className="d-flex align-items-center">
											<div className="project-media">
												<img src={"/assets/user/images/INR.png"} alt="" className="w-25px h-25px"/>
											</div>
											<div className="ms-1">
												<h5 className="mb-0 pt-1 font-w50 text-black">{i.amount} IFV</h5>
											</div>
										</div>
									</div>
								</div>
							</div>
							})}
							{holdVlpList.length <= 0 ?
								<div className="card">
									<div className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">History Not Found</b></p>
									</div>
								</div>
							:''}
						</div>
						{holdVlpList.length > 0 ? 
									<ReactPaginate
										breakLabel="..."
										nextLabel=">"
										onPageChange={handleHoldVlpPageClick}
										pageRangeDisplayed={process.env.EARNLIMIT}
										pageCount={holdVlpTotalPage}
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
								:''}
					</div>
					<div className={"container tab-pane "+(tabType == 5 ? 'active' : '')}><br/>
					    <div className="row">
							<div className="col-md-3">
								<div className="form-group">
									<label className="mb-1"><strong>Date</strong></label>
									<div>
									<Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
									</div>
								</div>
							</div>
							<div className="col-md-2 mb-3">
								<button className='btn click-btn btn-common ser-btn' disabled={harvestListLoader} onClick={()=>searchdata()}><i className={'p-1 '+(harvestListLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
							</div>
						</div>
						<div className="project-list-group">
							{harvestData.map((f,k)=>{
								return <div className="card table-responsive" key={k}>
								<div className="d-flex">
									<div className="my-2 projectrow">
										<span>Date</span>
										<div className="text-dark w-maxcontent"><b><i className="fa mr-1 fa-calendar" aria-hidden="true"></i>Date : {dateconvert(f.date)}</b></div>
									</div>
									<div className="my-2 projectrow">
										<span>Harvest Amount</span>
										<div className="d-flex align-items-center">
											<div className="project-media">
												<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
											</div>
											<div className="ml-1">
												<h5 className="mb-0 pt-1 font-w50 text-black">{f.totalAmount} INR</h5>
											</div>
										</div>
									</div>
									<div className="my-2 projectrow">
										<span>Fee</span>
										<div className="d-flex align-items-center">
											<div className="project-media">
												<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
											</div>
											<div className="ml-1">
												<h5 className="mb-0 pt-1 font-w50 text-black">{f.fee} INR</h5>
											</div>
										</div>
									</div>
									<div className="my-2 projectrow">
										<span>TDS</span>
										<div className="d-flex align-items-center">
											<div className="project-media">
												<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
											</div>
											<div className="ml-1">
												<h5 className="mb-0 pt-1 font-w50 text-black">{f.tds} INR</h5>
											</div>
										</div>
									</div>
									<div className="my-2 projectrow">
										<span>Harvested</span>
										<div className="d-flex align-items-center">
											<div className="project-media">
												<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
											</div>
											<div className="ml-1">
												<h5 className="mb-0 pt-1 font-w50 text-black">{f.amount} INR</h5>
											</div>
										</div>
									</div>
								</div>
							</div>
							})}
							{harvestData.length <= 0 ?
								<div className="card">
									<div className="col-md-12 pb-3 pt-3 text-center">
										<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
										<p><b className="text-black">Harvest History Not Found</b></p>
									</div>
								</div>
							:''}
						</div>
						{harvestData.length > 0 ? 
									<ReactPaginate
										breakLabel="..."
										nextLabel=">"
										onPageChange={handlePageClick}
										pageRangeDisplayed={process.env.EARNLIMIT}
										pageCount={hrtotalPage}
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
								:''}
					</div>
				</div>
				</div>
			</div>
		</div>
	</section>
	<section id="faq" className="faq-area section-padding">
		<div className="container">
			<div className="row">
				<div className="col-md-12">
					<div className="section-title">
						<h2>Frequently Asked Questions</h2>
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-lg-10 offset-lg-1 col-md-12">
					<div className="faq-accordion first-faq">
						<ul className="accordion">
							<li className="accordion-item">
								<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> How can one buy/sell Crypto tokens?</a>
								<p className="accordion-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehender</p>
							</li>
							<li className="accordion-item">
								<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> Where can I safely store my Crypto tokens?</a>
								<p className="accordion-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa officia deserunt mollit anim id est laborum.</p>
							</li>
							<li className="accordion-item">
								<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> What is the initial price of the Crypto token?</a>
								<p className="accordion-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa officia deserunt mollit anim id est laborum.</p>
							</li>
							<li className="accordion-item">
								<a className="accordion-title" href="javascript:void(0)"> <i className="fa fa-plus"></i> Can I get cashback when purchasing Crypto tokens?</a>
								<p className="accordion-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa officia deserunt mollit anim id est laborum.</p>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</section>

    </>
  )
}
