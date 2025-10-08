
import { useEffect,useContext, useState } from "react"
import { dateconvert, filterdate,getAuth} from "@/utils/comman"
import moment from 'moment';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';

const HarvestHis = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [harvestData,setHarvestData] = useState([])
	const [harLoader,setHarLoader] = useState(true)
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
		setHarLoader(false)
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
       
    };
    const searchdata = () =>{
        setHarvestListLoader(true)
        get_harvest_history(0)
    }
    useEffect(()=>{
		if(props.getHarList){
			get_harvest_history(0)
		}
	},[props.getHarList])
    return <>
    {harLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
        <div className="row mt-4">
            <div className="col-md-6 col-sm-7 col-xl-4">
                <div className="form-group">
                    <label className="mb-1"><strong>Date</strong></label>
                    <div>
                    <Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateformat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
                    </div>
                </div>
            </div>
            <div className="col-md-4 col-sm-5 col-xl-3 mb-3">
                <button className='btn-default btn-highlighted ser-btn' disabled={harvestListLoader} onClick={()=>searchdata()}><i className={'p-1 '+(harvestListLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
            </div>
        </div>
        <div className="table-responsive">
            <table className="table display mb-0 cus-tbl  card-table">
                {harvestData.length > 0 ? 
                    <tbody>
                        {harvestData.map((f,k)=>{
                        return <tr key={k}>
                            <td>
                                <div className="w-maxcontent">
                                    <span className="earboxhead">Date</span>
                                    <div className="tblrowdate"><b><i className="far fa-calendar me-2" aria-hidden="true"></i>{dateconvert(f.date)}</b></div>
                                </div>
                            </td>
                            <td>
                                <div className="w-maxcontent">
                                    <span className="earboxhead">Type</span>
                                    <div className="pt-1">{f.type == 2 ? "Farm Level Earning Harvest" : (f.type == 1 ? "Passive Earning Harvest" : (f.type == 0 ? "Farm Earning Harvest" : "-"))}</div>
                                </div>
                            </td>
                            <td>
                                <div className="w-maxcontent">
                                    <span className="earboxhead">Harvest Amount</span>
                                    <div className="d-flex align-items-center pt-1">
                                        <div className="project-media">
                                            <img src={"/assets/images/INR.png"} className="w-25px h-25px" alt=""/>
                                        </div>
                                        <div className="ml-1">
                                            <span className="mb-0 px-1">{f.totalAmount} INR</span>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div className="w-maxcontent">
                                    <span className="earboxhead">Fee</span>
                                    <div className="d-flex align-items-center pt-1">
                                        <div className="project-media">
                                            <img src={"/assets/images/INR.png"} className="w-25px h-25px" alt=""/>
                                        </div>
                                        <div className="ml-1">
                                            <span className="mb-0 px-1">{f.fee} INR</span>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div className="w-maxcontent">
                                    <span className="earboxhead">GST</span>
                                    <div className="d-flex align-items-center pt-1">
                                        <div className="project-media">
                                            <img src={"/assets/images/INR.png"} className="w-25px h-25px" alt=""/>
                                        </div>
                                        <div className="ml-1">
                                            <span className="mb-0 px-1">{f.gst} INR</span>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div className="w-maxcontent">
                                    <span className="earboxhead">TDS</span>
                                    <div className="d-flex align-items-center pt-1">
                                        <div className="project-media">
                                            <img src={"/assets/images/INR.png"} className="w-25px h-25px" alt=""/>
                                        </div>
                                        <div className="ml-1">
                                            <span className="mb-0 px-1">{f.tds} INR</span>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div className="w-maxcontent">
                                    <span className="earboxhead">Harvested</span>
                                    <div className="d-flex align-items-center pt-1">
                                        <div className="project-media">
                                            <img src={"/assets/images/INR.png"} className="w-25px h-25px" alt=""/>
                                        </div>
                                        <div className="ml-1">
                                            <h5 className="mb-0 font-w50 px-1">{f.amount} INR</h5>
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
                    </tbody>
                :''}
                {harvestData.length <= 0 ?
                    <>
                    <tbody>
                        <tr>
                            <td colSpan={7} className="col-md-12 pb-3 pt-3 text-center">
                                <img src="/assets/images/nodata.png" className="nodataimg"/>
                                <p><b className=" ">History Not Found</b></p>
                            </td>
                        </tr>
                    </tbody></>
                :''}
                
                
            </table>
        </div>
        {harvestData.length > 0 ? 
        <div className="col-xl-12 page-pagination">
                    <ReactPaginate
                        breakLabel="..."
                        nextLabel=">"
                        onPageChange={handlePageClick}
                        pageRangeDisplayed={process.env.EARNLIMIT}
                        pageCount={hrtotalPage}
                        previousLabel="<"
                        renderOnZeroPageCount={null}
                        containerClassName="pagination"
                        activeClassName="active"
                        /></div>
                :''}</>}
    </>
 }
 export default HarvestHis