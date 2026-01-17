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
export default function HarvestHistory() {
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [harvestData, setHarvestData] = useState([])
  const [harvestLoader, setHarvestLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate, edate]);
  const getHarvestData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-harvest-history", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        sdate: filterdate(dateRange[0], 0),
        edate: filterdate(dateRange[1], 1),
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
  }, [page])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () => {
    setHarvestLoader(true)
    if (page > 0) {
      setPage(0)
    } else {
      getHarvestData()
    }
  }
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
                  <div className="col-md-5 col-sm-6 col-xl-3 mb-2">
                    <div className="form-group">
                      <label className="mb-1">Date</label>
                      <div>
                        <Flatpickr className="form-control" options={{ mode: "range", dateFormat: "Y-m-d" }} value={dateRange} onClose={(selectedDates) => { if (selectedDates.length === 2) setDateRange(selectedDates) }} />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3 col-sm-6 col-xl-2 mb-3">
                    <button className='btn-dark-orange ser-btn' disabled={harvestLoader} onClick={() => searchdata()}><i className={'p-1 ' + (harvestLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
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