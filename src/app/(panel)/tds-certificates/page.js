"use client"
import { useEffect, useState, useContext } from "react"
import ReactPaginate from 'react-paginate';
import { getAuth } from "@/utils/comman";
import { ContextData } from "@/context/authcontext"
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"

export default function TdsCertificates() {
  const { setPageLoader, setIsLogout } = useContext(ContextData)
  const [tdsData, setTdsData] = useState([])
  const [transLoader, setTransLoader] = useState(false)
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [year, setYear] = useState('');
  const [quarter, setQuarter] = useState('');

  // Generate year options (e.g., 2024-25, 2023-24, etc.)
  const generateYearOptions = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = 0; i < 5; i++) {
      const startYear = currentYear - i;
      years.push(`${startYear}-${(startYear + 1).toString().slice(-2)}`);
    }
    return years;
  };
  const yearOptions = generateYearOptions();

  // Quarter options
  const quarterOptions = [
    { value: '1', label: '1 Apr - 30 June' },
    { value: '2', label: '1 July - 30 Sep' },
    { value: '3', label: '1 Oct - 31 Dec' },
    { value: '4', label: '1 Jan - 31 Mar' }
  ];

  // Helper function to get quarter label from number
  const getQuarterLabel = (quarterNum) => {
    const quarter = quarterOptions.find(q => q.value == quarterNum);
    return quarter ? quarter.label : '';
  };



  const getTransactionData = async () => {
    let authTkn = getAuth()
    let response = await fetch(process.env.API_URL + "get-tdscertificate-list", {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
      body: JSON.stringify({
        page,
        year,
        quarter,
        limit: PAGELIMIT
      })
    });

    setPageLoader(false)
    if (response.status == 200) {
      response = await response.json()
      setTransLoader(false)
      setTdsData(response.data.tdsData)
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
  }, [page])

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
  return (
    <>
      <div className='inner-section'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <p className='page-title'>TDS History</p>
            </div>
          </div>
          <div className='row'>
            <div className='col-md-12'>
              <div className="card">
                <div className="row">
                  <div className="col-md-3 col-sm-6 col-xl-3">
                    <div className="form-group">
                      <label className="mb-1">Year</label>
                      <select value={year} onChange={(e) => setYear(e.target.value)} className="form-control">
                        <option value="">All</option>
                        {yearOptions.map((y, k) => {
                          return <option value={y} key={k}>{y}</option>
                        })}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-3 col-sm-6 col-xl-2">
                    <div className="form-group">
                      <label className="mb-1">Quarter</label>
                      <select className='form-control' value={quarter} onChange={(e) => setQuarter(e.target.value)}>
                        <option value="">All</option>
                        {quarterOptions.map((q, k) => {
                          return <option value={q.value} key={k}>{q.label}</option>
                        })}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-2 col-sm-6 col-xl-3 mb-3">
                    <button className='btn-dark-orange ser-btn' disabled={transLoader} onClick={() => searchdata()}><i className={'p-1 ' + (transLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                  </div>
                </div>
                <div className="row">
                  <div className="col-xl-12">
                    <div className='table-box table-responsive'>
                      <table className='table'>
                        <thead>
                          <tr>
                            <th><div className="w-maxcontent">GENERATED REPORTS</div></th>
                            <th><div className="w-maxcontent m-auto">YEAR</div></th>
                            <th><div className="w-maxcontent m-auto">DURATION</div></th>
                            <th><div className="w-maxcontent ml-auto">FILE</div></th>
                          </tr>
                        </thead>
                        <tbody>
                          {tdsData.map((t, k) => {
                            return <tr key={k}>
                              <td>
                                <div className="w-maxcontent">Quarter {t.quarter}</div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto">{t.year}</div>
                              </td>
                              <td>
                                <div className="w-maxcontent m-auto">{getQuarterLabel(t.quarter)}</div>
                              </td>
                              <td>
                                <div className="w-maxcontent ml-auto">
                                  {t.pdfPath ? (
                                    <a href={process.env.BASE_URL + "usertds/" + t.pdfPath} target="_blank" rel="noopener noreferrer">
                                      <button className="btn-download"><i className="fa fa-download"></i></button>
                                    </a>
                                  ) : '-'}
                                </div>
                              </td>
                            </tr>
                          })}
                          {tdsData.length <= 0 ?
                            <tr>
                              <td colSpan={4} className="col-md-12 pb-3 pt-3 text-center">
                                <NoDataFound text="TDS History Not Found" subText="You don't have any TDS history yet." />
                              </td>
                            </tr>
                            : ''}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {tdsData.length > 0 && totalPage > 1 ?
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