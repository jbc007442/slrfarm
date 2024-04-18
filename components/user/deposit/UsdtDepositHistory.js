
import { useEffect,useContext, useState } from "react"
import { dateconvert, filterdate,getAuth} from "@/utils/comman"
import moment from 'moment';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import Link from "next/link";

const UsdtDepositHistory = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [dLoader,setdLoader] = useState(true)
    const [depositList,setDepositList] = useState([])
	const [depositLoader,setDepositLoader] = useState(false)
	const [totalPage, setTotalPage] = useState(0);  
	let sdate = new Date(moment().subtract(1, 'year'));
	let edate = new Date()
	const [dateRange, setDateRange] = useState([sdate,edate]);  
    const getDepositHistory = async(page) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"deposit-history", {
		  method: 'POST',
		  headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		  body:JSON.stringify({
			page,
			type:'1',
			sdate:filterdate(dateRange[0],0),
			edate:filterdate(dateRange[1],1),
			limit:process.env.PAGELIMIT
		  })
		});
	   
		if(response.status == 200){
		  response = await response.json()
		  setDepositLoader(false)
		  setDepositList(response.data?.depositData || [])
		  setTotalPage(response.data.totalPage)
          setdLoader(false)
		}else{
		  response = await response.json()
		  if(response.message == 'Unauthorized'){
			setIsLogout(true)
		  }
		}
	  }
    
    const handlePageClick = (event) => {
        getDepositHistory(event.selected)
        console.log(event)
    };
    const searchdata = () =>{
        setDepositLoader(true)
        getDepositHistory(0)
    }
    useEffect(()=>{
		if(props.getUsdtDeplist){
			getDepositHistory(0)
		}
	},[props.getUsdtDeplist])
    return <>
    {dLoader ? 
				<div className="preDataLoader h-300"><i class="fa fa-spin spinner-border"></i></div>
				:<>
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
                        <button className='btn click-btn btn-common ser-btn' disabled={depositLoader} onClick={()=>searchdata()}><i className={'p-1 '+(depositLoader ? 'fa fa-spin spinner-border mx-1' : 'fa fa-search')}></i> Search</button>
                    </div>
                </div>
                <div className="earbox">
                    <div className="table-responsive">
                        <table className="table display mb-0 cus-tbl  card-table">
                            {depositList.length > 0 ? 
                                <tbody>
                                    {depositList.map((d,k)=>{
                                        return <tr key={k}>
                                            <td>
                                                <div className="w-maxcontent">
                                                    <span>Date</span>
                                                    <div className="text-dark"><b>{dateconvert(d.date)}</b></div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="w-maxcontent">
                                                    <span>Amount</span>
                                                    <div><h5 className="mb-0 pt-1 font-w50 text-black">{d.amount} {d.type == 0 ? 'IFV' : 'USDT'}</h5></div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="w-maxcontent">
                                                    <span>Address</span>
                                                    <div><Link href={process.env.EXPURL+"address/"+d.address} className="mb-0 pt-1 font-w50 text-primary" target="_blank"><b>{d.address.substr(0,5)+'.....'+d.address.substr(-5)}</b></Link></div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="w-maxcontent">
                                                    <span>Hash</span>
                                                    <div><Link href={process.env.EXPURL+"tx/"+d.hash} className="mb-0 pt-1 font-w50 text-primary" target="_blank"><b>{d.hash.substr(0,5)+'.....'+d.hash.substr(-5)}</b></Link></div>
                                                </div>
                                            </td>
                                            
                                    </tr>
							       })}
                                </tbody>
                            :''}
                            {depositList.length <= 0 ?
                                <><thead>
                                    <tr className="text-center">
                                        <th>Date</th>
                                        <th>Amount</th>
                                        <th>Address</th>
                                        <th>Hash</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colSpan={4} className="col-md-12 pb-3 pt-3 text-center">
                                            <img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
                                            <p><b className="text-black">History Not Found</b></p>
                                        </td>
                                    </tr>
                                </tbody></>
                            :''}
                            
                            
                        </table>
                    </div>
                </div>
        {depositList.length > 0 ? 
                    <ReactPaginate
                        breakLabel="..."
                        nextLabel=">"
                        onPageChange={handlePageClick}
                        pageRangeDisplayed={process.env.PAGELIMIT}
                        pageCount={totalPage}
                        previousLabel="<"
                        renderOnZeroPageCount={null}
                        containerClassName="float-end mt-4 pagination pagination-sm pagination-gutter pagination-primary"
                        pageClassName="page-item"
                        pageLinkClassName="page-link"
                        previousLinkClassName="page-link"
                        nextLinkClassName="page-link"
                        activeClassName="active"
                        previousClassName="page-item page-indicator"
                        nextClassName="page-item page-indicator"
                        />
                :''}</>}
    </>
 }
 export default UsdtDepositHistory