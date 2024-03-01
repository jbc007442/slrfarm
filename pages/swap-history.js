import { useEffect,useState,useContext  } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import {ContextData} from "@/context/authcontext"
export default function SwapHis() {
   const {setPageLoader} = useContext(ContextData)
  const [swapList,setSwapList] = useState([])
  const [swapHisLoader,setSwapHisLoader] = useState(false)
  const [page, setPage] = useState(0);  
  const [totalPage, setTotalPage] = useState(0);  
  const [type, setType] = useState(''); 
  const swapTypes = ['INR-USDT','USDT-INR']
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
   
    setPageLoader(false)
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
    return (
		<>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">Swap History</h3>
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
							   <span className="badge light badge-info"><i className="fa fa-download"></i></span>
							</div>
						</div>
					</div>
					})}
					{swapList.length <= 0 ?
						<div className="card">
							<div className="col-md-12 pb-3 pt-3 text-center">
								<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
								<p><b>Transaction Not Found</b></p>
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