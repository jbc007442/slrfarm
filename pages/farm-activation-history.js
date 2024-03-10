import { useEffect,useState,useContext  } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import {ContextData} from "@/context/authcontext"
export default function FarmActivationHistory() {
   const {setPageLoader,setIsLogout} = useContext(ContextData)
  const [farmData,setFarmData] = useState([])
  const [farmLoader,setFarmLoader] = useState(false)
  const [page, setPage] = useState(0);  
  const [totalPage, setTotalPage] = useState(0);  
  const [status, setStatus] = useState(''); 
  
  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate,edate]);  


  const getFarmData = async() =>{
	let authTkn = getAuth()
    let response = await fetch(process.env.API_URL+"get-farm-history", {
      method: 'POST',
      headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
      body:JSON.stringify({
        page,
        status,
        sdate:filterdate(dateRange[0],0),
        edate:filterdate(dateRange[1],1),
		limit:process.env.PAGELIMIT
      })
    });
   
    setPageLoader(false)
    if(response.status == 200){
      response = await response.json()
      setFarmLoader(false)
      setFarmData(response.data.farmData)
      setTotalPage(response.data.totalPage)
    }else{
      response = await response.json()
      if(response.message == 'Unauthorized'){
        setIsLogout(true)
      }
    }
  }
  useEffect(()=>{
    getFarmData()
  },[page])
 
  const handlePageClick = (event) => {
    setPage(event.selected)
    console.log(event)
  };
  const searchdata = () =>{
    setFarmLoader(true)
    if(page > 0){
      setPage(0)
    }else{
      getFarmData()
    }
  }
    return (
		<>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h4 className="font-w600 title mb-2 me-auto ">Farm Activation History</h4>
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
							<div className="col-md-3">
								<div className="form-group">
									<label className="mb-1"><strong>Status</strong></label>
									<select  value={status} onChange={(e)=>setStatus(e.target.value)} className="form-control">
										<option value="">All</option>
										<option value="1">Active</option>
										<option value="2">Expired</option>
										<option value="3">Eligable for Unstake</option>
										<option value="4">Unstaked</option>
									</select>
								</div>
							</div>
							<div className="col-md-2 mb-3">
								<button className='btn click-btn btn-common ser-btn' disabled={farmLoader} onClick={()=>searchdata()}><i className={'p-1 '+(farmLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
							</div>
						</div>
					</div>
				</div>
				<div className="project-list-group">
					{farmData.map((f,k)=>{
						return <div className="card table-responsive" key={k}>
						<div className="d-flex">
						    <div className="my-2 projectrow">
							    <span>Date</span>
								<div className="text-dark w-maxcontent"><b><i className="far fa-calendar me-2" aria-hidden="true"></i>Date : {dateconvert(f.date)}</b></div>
							</div>
							<div className="my-2 projectrow">
							     <span>Farm Name</span>
								<div className="text-dark w-maxcontent"><b>{f.name}</b></div>
							</div>
							<div className="my-2 projectrow">
							    <span>Price (INR)</span>
								<div className="d-flex align-items-center">
									<div className="project-media">
										<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
									</div>
									<div className="ms-1">
										<h5 className="mb-0 pt-1 font-w50 text-black">{f.amount} INR</h5>
									</div>
								</div>
							</div>
							<div className="my-2 projectrow align-items-center justify-content-center d-flex">
							  <a download={true} href={"/invoices/farm/"+f.invoiceUrl}><span className="badge light badge-info"><i className="fa fa-download"></i></span></a>
							</div>
						</div>
					</div>
					})}
					{farmData.length <= 0 ?
						<div className="card">
							<div className="col-md-12 pb-3 pt-3 text-center">
								<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
								<p><b className="text-black">Farm History Not Found</b></p>
							</div>
						</div>
					:''}
				</div>
				{farmData.length > 0 ? 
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