"use client"
import { useEffect, useState, useContext } from "react"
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
  let sdate = new Date(moment().subtract(1, 'year'));
  let edate = new Date()
  const [dateRange, setDateRange] = useState([sdate, edate]);
  const getPromoBonusData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-promobonus-history", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        type,
        promoType,
        sdate: filterdate(dateRange[0], 0),
        edate: filterdate(dateRange[1], 1),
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
  }, [page])

  const handlePageClick = (event) => {
    setPage(event.selected)
  };
  const searchdata = () => {
    setPromoLoader(true)
    if (page > 0) {
      setPage(0)
    } else {
      getPromoBonusData()
    }
  }
  let promoDataType = PROMOIFV_BONUS_TYPE
  console.log({ promoDataType })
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
                  <div className="col-md-5 col-sm-6 col-xl-3 mb-2">
                    <div className="form-group">
                      <label className="mb-1">Date</label>
                      <div>
                        <Flatpickr className="form-control" options={{ mode: "range" }} value={dateRange} dateFormat="Y-m-d" onChange={(e) => setDateRange(e)} />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-5 col-sm-6 col-xl-2 mb-2">
                    <div className="form-group">
                      <label className="mb-1">Type</label>
                      <select className='form-control' value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="">All</option>
                        <option value="0">Get</option>
                        <option value="1">Redeem</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-5 col-sm-6 col-xl-3 mb-2">
                    <div className="form-group">
                      <label className="mb-1">Action</label>
                      <select className='form-control' value={promoType} onChange={(e) => setPromoType(e.target.value)}>
                        <option value="">All</option>
                        {promoDataType.map((t, k) => {
                          return <option key={k} value={t.type}>{t.text}</option>
                        })}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-3 col-sm-6 col-xl-2 mb-2">
                    <button className='btn-dark-orange ser-btn' disabled={promoLoader} onClick={() => searchdata()}><i className={'p-1 ' + (promoLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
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
                  {promoBonusData.length > 0 ?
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