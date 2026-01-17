"use client"
import { useEffect, useContext, useState } from "react"
import { dateconvert, filterdate, getAuth } from "@/utils/comman"
import moment from "moment"
import { ContextData } from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"

const InrDepositHistory = (props) => {
    const { setIsLogout } = useContext(ContextData)
    const [dLoader, setdLoader] = useState(true)
    const [depositList, setDepositList] = useState([])
    const [totalPage, setTotalPage] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);

    const getDepositHistory = async (page) => {
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + "inr-deposit-list", {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                page,
                status: props.filterStatus,
                sdate: filterdate(moment(props.startDate, 'DD/MM/YYYY').toDate(), 0),
                edate: filterdate(moment(props.endDate, 'DD/MM/YYYY').toDate(), 1),
                limit: PAGELIMIT
            })
        });

        if (response.status == 200) {
            response = await response.json()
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
        setCurrentPage(event.selected)
        getDepositHistory(event.selected)
    };

    // Fetch data when component mounts or when filters change
    useEffect(() => {
        if (props.getInrDeplist) {
            setCurrentPage(0)
            getDepositHistory(0)
        }
    }, [props.getInrDeplist])

    // Re-fetch when filters change (only if this component is active)
    useEffect(() => {
        if (!dLoader && props.isActive) {
            setCurrentPage(0)
            getDepositHistory(0)
        }
    }, [props.startDate, props.endDate, props.filterStatus])

    return <>
        {dLoader ?
            <div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
            : <>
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
                            forcePage={currentPage}
                        /></div>
                    : ''}</>}
    </>
}
export default InrDepositHistory