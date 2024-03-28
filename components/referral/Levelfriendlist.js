import { useEffect,useState,useContext  } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import {ContextData} from "@/context/authcontext"
const Levelfriendlist = () =>{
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
                <div className="table-responsive p-3">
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
                                <label className="mb-1"><strong>Username</strong></label>
                                <input  value={username} onChange={(e)=>setUsername(e.target.value)} className="form-control" placeholder="Enter Username"/>
                            </div>
                        </div>
                        <div className="col-md-3">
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
                        <div className="col-md-2 mb-3">
                            <button className='btn click-btn btn-common ser-btn' disabled={fdLoader} onClick={()=>searchdata()}><i className={'m-1 '+(fdLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                        </div>
                    </div>
                    <table className="table table-borderless table-striped">
                        <thead>
                            <tr className="trborder">
                                <th>Level</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fdData.map((u,k)=>{
                                return <tr key={k}>
                                <td>L{u.level}</td>
                                <td>{u.nickname || '-'}</td>
                                <td>{u.email}</td>
                                <td>{u.mobile}</td>
                                <td>{dateconvert(u.createdOn)}</td>
                                <td><span className={"badge badge-"+(u.status == 1 ? 'success' : (u.status == 2 ? 'danger' : 'warning'))}>{u.status == 1 ? 'Active' : (u.status == 2 ? 'Blocked' : 'Deactive')}</span></td>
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
                    <div className="pb-3 col-md-12">
                        <ReactPaginate
                            breakLabel="..."
                            nextLabel=">"
                            onPageChange={handlePageClick}
                            pageRangeDisplayed={20}
                            pageCount={totalPage}
                            previousLabel="<"
                            renderOnZeroPageCount={null}
                            containerClassName="pagination pagination-sm pagination-gutter pagination-primary"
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
        
}
export default Levelfriendlist