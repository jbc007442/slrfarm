


import React, { useEffect, useContext, useState, useMemo } from "react"
import { dateconvert, filterdate, getAuth } from "@/utils/comman"
import moment from 'moment';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import { ContextData } from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "../includes/NoDataFound";
import { EARNLIMIT } from "@/utils/constants"
const HarvestHis = (props) => {
    const { setIsLogout } = useContext(ContextData)
    const [harvestData, setHarvestData] = useState([])
    const [harLoader, setHarLoader] = useState(true)
    const [harvestListLoader, setHarvestListLoader] = useState(false)
    const [hrtotalPage, setHrTotalPage] = useState(0);
    const [page, setPage] = useState(0)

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

    const get_harvest_history = async (currentPage = page) => {
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "get-harvest-history", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                page: currentPage,
                sdate: filterdate(moment(startDate, 'DD/MM/YYYY').toDate(), 0),
                edate: filterdate(moment(endDate, 'DD/MM/YYYY').toDate(), 1),
                limit: EARNLIMIT
            })
        });
        if (response.status == 200) {
            response = await response.json()
            setHarvestListLoader(false)
            setHarLoader(false)
            setHarvestData(response.data.harvestData)
            setHrTotalPage(response.data.totalPage)
        } else {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            }
        }
    }

    const handlePageClick = (event) => {
        setPage(event.selected)
    };

    useEffect(() => {
        get_harvest_history(page)
    }, [page, startDate, endDate])

    useEffect(() => {
        if (props.getHarList) {
            get_harvest_history(0)
        }
    }, [props.getHarList])

    return <>
        {harLoader ?
            <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
            : <>
                <div className="row mt-3">
                    <div className="col-lg-12">
                        <div className="d-flex align-items-center filter-box gap-3 flex-wrap justify-content-start">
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
                <div className='table-box table-responsive mt-3'>
                    <table className='table'>
                        <thead>
                            <tr>
                                <th><div className="text-uppercase mr-auto w-maxcontent">Date</div></th>
                                <th><div className="text-uppercase m-auto w-maxcontent">Type</div></th>
                                <th><div className="text-uppercase m-auto w-maxcontent">Harvest Amount</div></th>
                                <th><div className="text-uppercase m-auto w-maxcontent">Fee</div></th>
                                <th><div className="text-uppercase m-auto w-maxcontent">GST</div></th>
                                <th><div className="text-uppercase m-auto w-maxcontent">TDS</div></th>
                                <th><div className="text-uppercase m-auto w-maxcontent">Harvested</div></th>
                                <th><div className="text-uppercase ml-auto w-maxcontent">Action</div></th>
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
                                        <div className="w-maxcontent m-auto">{f.type == 2 ? "Farm Level Earning Harvest" : (f.type == 1 ? "Passive Earning Harvest" : (f.type == 0 ? "Farm Earning Harvest" : "-"))}</div>

                                    </td>
                                    <td>
                                        <div className="w-maxcontent  m-auto d-flex">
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
                                    <td className="w-maxcontent ml-auto">
                                        {f.invoiceUrl ?
                                            <a download={true} href={"/invoices/harvest/" + f.invoiceUrl}><span className="btn-download"><i className="fa fa-download"></i></span></a>
                                            : ''}
                                    </td>
                                </tr>
                            })}
                            {harvestData.length <= 0 ?
                                <tr>
                                    <td colSpan={8} className="col-md-12 text-center">
                                        <NoDataFound text="Harvest History Not Found" subText="You don't have any harvest history yet." />
                                    </td>
                                </tr> : ''
                            }
                        </tbody>
                    </table>
                </div>
                {harvestData.length > 0 && hrtotalPage > 1 ?
                    <div className="col-xl-12 page-pagination">
                        <ReactPaginate
                            breakLabel="..."
                            nextLabel=">"
                            onPageChange={handlePageClick}
                            pageRangeDisplayed={EARNLIMIT}
                            pageCount={hrtotalPage}
                            previousLabel="<"
                            renderOnZeroPageCount={null}
                            containerClassName="pagination"
                            activeClassName="active"
                        /></div>
                    : ''}</>}
    </>
}
export default React.memo(HarvestHis)