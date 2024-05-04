import { useEffect,useState,useContext  } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth,truncEmail } from "@/utils/comman";
import {ContextData} from "@/context/authcontext"
const Levelfriendlist = () =>{
    const [fdlistLoader,setFdlistLoader] = useState(true)
    const {setPageLoader,setIsLogout} = useContext(ContextData)
    const [fdData,setFdData] = useState([])
    const [fdLoader,setfdLoader] = useState(false)
    const [page, setPage] = useState(0);  
    const [totalPage, setTotalPage] = useState(0);  
    const [username, setUsername] = useState('');
    const [level, setLevel] = useState('');
    
    let sdate = new Date(moment().subtract(1, 'year'));
    let edate = new Date()
    const [dateRange, setDateRange] = useState([sdate,edate]);  
  
  
    const getFriendData = async() =>{
      let authTkn = getAuth()
      let response = await fetch(process.env.API_URL+"get-levelfdlist", {
        method: 'POST',
        headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
        body:JSON.stringify({
          page,
          username,
          sdate:filterdate(dateRange[0],0),
          edate:filterdate(dateRange[1],1),
          limit:20,
          level
        })
      });
     
      setPageLoader(false)
      if(response.status == 200){
        response = await response.json()
        setfdLoader(false)
        setFdData(response.data.levelferData)
        setTotalPage(response.data.totalPage)
        setFdlistLoader(false)
      }else{
        response = await response.json()
        if(response.message == 'Unauthorized'){
          setIsLogout(true)
        }
      }
    }
    useEffect(()=>{
      getFriendData()
    },[page])
   
    const handlePageClick = (event) => {
      setPage(event.selected)
      console.log(event)
    };
    const searchdata = () =>{
      setfdLoader(true)
      if(page > 0){
        setPage(0)
      }else{
        getFriendData()
      }
    }
    return <div className="col-md-12">
      {fdlistLoader ? 
					<div className="preDataLoader h-300"><i class="fa fa-spin spinner-border"></i></div>
				:<>
                <div className="table-responsive p-3 pb-2">
                    <div className="row">
                        <div className="col-md-6 col-sm-6 col-xl-3">
                            <div className="form-group">
                                <label className="mb-1"><strong className="text-primary">Date</strong></label>
                                <div>
                                <Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-6 col-xl-3">
                            <div className="form-group">
                                <label className="mb-1"><strong className="text-primary">Username</strong></label>
                                <input  value={username} onChange={(e)=>setUsername(e.target.value)} className="form-control" placeholder="Enter Username"/>
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-6 col-xl-3">
                            <div className="form-group">
                                <label className="mb-1"><strong>Level</strong></label>
                                <select  value={level} onChange={(e)=>setLevel(e.target.value)} className="form-control">
                                    <option value="">All</option>
                                    {[...Array(20).keys()].map(i => i + 1).map((i)=>{
                                        return <option value={i+1}>Level {i+1}</option>
                                    })}
                                    
                                </select>
                            </div>
                        </div>
                        <div className="col-md-6 col-sm-6 col-xl-2 mb-3">
                            <button className='btn click-btn btn-common ser-btn' disabled={fdLoader} onClick={()=>searchdata()}><i className={'m-1 '+(fdLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                        </div>
                    </div>
                    <table className="table table-bordered reftbl">
                        <thead>
                            <tr className="trborder text-black">
                                <th>Level</th>
                                <th>Username</th>
                                <th>Email</th>
                                {/* <th>Mobile</th> */}
                                <th>Register Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fdData.map((u,k)=>{
                                return <tr key={k}>
                                <td><b className="text-black">L{u.level}</b></td>
                                <td>{u.nickname || '-'}</td>
                                <td>{truncEmail(u.email)}</td>
                                {/* <td>{u.mobile}</td> */}
                                <td><div className="w-maxcontent">{dateconvert(u.createdOn)}</div></td>
                                <td><span className={"badge badge-"+(u.status == 1 ? 'success' : 'danger')}><i className={"fa "+(u.status == 1 ? 'fa-check-circle' : 'fa-times-circle')}></i> {u.status == 1 ? 'Active' : 'Inactive'}</span></td>
                            </tr>
                            })}
                            {fdData.length <= 0 ? 
												<tr>
												<td colSpan="6" className='bg-white text-center'>
													<img className='nodataimg' src="/assets/user/images/nodata.jpg"/>
													<p><b>Level Friends Not Found</b></p>
												</td>
												</tr>
												: ''}
                        </tbody>
                    </table>
                </div>
                {fdData.length > 0 ? 
                <div className="col-xl-12">
                  <ReactPaginate
                    breakLabel="..."
                    nextLabel=">"
                    onPageChange={handlePageClick}
                    pageRangeDisplayed={process.env.PAGELIMIT}
                    pageCount={totalPage}
                    previousLabel="<"
                    renderOnZeroPageCount={null}
                    containerClassName="float-end mb-1 pagination pagination-sm pagination-gutter pagination-primary"
                    pageClassName="page-item"
                    pageLinkClassName="page-link"
                    previousLinkClassName="page-link"
                    nextLinkClassName="page-link"
                    activeClassName="active"
                    previousClassName="page-item page-indicator"
                    nextClassName="page-item page-indicator"
                    />
                </div>:''}</>}
            </div>
        
}
export default Levelfriendlist