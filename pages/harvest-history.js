import { useEffect,useState,useContext  } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import {ContextData} from "@/context/authcontext"
export default function HarvestHistory() {
  const {setPageLoader,setIsLogout} = useContext(ContextData)
  const [harvestData,setHarvestData] = useState([])
  const [harvestLoader,setHarvestLoader] = useState(false)
  const [page, setPage] = useState(0);  
  const [totalPage, setTotalPage] = useState(0);
  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate,edate]); 
  const getHarvestData = async() =>{
	let authTkn = getAuth()
    let response = await fetch(process.env.API_URL+"get-harvest-history", {
      method: 'POST',
      headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
      body:JSON.stringify({
        page,
        sdate:filterdate(dateRange[0],0),
        edate:filterdate(dateRange[1],1),
		limit:process.env.PAGELIMIT
      })
    });
   
    setPageLoader(false)
    if(response.status == 200){
      response = await response.json()
      setHarvestLoader(false)
      setHarvestData(response.data.harvestData)
      setTotalPage(response.data.totalPage)
    }else{
      response = await response.json()
      if(response.message == 'Unauthorized'){
        setIsLogout(true)
      }
    }
  }
  useEffect(()=>{
    getHarvestData()
  },[page])
 
  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () =>{
    setHarvestLoader(true)
    if(page > 0){
      setPage(0)
    }else{
      getHarvestData()
    }
  }
    return (
		<>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h3 className="font-w600 title mb-2 me-auto ">Harvest History</h3>
				</div>
				<div className="card">
				    <div className="card-header pb-2 d-block border-0">
						<div className="row">
							<div className="col-md-5 col-sm-6 col-xl-3">
								<div className="form-group">
									<label className="mb-1"><strong>Date</strong></label>
									<div>
									<Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
									</div>
								</div>
							</div>
							<div className="col-md-3 col-sm-6 col-xl-2 mb-3">
								<button className='btn click-btn btn-common ser-btn' disabled={harvestLoader} onClick={()=>searchdata()}><i className={'p-1 '+(harvestLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
							</div>
						</div>
					</div>
				</div>
				<div className="col-md-12">
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl  card-table">
							<tbody>
						{harvestData.map((f,k)=>{
						return <tr key={k}>
							<td>
								<div className="w-maxcontent">
									<span>Date</span>
									<div className="text-dark"><b><i className="far fa-calendar me-2" aria-hidden="true"></i>Date : {dateconvert(f.date)}</b></div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span className="earboxhead">Type</span>
									<div className="text-dark">{f.type == 2 ? "Farm Level Earning Harvest" : (f.type == 1 ? "Passive Earning Harvest" : (f.type == 0 ? "Farm Earning Harvest" : "-"))}</div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>Harvest Amount</span>
									<div className="d-flex align-items-center">
										<div className="project-media">
											<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
										</div>
										<div className="ms-1">
											<h5 className="mb-0 pt-1 font-w50 text-black">{f.totalAmount} INR</h5>
										</div>
									</div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>Fee</span>
									<div className="d-flex align-items-center">
										<div className="project-media">
											<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
										</div>
										<div className="ms-1">
											<h5 className="mb-0 pt-1 font-w50 text-black">{f.fee} INR</h5>
										</div>
									</div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>GST</span>
									<div className="d-flex align-items-center">
										<div className="project-media">
											<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
										</div>
										<div className="ms-1">
											<h5 className="mb-0 pt-1 font-w50 text-black">{f.gst} INR</h5>
										</div>
									</div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>TDS</span>
									<div className="d-flex align-items-center">
										<div className="project-media">
											<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
										</div>
										<div className="ms-1">
											<h5 className="mb-0 pt-1 font-w50 text-black">{f.tds} INR</h5>
										</div>
									</div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>Harvested</span>
									<div className="d-flex align-items-center">
										<div className="project-media">
											<img src={"/assets/user/images/INR.png"} className="w-25px h-25px" alt=""/>
										</div>
										<div className="ms-1">
											<h5 className="mb-0 pt-1 font-w50 text-black">{f.amount} INR</h5>
										</div>
									</div>
								</div>
							</td>
							<td className="text-right">
							{f.invoiceUrl ?
								<a download={true} href={"/invoices/harvest/"+f.invoiceUrl}><span className="badge light badge-info"><i className="fa fa-download"></i></span></a>	
							:''}
								</td>
					    </tr>
						
					})}
					{harvestData.length <= 0 ?
						<tr>
							<td colSpan={8} className="pb-3 pt-3 text-center">
								<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
								<p><b className="text-black">Harvest History Not Found</b></p>
							</td>
						</tr>
					:''}
						</tbody></table>
					</div>
				</div>
				{harvestData.length > 0 ? 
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
		</div></>	 
    )
}