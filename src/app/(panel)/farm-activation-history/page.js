"use client"
import { useEffect, useState, useContext } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import { ContextData } from "@/context/authcontext"
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"
export default function FarmActivationHistory() {
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [farmData, setFarmData] = useState([])
  const [farmLoader, setFarmLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [status, setStatus] = useState('');

  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate, edate]);


  const getFarmData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-farm-history", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        status,
        sdate: filterdate(dateRange[0], 0),
        edate: filterdate(dateRange[1], 1),
        limit: PAGELIMIT
      })
    });

    setPageLoader(false)
    if (response.status == 200) {
      response = await response.json()
      setFarmLoader(false)
      setFarmData(response.data.farmData)
      setTotalPage(response.data.totalPage)
    } else {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      }
    }
  }
  useEffect(() => {
    getFarmData()
  }, [page])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () => {
    setFarmLoader(true)
    if (page > 0) {
      setPage(0)
    } else {
      getFarmData()
    }
  }
  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Farm Activation History</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-12'>
              <div className="card">
                <div className="row">
                  <div className="col-md-4 col-sm-5 col-xl-3 mb-2">
                    <div className="form-group">
                      <label className="mb-1">Date</label>
                      <div>
                        <Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e) => setDateRange(e)} />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3 col-sm-4 col-xl-3 mb-2">
                    <div className="form-group">
                      <label className="mb-1">Status</label>
                      <select value={status} onChange={(e) => setStatus(e.target.value)} className="form-control">
                        <option value="">All</option>
                        <option value="1">Active</option>
                        <option value="3">Eligable for Unstake</option>
                        <option value="4">Unstaked</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-2 col-md-3 col-sm-3 col-xl-2 mb-2">
                    <button className='btn-dark-orange ser-btn' disabled={farmLoader} onClick={() => searchdata()}><i className={'p-1 ' + (farmLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                  </div>
                </div>
                <div className="row">
                  <div className="col-xl-12">
                    <div className='table-box table-responsive'>
                      <table className='table'>
                        <thead>
                          <tr>
                            <th><div className="w-maxcontent mr-auto">Date</div></th>
                            <th><div className="w-maxcontent m-auto">Farm Name</div></th>
                            <th><div className="w-maxcontent m-auto">Price (INR)</div></th>
                            <th><div className="w-maxcontent ml-auto">Details</div></th>
                          </tr>
                        </thead>
                        <tbody>
                          {farmData.map((f, k) => {
                            return <tr key={k}>
                              <td>
                                <div className="w-maxcontent mr-auto">{dateconvert(f.date)}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto">{f.name}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  <p className='table-rupees-icon mb-0'>₹</p> {f.amount} INR
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent ml-auto">
                                  <a download={true} href={"/invoices/farm/" + f.invoiceUrl}><button className="btn-download"><i className="fa fa-download"></i></button></a>
                                </div>
                              </td>
                            </tr>

                          })}
                          {farmData.length <= 0 ?
                            <tr>
                              <td colSpan={4} className="col-md-12 text-center">
                                <NoDataFound text="Farm Activation History Not Found" subText="You don't have any farm activation history yet." />
                              </td>
                            </tr>
                            : ''}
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
                        pageRangeDisplayed={PAGELIMIT}
                        pageCount={totalPage}
                        previousLabel="<"
                        renderOnZeroPageCount={null}
                        containerClassName="pagination"
                        activeClassName="active"
                      />
                    </div> : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}