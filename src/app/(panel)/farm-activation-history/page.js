"use client"
import { useEffect, useState, useContext, useMemo } from "react"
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

  // Centralized filter state with stable default dates (stored as formatted strings)
  const defaultStartDate = useMemo(() => moment().subtract(1, 'year').format('DD/MM/YYYY'), [])
  const defaultEndDate = useMemo(() => moment().format('DD/MM/YYYY'), [])

  const [startDate, setStartDate] = useState(defaultStartDate)
  const [endDate, setEndDate] = useState(defaultEndDate)

  // Memoize Flatpickr options
  const startOptions = useMemo(() => ({ dateFormat: "d/m/Y" }), [])
  const endOptions = useMemo(() => ({ dateFormat: "d/m/Y" }), [])

  const handleStartDateChange = useMemo(() => (dates) => {
    if (dates[0]) {
      setStartDate(moment(dates[0]).format('DD/MM/YYYY'))
      setPage(0)
    }
  }, [])

  const handleEndDateChange = useMemo(() => (dates) => {
    if (dates[0]) {
      setEndDate(moment(dates[0]).format('DD/MM/YYYY'))
      setPage(0)
    }
  }, [])


  const getFarmData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-farm-history", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        status,
        sdate: filterdate(moment(startDate, 'DD/MM/YYYY').toDate(), 0),
        edate: filterdate(moment(endDate, 'DD/MM/YYYY').toDate(), 1),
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
  }, [page, status, startDate, endDate])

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
                  <div className="col-xl-3 col-lg-12 mb-3 d-flex align-items-center">
                    <h5 className="text-white text-20 font-w600">Farm Activation History</h5>
                  </div>
                  <div className="col-xl-9 col-lg-12 mb-3">
                    <div className="d-flex align-items-center filter-box gap-3 flex-wrap justify-content-end">
                      <div className="form-group mb-0" style={{ maxWidth: '150px' }}>
                        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }} className="form-control" style={{ height: '42px' }}>
                          <option value="">All</option>
                          <option value="1">Active</option>
                          <option value="3">Eligable for Unstake</option>
                          <option value="4">Unstaked</option>
                        </select>
                      </div>
                      <div className="date-range-picker mb-0">
                        <div className="date-input-wrapper">
                          <Flatpickr
                            className="date-input"
                            value={startDate}
                            options={startOptions}
                            onChange={handleStartDateChange}
                            placeholder="DD/MM/YYYY"
                          />
                          <span className="calendar-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                              <line x1="16" y1="2" x2="16" y2="6"></line>
                              <line x1="8" y1="2" x2="8" y2="6"></line>
                              <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                          </span>
                        </div>
                        <span className="date-separator">to</span>
                        <div className="date-input-wrapper">
                          <Flatpickr
                            className="date-input"
                            value={endDate}
                            options={endOptions}
                            onChange={handleEndDateChange}
                            placeholder="DD/MM/YYYY"
                          />
                          <span className="calendar-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                              <line x1="16" y1="2" x2="16" y2="6"></line>
                              <line x1="8" y1="2" x2="8" y2="6"></line>
                              <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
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
                  {farmData.length > 0 && totalPage > 1 ?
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