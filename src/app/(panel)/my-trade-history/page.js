"use client"
import { useEffect, useState, useContext, useMemo } from "react"
import ReactPaginate from 'react-paginate';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import moment from 'moment';
import Image from 'next/image'
import { dateconvert, dateconverttime, filterdate, getAuth, toFloat } from "@/utils/comman";
import { ContextData } from "@/context/authcontext"
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"
import Modal from 'react-bootstrap/Modal'

export default function MyTradeHistory() {
    const { setPageLoader, setIsLogout } = useContext(ContextData)
    const [swapList, setSwapList] = useState([])
    const [swapHisLoader, setSwapHisLoader] = useState(false)
    const [page, setPage] = useState(0);
    const [totalPage, setTotalPage] = useState(0);
    const [type, setType] = useState('');
    const swapTypes = ['INR-USDT', 'USDT-INR']

    // Centralized filter state with stable default dates (stored as formatted strings)
    const defaultStartDate = useMemo(() => moment().subtract(1, 'year').format('DD/MM/YYYY'), [])
    const defaultEndDate = useMemo(() => moment().format('DD/MM/YYYY'), [])

    const [startDate, setStartDate] = useState(defaultStartDate)
    const [endDate, setEndDate] = useState(defaultEndDate)

    // Memoize Flatpickr options to prevent re-renders
    const startOptions = useMemo(() => ({ dateFormat: "d/m/Y" }), [])
    const endOptions = useMemo(() => ({ dateFormat: "d/m/Y" }), [])

    // Memoize onChange handlers for Flatpickr (format dates as strings)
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

    // Order Detail Modal State
    const [showMdl, setShowMdl] = useState(false)
    const [orderDetails, setOrderDetails] = useState({})

    const getSwapHistory = async () => {
        setSwapHisLoader(true)
        let authTkn = getAuth()
        let response = await fetch(process.env.API_URL + 'get-swaplist', {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
            body: JSON.stringify({
                page,
                type,
                sdate: filterdate(moment(startDate, 'DD/MM/YYYY').toDate(), 0),
                edate: filterdate(moment(endDate, 'DD/MM/YYYY').toDate(), 1),
                limit: PAGELIMIT
            })
        })

        setPageLoader(false)
        if (response.status == 200) {
            const data = await response.json()
            setSwapHisLoader(false)
            setSwapList(data.data.swapData)
            setTotalPage(data.data.totalPage)
        } else {
            const data = await response.json()
            if (data.message == 'Unauthorized') {
                setIsLogout(true)
            }
        }
    }

    useEffect(() => {
        getSwapHistory()
    }, [page, type, startDate, endDate])

    const handlePageClick = (event) => {
        setPage(event.selected)
    };

    const handleOrderModel = (t, k = -1) => {
        setOrderDetails(t && k != -1 ? swapList[k] : {})
        setShowMdl(t)
    }

    return (
        <>
            <div className='inner-section'>
                <div className='container'>
                    <div className='d-flex justify-content-between align-items-center mb-4'>
                        <h4 className='page-title mb-0'>My Trade History</h4>

                    </div>

                    <div className='row'>
                        <div className='col-md-12'>
                            <div className="card">
                                <div className="row">
                                    <div className="col-xl-4 col-lg-5 mb-3 align-items-center  d-flex">
                                        <h5>My Trade History</h5>
                                    </div>
                                    <div className="col-xl-8 col-lg-7 mb-3">
                                        <div className="d-flex align-items-center filter-box gap-3 flex-wrap">
                                            <div className="form-group mb-0" style={{ maxWidth: '150px' }}>
                                                <select value={type} onChange={(e) => { setType(e.target.value); setPage(0); }} className="form-control" style={{ height: '42px' }}>
                                                    <option value="">All</option>
                                                    {swapTypes.map((s, k) => {
                                                        return <option key={k} value={s}>{s.toUpperCase()}</option>
                                                    })}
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
                                                        <th>Date</th>
                                                        <th><div className='w-maxcontent m-auto'>Order</div></th>
                                                        <th><div className='w-maxcontent m-auto'>Amount (USDT)</div></th>
                                                        <th><div className='w-maxcontent m-auto'>Price (INR)</div></th>
                                                        <th><div className='w-maxcontent m-auto'>Trade Total</div></th>
                                                        <th><div className='w-maxcontent ml-auto'>Action</div></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {swapHisLoader ?
                                                        <tr>
                                                            <td colSpan={6} className='text-center py-5'>
                                                                <i className='fa fa-spin spinner-border text-orange'></i>
                                                            </td>
                                                        </tr>
                                                        :
                                                        <>
                                                            {swapList.map((s, k) => {
                                                                return (
                                                                    <tr key={k}>
                                                                        <td>
                                                                            <div className='w-maxcontent'>{dateconvert(s.date)}</div>
                                                                        </td>
                                                                        <td>
                                                                            <div className='w-maxcontent m-auto'><span className={'badge badge-' + (s.buyTicker == 'INR' ? 'danger' : 'success')}>{s.buyTicker == 'INR' ? 'Sell' : 'Buy'}</span></div>
                                                                        </td>
                                                                        <td>
                                                                            <div className='d-flex w-maxcontent m-auto'>
                                                                                <Image className='table-usdt-icon' src={'/assets/images/USDT-sm.png'} alt={'usdt-icon'} width={20} height={20} unoptimized /> {s.sellTicker == 'INR' ? s.buyAmount : s.sellAmount}
                                                                            </div>
                                                                        </td>
                                                                        <td>
                                                                            <div className='d-flex w-maxcontent m-auto'>
                                                                                <p className='table-rupees-icon mb-0'>₹</p> {s.inrPrice}
                                                                            </div>
                                                                        </td>
                                                                        <td>
                                                                            <div className='d-flex w-maxcontent m-auto'>
                                                                                <p className='table-rupees-icon mb-0'>₹</p> {s.totalTrade}
                                                                            </div>
                                                                        </td>
                                                                        <td>
                                                                            <div className="w-maxcontent ml-auto d-flex">
                                                                                <button className="btn-outline-secondary" onClick={() => handleOrderModel(true, k)}><i className="fa fa-list me-1"></i> Order Details</button>
                                                                                <a download={true} href={"/invoices/swap/" + s.invoiceUrl} className="ml-11"><span className="btn-download"><i className="fa fa-download"></i></span></a>
                                                                            </div>
                                                                        </td>
                                                                    </tr>
                                                                )
                                                            })}
                                                            {swapList.length <= 0 ? (
                                                                <tr>
                                                                    <td colSpan={6} className='text-center'>
                                                                        <NoDataFound text={'Swap History Not Found'} subText="You don't have any swap history yet." />
                                                                    </td>
                                                                </tr>
                                                            ) : ''}
                                                        </>
                                                    }
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                    {swapList.length > 0 && totalPage > 1 ?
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

            <Modal show={showMdl} centered onHide={() => handleOrderModel(false)}>
                <Modal.Header closeButton>
                    <h5>Order Details</h5>
                </Modal.Header>
                <Modal.Body>
                    <div className="col-md-12">
                        <table className="table orderdetail">
                            <tbody>
                                <tr className={"orderdetail-pair-" + (orderDetails.sellTicker == 'INR' ? 'success' : 'danger')}>
                                    <th className="text-white">{orderDetails.pair}</th>
                                    <td className="text-end text-gray">{orderDetails.sellTicker == 'INR' ? 'Buy' : 'Sell'}</td>
                                </tr>
                                <tr>
                                    <th className="text-white">Placed On</th>
                                    <td className="text-end text-gray">{dateconvert(orderDetails.date)}</td>
                                </tr>
                                <tr>
                                    <th className="text-white">Swap Amount</th>
                                    <td className="text-end text-gray">{orderDetails.sellTicker == 'INR' ? orderDetails.buyAmount : orderDetails.sellAmount} {orderDetails.sellTicker == 'INR' ? orderDetails.buyTicker : orderDetails.sellTicker}</td>
                                </tr>
                                <tr>
                                    <th className="text-white">Price</th>
                                    <td className="text-end text-gray">₹{orderDetails.inrPrice}</td>
                                </tr>
                                <tr>
                                    <th className="text-white">Trade Total</th>
                                    <td className="text-end text-white">₹{orderDetails.sellTicker == 'INR' ? toFloat(orderDetails.totalTrade + orderDetails.fee + orderDetails.gst + orderDetails.tds) : orderDetails.totalTrade}</td>
                                </tr>
                            </tbody>
                        </table>
                        <hr />
                        <table className="table orderdetail mb-0">
                            <tbody>
                                <tr>
                                    <th className="text-white">Fee</th>
                                    <td className="text-end text-gray">₹{orderDetails.fee}</td>
                                </tr>
                                <tr>
                                    <th className="text-white">GST</th>
                                    <td className="text-end text-gray">₹{orderDetails.gst}</td>
                                </tr>
                                {orderDetails.tds ?
                                    <tr>
                                        <th className="text-white">TDS</th>
                                        <td className="text-end text-gray">₹{orderDetails.tds}</td>
                                    </tr> : ''}
                            </tbody>
                        </table>
                        <hr />
                        <table className="table orderdetail mb-0">
                            <tbody>
                                <tr>
                                    <th className="text-white">Download</th>
                                    <td className="text-end">
                                        <a download={true} href={"/invoices/swap/" + orderDetails.invoiceUrl} className="text-primary"><i className="fa fa-download"></i></a>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </Modal.Body>
            </Modal>
        </>
    )
}
