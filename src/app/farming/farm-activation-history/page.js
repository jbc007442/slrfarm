'use client'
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
        <div className='mainPage'>
			<div className="container">
				<div className="card">
					<div className="row">
						<div className="col-lg-12">
							<div className="section-title section-title-center">
							<h3 className="wow fadeInUp text-grediant"  data-wow-delay="0.2s">Farm Activation History</h3>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-md-4 col-sm-5 col-xl-3">
							<div className="form-group">
								<label className="mb-1"><strong>Date</strong></label>
								<div>
								<Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateformat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
								</div>
							</div>
						</div>
						<div className="col-md-3 col-sm-4 col-xl-3">
							<div className="form-group">
								<label className="mb-1"><strong>Status</strong></label>
								<select  value={status} onChange={(e)=>setStatus(e.target.value)} className="form-control">
									<option value="">All</option>
									<option value="1">Active</option>
									<option value="3">Eligable for Unstake</option>
									<option value="4">Unstaked</option>
								</select>
							</div>
						</div>
						<div className="col-md-2 col-md-3 col-sm-3 col-xl-2 mb-3">
							<button className='btn-default btn-highlighted ser-btn' disabled={farmLoader} onClick={()=>searchdata()}><i className={'p-1 '+(farmLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
						</div>
					</div>
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl card-table">
							<tbody>
								{farmData.map((f,k)=>{
									return <tr key={k}>
										<td>
											<div className="w-maxcontent">
												<span>Date</span>
												<div className="tblrowdate"><b>{dateconvert(f.date)}</b></div>
											</div>
										</td>
										<td>
											<div className="w-maxcontent">
												<span>Farm Name</span>
												<div className="pt-1"><b>{f.name}</b></div>
											</div>
										</td>
										<td>
											<div className="w-maxcontent">
												<span>Price (INR)</span>
												<div className="d-flex align-items-center pt-1">
													<div className="project-media">
														<img src={"/assets/images/INR.png"} className="w-25px h-25px" alt=""/>
													</div>
													<div className="ms-1">
														<h5 className="tblamount">{f.amount} INR</h5>
													</div>
												</div>
											</div>
										</td>
										<td className="text-right">
											<a download={true} href={"/invoices/farm/"+f.invoiceUrl}><span className="btn-download-sm btn"><i className="fa fa-download"></i></span></a>	
										</td>
								</tr>
								})}
								{farmData.length <= 0 ?
									<tr>
										<td colSpan={4} className="col-md-12 pb-3 pt-3 text-center">
											<img src="/assets/images/nodata.png" className="nodataimg"/>
											<p><b>Farm History Not Found</b></p>
										</td>
									</tr>
								:''}
							</tbody>
						</table>
					</div>
				</div>
				
				{farmData.length > 0 ? 
						<div className="col-xl-12 page-pagination">
							<ReactPaginate
								breakLabel="..."
								nextLabel=">"
								onPageChange={handlePageClick}
								pageRangeDisplayed={process.env.PAGELIMIT}
								pageCount={totalPage}
								previousLabel="<"
								renderOnZeroPageCount={null}
								containerClassName="pagination"
								activeClassName="active"
								/>
						</div>:''}
				
			</div>
		</div></>	 
    )
}