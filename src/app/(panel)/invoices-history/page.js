"use client"
import { useEffect, useState, useContext } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import { ContextData } from "@/context/authcontext"
import NoDataFound from "@/components/includes/NoDataFound";
import { INVOICETYPE, PAGELIMIT } from "@/utils/constants"

export default function InvoicesHistory() {
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [invoiceData, setInvoiceData] = useState([])
  const [invoiceLoader, setInvoiceLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [type, setType] = useState('');

  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate, edate]);


  const getInvoiceData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-invoice-list", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        type,
        startDate: filterdate(dateRange[0], 0),
        endDate: filterdate(dateRange[1], 1),
        limit: PAGELIMIT
      })
    });

    setPageLoader(false)
    if (response.status == 200) {
      response = await response.json()
      setInvoiceLoader(false)
      setInvoiceData(response.data.invoiceData)
      setTotalPage(response.data.totalPage)
    } else {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      }
    }
  }
  useEffect(() => {
    getInvoiceData()
  }, [page])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () => {
    setInvoiceLoader(true)
    if (page > 0) {
      setPage(0)
    } else {
      getInvoiceData()
    }
  }
  let invoiceTypes = INVOICETYPE
  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Invoices History</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-12'>
              <div className="card">
                <div className="row">
                  <div className="col-md-5 col-sm-6 col-xl-3">
                    <div className="form-group">
                      <label className="mb-1">Date</label>
                      <div>
                        <Flatpickr className="form-control" options={{ mode: "range", dateFormat: "Y-m-d" }} value={dateRange} onClose={(selectedDates) => { if (selectedDates.length === 2) setDateRange(selectedDates) }} />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 col-sm-6 col-xl-3">
                    <div className="form-group">
                      <label className="mb-1">Type</label>
                      <select value={type} onChange={(e) => setType(e.target.value)} className="form-control">
                        <option value="">All</option>
                        {invoiceTypes.map((t, k) => {
                          return <option value={t.type} key={k}>{t.text}</option>
                        })}

                      </select>
                    </div>
                  </div>
                  <div className="col-md-3 col-sm-6 col-xl-3 mb-3">
                    <button className='btn-dark-orange ser-btn' disabled={invoiceLoader} onClick={() => searchdata()}><i className={'p-1 ' + (invoiceLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                  </div>
                </div>
                <div className="row">
                  <div className="col-xl-12">
                    <div className='table-box table-responsive'>
                      <table className='table'>
                        <thead>
                          <tr>
                            <th><div className="w-maxcontent">Date</div></th>
                            <th><div className="w-maxcontent m-auto">Type</div></th>
                            <th><div className="w-maxcontent ml-auto">Invoice</div></th>
                          </tr>
                        </thead>
                        <tbody>
                          {invoiceData.map((t, k) => {
                            return <tr key={k}>
                              <td><div className="w-maxcontent">{dateconvert(t.createdOn)}</div></td>
                              <td><div className="w-maxcontent m-auto">{invoiceTypes.find(item => item.type == t.type)?.text || '-'}</div></td>
                              <td>
                                <div className="w-maxcontent ml-auto">
                                  {t.invoiceUrl ? (
                                    <a href={"/invoices/" + (t.type == 0 ? "swap" : (t.type == 1 ? "farm" : ([2, 3, 4].includes(t.type) ? "withdraw" : "harvest"))) + "/" + t.invoiceUrl} target="_blank" rel="noopener noreferrer">
                                      <button className="btn-download"><i className="fa fa-download"></i></button>
                                    </a>
                                  ) : '-'}
                                </div>
                              </td>
                            </tr>
                          })}
                          {invoiceData.length <= 0 ?
                            <tr>
                              <td colSpan={3} className="col-md-12 pb-3 pt-3 text-center">
                                <NoDataFound text="Invoice History Not Found" subText="You don't have any invoice history yet." />
                              </td>
                            </tr>
                            : ''}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {invoiceData.length > 0 && totalPage > 1 ?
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