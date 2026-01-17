"use client"
import { useEffect, useContext, useState } from "react"
import { ContextData } from "@/context/authcontext"
import { getAuth, dateconvert, filterdate } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import copy from 'copy-text-to-clipboard';
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import Link from "next/link";
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"
export default function DepositHistory() {
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [depositList, setDepositList] = useState([])
  const [depositLoader, setDepositLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [type, setType] = useState('');
  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate, edate]);

  const getDepositHistory = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "deposit-history", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        type,
        sdate: filterdate(dateRange[0], 0),
        edate: filterdate(dateRange[1], 1),
        limit: PAGELIMIT
      })
    });

    if (response.status == 200) {
      response = await response.json()
      setDepositLoader(false)
      setPageLoader(false)
      setDepositList(response.data?.depositData || [])
      setTotalPage(response.data.totalPage)
    } else {
      response = await response.json()
      if (response.message == 'Unauthorized') {
        setIsLogout(true)
      }
    }
  }
  useEffect(() => {
    getDepositHistory()
  }, [page])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () => {
    setDepositLoader(true)
    if (page > 0) {
      setPage(0)
    } else {
      getDepositHistory()
    }
  }
  const copyAddress = () => {
    copy(process.env.MOTHER_WALLET)
    toast.success("Address copied")
  }
  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>Deposit History</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-12'>
              <div className="card">
                <div className="row">
                  <div className="col-md-4 col-xl-3 mb-2 col-sm-5">
                    <div className="form-group">
                      <label className="mb-1">Date</label>
                      <div>
                        <Flatpickr className="form-control" options={{ mode: "range", dateFormat: "Y-m-d" }} value={dateRange} onClose={(selectedDates) => { if (selectedDates.length === 2) setDateRange(selectedDates) }} />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 col-xl-2 mb-2 col-sm-4">
                    <div className="form-group">
                      <label className="mb-1">Token</label>
                      <select className='form-control' value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="">All</option>
                        <option value="0">IFV</option>
                        <option value="1">USDT</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-xl-2 col-md-4 mb-2 col-sm-3">
                    <button className='btn-dark-orange ser-btn' disabled={depositLoader} onClick={() => searchdata()}><i className={'p-1 ' + (depositLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                  </div>
                  <div className="col-12 col-xl-3 mother-wallet">
                    <div>
                      <span className="badge badge-outline-success">Deposit Address : <span>{process.env.MOTHER_WALLET}</span> <i className="fa fa-copy cursor-pointer pl-3" onClick={() => copyAddress()}></i></span>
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
                            <th><div className="w-maxcontent m-auto">Token</div></th>
                            <th><div className="w-maxcontent m-auto">Amount</div></th>
                            <th><div className="w-maxcontent m-auto">Address</div></th>
                            <th><div className="w-maxcontent ml-auto">Hash</div></th>
                          </tr>
                        </thead>
                        <tbody>
                          {depositList.map((f, k) => {
                            return <tr key={k}>
                              <td>
                                <div className="w-maxcontent mr-auto">{dateconvert(d.date)}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto">{d.type == 0 ? 'IFV' : 'USDT'}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto d-flex">
                                  {d.amount} {d.type == 0 ? 'IFV' : 'USDT'}
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto">
                                  <Link href={process.env.EXPURL + "address/" + d.address} className="text-white" target="_blank"><b>{d.address.substr(0, 5) + '.....' + d.address.substr(-5)}</b></Link>
                                </div>
                              </td>
                              <td>
                                <div className="w-maxcontent ml-auto">
                                  <Link href={process.env.EXPURL + "tx/" + d.hash} className="text-white" target="_blank"><b>{d.hash.substr(0, 5) + '.....' + d.hash.substr(-5)}</b></Link>
                                </div>
                              </td>
                            </tr>

                          })}
                          {depositList.length <= 0 ?
                            <tr>
                              <td colSpan={5} className="col-md-12 text-center">
                                <NoDataFound text="Deposit History Not Found" subText="You don't have any deposit history yet." />
                              </td>
                            </tr>
                            : ''}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {depositList.length > 0 && totalPage > 1 ?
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