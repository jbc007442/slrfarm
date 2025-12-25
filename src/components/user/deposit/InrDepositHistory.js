
"use client"
import { useEffect, useContext, useState } from "react"
import { dateconvert, filterdate, getAuth } from "@/utils/comman"
import moment from 'moment';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import { ContextData } from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"
const InrDepositHistory = (props) => {
    const { setIsLogout } = useContext(ContextData)
    const [dLoader, setdLoader] = useState(true)
    const [depositList, setDepositList] = useState([])
    const [depositLoader, setDepositLoader] = useState(false)
    const [totalPage, setTotalPage] = useState(0);
    const [status, setStatus] = useState('');
    let sdate = new Date(moment().subtract(1, 'year'));
    let edate = new Date()
    const [dateRange, setDateRange] = useState([sdate, edate]);
    const getDepositHistory = async (page) => {
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "inr-deposit-list", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                page,
                status,
                sdate: filterdate(dateRange[0], 0),
                edate: filterdate(dateRange[1], 1),
                limit: PAGELIMIT
            })
        });

        if (response.status == 200) {
            response = await response.json()
            setDepositLoader(false)
            setDepositList(response.data?.depositData || [])
            setTotalPage(response.data.totalPage)
            setdLoader(false)
        } else {
            response = await response.json()
            if (response.message == 'Unauthorized') {
                setIsLogout(true)
            }
        }
    }

    const handlePageClick = (event) => {
        getDepositHistory(event.selected)

    };
    const searchdata = () => {
        setDepositLoader(true)
        getDepositHistory(0)
    }
    useEffect(() => {
        if (props.getInrDeplist) {
            getDepositHistory(0)
        }
    }, [props.getInrDeplist])
    return <>
        {dLoader ?
            <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
            : <>
                <div className="row">
                    <div className="col-md-3 mb-2">
                        <div className="form-group">
                            <label className="mb-1">Date</label>
                            <div>
                                <Flatpickr className="form-control" options={{ mode: "range", dateFormat: "Y-m-d" }} value={dateRange} onClose={(selectedDates) => { if (selectedDates.length === 2) setDateRange(selectedDates) }} />
                            </div>
                        </div>
                    </div>
                    <div className="col-md-2 mb-2">
                        <div className="form-group">
                            <label className="mb-1">Status</label>
                            <select className='form-control' value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="">All</option>
                                <option value="0">Pending</option>
                                <option value="1">Approved</option>
                                <option value="2">Rejected</option>
                            </select>
                        </div>
                    </div>
                    <div className="col-md-2 mb-3">
                        <button className='btn-dark-orange ser-btn' disabled={depositLoader} onClick={() => searchdata()}><i className={'p-1 ' + (depositLoader ? 'fa fa-spin spinner-border mx-1' : 'fa fa-search')}></i> Search</button>
                    </div>
                </div>
                <div className='table-box table-responsive'>
                    <table className='table'>
                        <thead>
                            <tr>
                                <th className="text-left">Date</th>
                                <th><div className="w-maxcontent m-auto">Transaction Id</div></th>
                                <th><div className="w-maxcontent m-auto">Amount</div></th>
                                <th><div className="w-maxcontent m-auto">Payment Mode</div></th>
                                <th><div className="w-maxcontent m-auto">System Remark</div></th>
                                <th><div className="w-maxcontent m-auto">Status</div></th>
                                <th><div className="w-maxcontent ml-auto">Transaction On</div></th>
                            </tr>
                        </thead>
                        <tbody>
                            {depositList.map((d, k) => {
                                return <tr key={k}>
                                    <td><div className="w-maxcontent">{dateconvert(d.date)}</div></td>
                                    <td>
                                        <div className="w-maxcontent m-auto">
                                            {d.utr_transactionId}
                                        </div>
                                    </td>
                                    <td>
                                        <div className="w-maxcontent m-auto">₹{d.amount}</div>
                                    </td>
                                    <td>
                                        <div className="w-maxcontent m-auto">{d.modeOfPayment}</div>
                                    </td>
                                    <td>
                                        <div className="w-maxcontent m-auto">{d.systemRemark}</div>
                                    </td>
                                    <td>
                                        <div className="w-maxcontent m-auto">
                                            <div><span className={'badge-custom badge-custom-' + (d.status == 0 ? 'warning' : (d.status == 1 ? 'success' : 'danger'))}>{d.status == 0 ? 'Pending' : (d.status == 1 ? 'Approved' : 'Rejected')}</span></div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="w-maxcontent ml-auto">{d.transactionOn ? dateconvert(d.transactionOn) : '-'}</div>
                                    </td>
                                </tr>
                            })}
                            {depositList.length <= 0 ?
                                <tr>
                                    <td colSpan={7} className="col-md-12 text-center">
                                        <NoDataFound text="Transaction History Not Found" subText="You don't have any deposit history yet." />
                                    </td>
                                </tr>
                                : ''}
                        </tbody>

                    </table>
                </div>
                {depositList.length > 0 ?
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
                        /></div>
                    : ''}</>}
    </>
}
export default InrDepositHistory