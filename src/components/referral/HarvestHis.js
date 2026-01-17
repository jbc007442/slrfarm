

import React, { useEffect, useContext, useState } from "react"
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
    const [dateRange, setDateRange] = useState(() => {
        const sdate = new Date(moment().subtract(1, 'year'));
        const edate = new Date();
        return [sdate, edate];
    });
    const get_harvest_history = async (page) => {
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "get-harvest-history", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                page,
                sdate: filterdate(dateRange[0], 0),
                edate: filterdate(dateRange[1], 1),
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
        get_harvest_history(event.selected)

    };
    const searchdata = () => {
        setHarvestListLoader(true)
        get_harvest_history(0)
    }
    useEffect(() => {
        if (props.getHarList) {
            get_harvest_history(0)
        }
    }, [props.getHarList])
    return <>
        {harLoader ?
            <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
            : <>
                <div className="row mt-4">
                    <div className="col-md-6 col-sm-7 col-xl-4 mb-2">
                        <div className="form-group">
                            <label className="mb-1">Date</label>
                            <div>
                                <Flatpickr className="form-control" options={{ mode: "range", dateFormat: "Y-m-d" }} value={dateRange} onClose={(selectedDates) => { if (selectedDates.length === 2) setDateRange(selectedDates) }} />
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 col-sm-5 col-xl-3 mb-3">
                        <button className='btn-dark-orange ser-btn' disabled={harvestListLoader} onClick={() => searchdata()}><i className={'p-1 ' + (harvestListLoader ? 'fa fa-spin spinner-border' : 'fa fa-search')}></i> Search</button>
                    </div>
                </div>
                <div className='table-box table-responsive mt-4'>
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
                            <tr>
                                <td colSpan={8} className="col-md-12 text-center">
                                    <NoDataFound text="Harvest History Not Found" subText="You don't have any harvest history yet." />
                                </td>
                            </tr>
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