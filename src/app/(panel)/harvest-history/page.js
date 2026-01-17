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
export default function HarvestHistory() {
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [harvestData, setHarvestData] = useState([])
  const [harvestLoader, setHarvestLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);

  // Centralized filter state with stable default dates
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

  const getHarvestData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-harvest-history", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        sdate: filterdate(moment(startDate, 'DD/MM/YYYY').toDate(), 0),
        edate: filterdate(moment(endDate, 'DD/MM/YYYY').toDate(), 1),
        limit: PAGELIMIT
      })
    });

    setPageLoader(false)
    if (response.status == 200) {
      response = await response.json()
      setHarvestLoader(false)
      setHarvestData(response.data.harvestData)
      setTotalPage(response.data.totalPage)
    } else {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      }
    }
  }
  useEffect(() => {
    getHarvestData()
  }, [page, startDate, endDate])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };

  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Harvest History</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-12'>
              <div className="card">
                <div className="row">
                  <div className="col-xl-3 col-lg-12 mb-3 d-flex align-items-center">
                    <h5 className="text-white text-20 font-w600">Harvest History</h5>
                  </div>
                  <div className="col-xl-9 col-lg-12 mb-3">
                    <div className="align-items-center d-flex filter-box gap-3 flex-wrap justify-content-end">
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
                            <th><div className="w-maxcontent mr-auto">Amount</div></th>
                            <th><div className="w-maxcontent m-auto">Type</div></th>
                            <th><div className="w-maxcontent m-auto">Harvest Amount</div></th>
                            <th><div className="w-maxcontent m-auto">Fee</div></th>
                            <th><div className="w-maxcontent m-auto">GST</div></th>
                            <th><div className="w-maxcontent m-auto">TDS</div></th>
                            <th><div className="w-maxcontent m-auto">Harvested</div></th>
                            <th><div className="w-maxcontent ml-auto">Details</div></th>
                          </tr>
                        </thead>
                        <tbody>
                          {harvestData.map((f, k) => {
                            return <tr key={k}>
                              <td>
                                <div className="w-maxcontent mr-auto">{dateconvert(f.date)}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto">{f.type == 2 ? "Farm Level Earning Harvest" : (f.type == 1 ? "Passive Earning Harvest" : (f.type == 0 ? "Farm Earning Harvest" : "-"))}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  <p className='table-rupees-icon mb-0'>₹</p> {f.totalAmount} INR
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  <p className='table-rupees-icon mb-0'>₹</p> {f.fee} INR
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  <p className='table-rupees-icon mb-0'>₹</p> {f.gst} INR
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  <p className='table-rupees-icon mb-0'>₹</p> {f.tds} INR
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  <p className='table-rupees-icon mb-0'>₹</p> {f.amount} INR
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent ml-auto">
                                  {f.invoiceUrl ?
                                    <a download={true} href={"/invoices/harvest/" + f.invoiceUrl}><button className="btn-download"><i className="fa fa-download"></i></button></a>
                                    : ''}
                                </div>
                              </td>
                            </tr>

                          })}
                          {harvestData.length <= 0 ?
                            <tr>
                              <td colSpan={8} className="col-md-12 text-center">
                                <NoDataFound text="Harvest History Not Found" subText="You don't have any harvest history yet." />
                              </td>
                            </tr>
                            : ''}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {harvestData.length > 0 && totalPage > 1 ?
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