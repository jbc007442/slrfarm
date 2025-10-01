'use client'
import { useEffect,useState,useContext  } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import {ContextData} from "@/context/authcontext"
export default function PromoBonusHistory() {
  const {setPageLoader,setIsLogout} = useContext(ContextData)
  const [promoBonusData,setPromoBonusData] = useState([])
  const [promoLoader,setPromoLoader] = useState(false)
  const [page, setPage] = useState(0);  
  const [type, setType] = useState('');  
  const [promoType, setPromoType] = useState('');  
  const [totalPage, setTotalPage] = useState(0);
  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate,edate]); 
  const getPromoBonusData = async() =>{
	let authTkn = getAuth()
    let response = await fetch(process.env.API_URL+"get-promobonus-history", {
      method: 'POST',
      headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
      body:JSON.stringify({
        page,
		type,
		promoType,
        sdate:filterdate(dateRange[0],0),
        edate:filterdate(dateRange[1],1),
		limit:process.env.PAGELIMIT
      })
    });
   
    setPageLoader(false)
    if(response.status == 200){
      response = await response.json()
      setPromoLoader(false)
      setPromoBonusData(response.data.promoBonusData)
      setTotalPage(response.data.totalPage)
    }else{
      response = await response.json()
      if(response.message == 'Unauthorized'){
        setIsLogout(true)
      }
    }
  }
  useEffect(()=>{
    getPromoBonusData()
  },[page])
 
  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () =>{
    setPromoLoader(true)
    if(page > 0){
      setPage(0)
    }else{
      getPromoBonusData()
    }
  }
  let promoDataType = (process?.env?.PROMOIFV_BONUS_TYPE ? JSON.parse(process.env.PROMOIFV_BONUS_TYPE) : [])
  console.log({promoDataType})
    return (
		<>
        <div className='mainPage'>
			<div className="container">
				<div className="card">
					<div className="row">
						<div className="col-lg-12">
							<div className="section-title section-title-center">
							<h3 className="wow fadeInUp text-grediant"  data-wow-delay="0.2s">Promo Bonus History</h3>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-md-5 col-sm-6 col-xl-3">
							<div className="form-group">
								<label className="mb-1"><strong>Date</strong></label>
								<div>
								<Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateformat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
								</div>
							</div>
						</div>
						<div className="col-md-5 col-sm-6 col-xl-2">
							<div className="form-group">
								<label className="mb-1"><strong>Type</strong></label>
								<select className='form-control' value={type} onChange={(e)=>setType(e.target.value)}>
									<option value="">All</option>
									<option value="0">Get</option>
									<option value="1">Redeem</option>
								</select>
							</div>
						</div>
						<div className="col-md-5 col-sm-6 col-xl-3">
							<div className="form-group">
								<label className="mb-1"><strong>Action</strong></label>
								<select className='form-control' value={promoType} onChange={(e)=>setPromoType(e.target.value)}>
									<option value="">All</option>
									{promoDataType.map((t,k)=>{
										return <option key={k} value={t.type}>{t.text}</option>
									})}
								</select>
							</div>
						</div>
						<div className="col-md-3 col-sm-6 col-xl-2 mb-3">
							<button className='btn-default btn-highlighted ser-btn' disabled={promoLoader} onClick={()=>searchdata()}><i className={'p-1 '+(promoLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
						</div>
					</div>
					<div className="table-responsive">
						<table className="table display mb-4 cus-tbl  card-table">
						<tbody>
						{promoBonusData.map((f,k)=>{
						return <tr key={k}>
							<td>
								<div className="w-maxcontent">
									<span>Date</span>
									<div className="tblrowdate"><b><i className="far fa-calendar me-2" aria-hidden="true"></i>Date : {dateconvert(f.date)}</b></div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>Type</span>
									<div className="pt-1">{f.type == 0 ? "Get" : (f.type == 1 ? "Redeem" : "-")}</div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>IFV Amount</span>
									<div className="d-flex align-items-center pt-1">
										<div className="ms-1">
											<h5 className="tblamount">{f.ifvAmount} IFV</h5>
										</div>
									</div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>₹ Value</span>
									<div className="d-flex align-items-center pt-1">
										<div className="ms-1">
											<h5 className="tblamount">{f.inrAmount} INR</h5>
										</div>
									</div>
								</div>
							</td>
							<td>
								<div className="w-maxcontent">
									<span>Action</span>
									<div className="pt-1">{promoDataType.filter((t=>t.type == f.promoType))[0]?.text || '-'}</div>
								</div>
							</td>
							
					    </tr>
					})}
					{promoBonusData.length <= 0 ?
						<tr>
							<td colSpan={5} className="pb-3 pt-3 text-center">
								<img src="/assets/images/nodata.png" className="nodataimg"/>
								<p><b>Promo Bonus History Not Found</b></p>
							</td>
						</tr>
					:''}
						</tbody></table>
					</div>
				</div>
				{promoBonusData.length > 0 ? 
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