"use client"
import { useEffect, useState, useContext, useMemo } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import { ContextData } from "@/context/authcontext"
import NoDataFound from "@/components/includes/NoDataFound";
import { TRANSACTIONTYPE, PAGELIMIT } from "@/utils/constants"

export default function TransactionHistory() {
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [transData, setTransData] = useState([])
  const [transLoader, setTransLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [type, setType] = useState('');
  const [io, setIo] = useState('');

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


  const getTransactionData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-transactionlist", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        type,
        io,
        sdate: filterdate(moment(startDate, 'DD/MM/YYYY').toDate(), 0),
        edate: filterdate(moment(endDate, 'DD/MM/YYYY').toDate(), 1),
        limit: PAGELIMIT
      })
    });

    setPageLoader(false)
    if (response.status == 200) {
      response = await response.json()
      setTransLoader(false)
      setTransData(response.data.transData)
      setTotalPage(response.data.totalPage)
    } else {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      }
    }
  }
  useEffect(() => {
    getTransactionData()
  }, [page, type, io, startDate, endDate])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () => {
    setTransLoader(true)
    if (page > 0) {
      setPage(0)
    } else {
      getTransactionData()
    }
  }
  let transTypes = TRANSACTIONTYPE
  return (
    <>
      <div className='inner-section'>
        <div className='container'>

          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Transaction History</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-12'>
              <div className="card">
                <div className="row">
                  <div className="col-xl-3 col-lg-12 mb-3 d-flex align-items-center">
                    <h5 className="text-white text-20 font-w600">Transaction History</h5>
                  </div>
                  <div className="col-xl-9 col-lg-12 mb-3">
                    <div className="d-flex align-items-center filter-box gap-3 flex-wrap justify-content-end">
                      <div className="form-group mb-0" style={{ maxWidth: '150px' }}>
                        <select value={type} onChange={(e) => { setType(e.target.value); setPage(0); }} className="form-control" style={{ height: '42px' }}>
                          <option value="">All Type</option>
                          {transTypes.map((t, k) => {
                            return <option value={t.type} key={k}>{t.text}</option>
                          })}
                        </select>
                      </div>
                      <div className="form-group mb-0" style={{ maxWidth: '150px' }}>
                        <select className='form-control' value={io} onChange={(e) => { setIo(e.target.value); setPage(0); }} style={{ height: '42px' }}>
                          <option value="">All Status</option>
                          <option value="0">Send</option>
                          <option value="1">Receive</option>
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
                            <th><div className="w-maxcontent">Amount</div></th>
                            <th><div className="w-maxcontent m-auto">Type</div></th>
                            <th><div className="w-maxcontent m-auto">Details</div></th>
                            <th><div className="w-maxcontent ml-auto">Date</div></th>
                          </tr>
                        </thead>
                        <tbody>
                          {transData.map((t, k) => {
                            return <tr key={k}>
                              <td className="pr-0 d-flex">
                                {t.io == 0 ?
                                  <span className="output-danger-box ic-icon">
                                    <svg width="15" height="15" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M7.99954 10.4687L21.1821 23.6513C21.7435 24.2127 22.6537 24.2127 23.2151 23.6513C23.7765 23.0899 23.7765 22.1798 23.2151 21.6184L10.0325 8.43582L13.4612 8.4441L13.4612 8.44409C14.2551 8.44598 14.9002 7.80394 14.9021 7.01004C14.904 6.21593 14.2617 5.57098 13.468 5.56905L13.4668 6.06905L13.468 5.56905L6.55703 5.55234L6.54969 5.55232L6.54737 5.55239C5.75771 5.55578 5.11953 6.19662 5.11616 6.98358L5.1161 6.98585L5.11612 6.99333L5.13282 13.9043L5.13282 13.9043C5.13475 14.6982 5.77979 15.3403 6.57378 15.3384C7.36769 15.3365 8.00975 14.6914 8.00787 13.8975L8.00787 13.8975L7.99954 10.4687Z" fill="rgba(239, 68, 68, 1)" stroke="rgba(239, 68, 68, 1)" />
                                    </svg>
                                  </span>
                                  :
                                  <span className="input-success-box ic-icon">
                                    <svg width="15" height="15" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M20.7529 19.1563L7.5703 5.97367C7.00891 5.41228 6.09876 5.41228 5.53737 5.97367C4.97598 6.53505 4.97598 7.44521 5.53737 8.0066L18.72 21.1892L15.2913 21.1809L15.2912 21.1809C14.4973 21.179 13.8522 21.8211 13.8503 22.615C13.8484 23.4091 14.4907 24.054 15.2844 24.056L15.2856 23.556L15.2844 24.056L22.1954 24.0727L22.2028 24.0727L22.2051 24.0726C22.9947 24.0692 23.6329 23.4284 23.6363 22.6414L23.6363 22.6391L23.6363 22.6317L23.6196 15.7207L23.6196 15.7207C23.6177 14.9268 22.9727 14.2847 22.1787 14.2866C21.3847 14.2885 20.7427 14.9336 20.7446 15.7275L20.7446 15.7275L20.7529 19.1563Z" fill="rgba(5, 223, 114, 1)" stroke="rgba(5, 223, 114, 1)" />
                                    </svg>
                                  </span>}
                                <div className="w-maxcontent pl-3">{t.amount} {t.ticker}</div>
                              </td>
                              <td><div className="w-maxcontent m-auto">{transTypes.find(item => item.type == t.txType)?.text}</div></td>
                              <td><div className="w-maxcontent m-auto">{t.details}</div></td>
                              <td><div className="w-maxcontent ml-auto">{dateconvert(t.date)}</div></td>

                            </tr>
                          })}
                          {transData.length <= 0 ?
                            <tr>
                              <td colSpan={5} className="col-md-12 pb-3 pt-3 text-center">
                                <NoDataFound text="Transaction History Not Found" subText="You don't have any transaction history yet." />
                              </td>
                            </tr>
                            : ''}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {transData.length > 0 && totalPage > 1 ?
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