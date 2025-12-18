import { useEffect,useState,useContext  } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth,truncEmail } from "@/utils/comman";
import {ContextData} from "@/context/authcontext"
import NoDataFound from "../includes/NoDataFound";
import {PAGELIMIT} from "@/utils/constants"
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
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
              <div className="row">
                  <div className="col-md-6 col-sm-6 col-xl-3 mb-2">
                      <div className="form-group">
                          <label className="mb-1">Date</label>
                          <div>
                          <Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e)=>setDateRange(e)}/>
                          </div>
                      </div>
                  </div>
                  <div className="col-md-6 col-sm-6 col-xl-3 mb-2">
                      <div className="form-group">
                          <label className="mb-1">Username</label>
                          <input  value={username} onChange={(e)=>setUsername(e.target.value)} className="form-control" placeholder="Enter Username"/>
                      </div>
                  </div>
                  <div className="col-md-6 col-sm-6 col-xl-3 mb-2">
                      <div className="form-group">
                          <label className="mb-1">Level</label>
                          <select  value={level} onChange={(e)=>setLevel(e.target.value)} className="form-control">
                              <option value="">All</option>
                              {[...Array(20).keys()].map(i => i + 1).map((i)=>{
                                  return <option value={i+1} key={i}>Level {i+1}</option>
                              })}
                              
                          </select>
                      </div>
                  </div>
                  <div className="col-md-6 col-sm-6 col-xl-2 mb-3">
                      <button className='btn-dark-orange ser-btn' disabled={fdLoader} onClick={()=>searchdata()}><i className={'m-1 '+(fdLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                  </div>
              </div>
              <div className='table-box table-responsive'>
                <table className='table'>
                  <thead>
                      <tr>
                          <th><div className="text-uppercase m-auto w-maxcontent">Level</div></th>
                          <th><div className="text-uppercase m-auto w-maxcontent">Username</div></th>
                          <th><div className="text-uppercase m-auto w-maxcontent">Email</div></th>
                          <th><div className="text-uppercase m-auto w-maxcontent">Register Date</div></th>
                          <th><div className="text-uppercase m-auto w-maxcontent">Status</div></th>
                      </tr>
                  </thead>
                  <tbody>
                      {fdData.map((u,k)=>{
                          return <tr key={k}>
                          <td><div className="m-auto w-maxcontent">L{u.level}</div></td>
                          <td><div className="m-auto w-maxcontent">{u.nickname || '-'}</div></td>
                          <td><div className="m-auto w-maxcontent">{truncEmail(u.email)}</div></td>
                          <td><div className="m-auto w-maxcontent">{dateconvert(u.createdOn)}</div></td>
                          <td><div className="m-auto w-maxcontent"><span className={"badge-custom badge-custom-"+(u.status == 1 ? 'success' : 'danger')}> {u.status == 1 ? 'Active' : 'Inactive'}</span></div></td>
                      </tr>
                      })}
                      {fdData.length <= 0 ? 
                        <tr>
                          <td colSpan="6" className='bg-white text-center'>
                            <NoDataFound text="Level Friends History Not Found" subText="You don't have any level friend history yet."/>
                          </td>
                        </tr>
                  : ''}
                  </tbody>
              </table>
            </div>
          {fdData.length > 0 ? 
          <div className="col-xl-12 page-pagination">
            <ReactPaginate
              breakLabel="..."
              nextLabel=">"
              onPageChange={handlePageClick}
              pageRangeDisplayed={ PAGELIMIT}
              pageCount={totalPage}
              previousLabel="<"
              renderOnZeroPageCount={null}
              containerClassName="pagination"
            activeClassName="active"
              />
          </div>:''}</>}
            </div>
        
}
export default Levelfriendlist