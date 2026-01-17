"use client"
import { useEffect, useState, useContext, useMemo } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import { ContextData } from "@/context/authcontext"
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT, PROMOIFV_BONUS_TYPE } from "@/utils/constants"
export default function PromoBonusHistory() {
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [promoBonusData, setPromoBonusData] = useState([])
  const [promoLoader, setPromoLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [type, setType] = useState('');
  const [promoType, setPromoType] = useState('');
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

  const getPromoBonusData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-promobonus-history", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        type,
        promoType,
        sdate: filterdate(moment(startDate, 'DD/MM/YYYY').toDate(), 0),
        edate: filterdate(moment(endDate, 'DD/MM/YYYY').toDate(), 1),
        limit: PAGELIMIT
      })
    });

    setPageLoader(false)
    if (response.status == 200) {
      response = await response.json()
      setPromoLoader(false)
      setPromoBonusData(response.data.promoBonusData)
      setTotalPage(response.data.totalPage)
    } else {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      }
    }
  }
  useEffect(() => {
    getPromoBonusData()
  }, [page, type, promoType, startDate, endDate])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };

  let promoDataType = PROMOIFV_BONUS_TYPE
  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Promo Bonus History</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-12'>
              <div className="card">
                <div className="row">
                  <div className="col-xl-3 col-lg-12 mb-3 d-flex align-items-center">
                    <h5 className="text-white text-20 font-w600">Promo Bonus History</h5>
                  </div>
                  <div className="col-xl-9 col-lg-12 mb-3">
                    <div className="d-flex align-items-center filter-box gap-3 flex-wrap justify-content-end">
                      <div className="form-group mb-0" style={{ maxWidth: '150px' }}>
                        <select className='form-control' style={{ height: '42px' }} value={type} onChange={(e) => { setType(e.target.value); setPage(0); }}>
                          <option value="">All Type</option>
                          <option value="0">Get</option>
                          <option value="1">Redeem</option>
                        </select>
                      </div>
                      <div className="form-group mb-0" style={{ maxWidth: '150px' }}>
                        <select className='form-control' style={{ height: '42px' }} value={promoType} onChange={(e) => { setPromoType(e.target.value); setPage(0); }}>
                          <option value="">All Action</option>
                          {promoDataType.map((t, k) => {
                            return <option key={k} value={t.type}>{t.text}</option>
                          })}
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
                            <th><div className="w-maxcontent m-auto">Type</div></th>
                            <th><div className="w-maxcontent m-auto">IFV Amount</div></th>
                            <th><div className="w-maxcontent m-auto">₹ Value</div></th>
                            <th><div className="w-maxcontent ml-auto">Action</div></th>
                          </tr>
                        </thead>
                        <tbody>
                          {promoBonusData.map((f, k) => {
                            return <tr key={k}>
                              <td>
                                <div className="w-maxcontent mr-auto">{dateconvert(f.date)}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto">{f.type == 0 ? "Get" : (f.type == 1 ? "Redeem" : "-")}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  {f.ifvAmount} IFV
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  <p className='table-rupees-icon mb-0'>₹</p> {f.inrAmount} INR
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent ml-auto">
                                  <span>{promoDataType.filter((t => t.type == f.promoType))[0]?.text || '-'}</span>
                                </div>
                              </td>
                            </tr>

                          })}
                          {promoBonusData.length <= 0 ?
                            <tr>
                              <td colSpan={5} className="col-md-12 text-center">
                                <NoDataFound text="Promo Bonus History Not Found" subText="You don't have any promo bonus history yet." />
                              </td>
                            </tr>
                            : ''}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {promoBonusData.length > 0 && totalPage > 1 ?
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