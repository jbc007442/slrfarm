import { useEffect, useState, useContext } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth, truncEmail } from "@/utils/comman";
import { ContextData } from "@/context/authcontext"
import NoDataFound from "../includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"
const Levelfriendlist = ({ filterUsername, filterLevel, filterStartDate, filterEndDate }) => {
  const [fdlistLoader, setFdlistLoader] = useState(true)
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [fdData, setFdData] = useState([])
  const [fdLoader, setfdLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);


  const getFriendData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-levelfdlist", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        username: filterUsername,
        sdate: filterdate(moment(filterStartDate, 'DD/MM/YYYY').toDate(), 0),
        edate: filterdate(moment(filterEndDate, 'DD/MM/YYYY').toDate(), 1),
        limit: 20,
        level: filterLevel
      })
    });

    setPageLoader(false)
    if (response.status == 200) {
      response = await response.json()
      setfdLoader(false)
      setFdData(response.data.levelferData)
      setTotalPage(response.data.totalPage)
      setFdlistLoader(false)
    } else {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      }
    }
  }
  useEffect(() => {
    getFriendData()
  }, [page, filterUsername, filterLevel, filterStartDate, filterEndDate])

  // Reset page when filters change
  useEffect(() => {
    setPage(0)
  }, [filterUsername, filterLevel, filterStartDate, filterEndDate])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () => {
    setfdLoader(true)
    if (page > 0) {
      setPage(0)
    } else {
      getFriendData()
    }
  }
  return <div className="col-md-12">
    {fdlistLoader ?
      <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
      : <>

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
              {fdData.map((u, k) => {
                return <tr key={k}>
                  <td><div className="m-auto w-maxcontent">L{u.level}</div></td>
                  <td><div className="m-auto w-maxcontent">{u.nickname || '-'}</div></td>
                  <td><div className="m-auto w-maxcontent">{truncEmail(u.email)}</div></td>
                  <td><div className="m-auto w-maxcontent">{dateconvert(u.createdOn)}</div></td>
                  <td><div className="m-auto w-maxcontent"><span className={"badge-custom badge-custom-" + (u.status == 1 ? 'success' : 'danger')}> {u.status == 1 ? 'Active' : 'Inactive'}</span></div></td>
                </tr>
              })}
              {fdData.length <= 0 ?
                <tr>
                  <td colSpan="6" className=' text-center'>
                    <NoDataFound text="Level Friends History Not Found" imgtype={1} subText="You don't have any level friend history yet." />
                  </td>
                </tr>
                : ''}
            </tbody>
          </table>
        </div>
        {fdData.length > 0 && totalPage > 1 ?
          <div className="col-xl-12 page-pagination">
            <ReactPaginate
              breakLabel="..."
              nextLabel=">"
              onPageChange={handlePageClick}
              pageRangeDisplayed={PAGELIMIT}
              pageCount={totalPage}
              previousLabel="<"
              renderOnZeroPageCount={null}
              containerClassName="pagination"
              activeClassName="active"
            />
          </div> : ''}</>}
  </div>

}
export default Levelfriendlist