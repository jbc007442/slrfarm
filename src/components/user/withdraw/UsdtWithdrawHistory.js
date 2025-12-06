"use client";

import { useEffect, useContext, useState } from "react";
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import moment from "moment";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import { ContextData } from "@/context/authcontext";
import ReactPaginate from "react-paginate";
import Link from "next/link";
import Image from "next/image";
import NoDataFound from "@/components/includes/NoDataFound";

const UsdtWithdrawHistory = (props) => {
  const { setIsLogout } = useContext(ContextData);
  const [dLoader, setdLoader] = useState(true);
  const [withList, setWithList] = useState([]);
  const [withdrawHisLoader, setWithdrawHisLoader] = useState(false);
  const [withPinSt, setWithPinSt] = useState(false);
  const [totalPage, setTotalPage] = useState(0);
  const [status, setStatus] = useState("");

  let sdate = new Date(moment().subtract(1, "year"));
  let edate = new Date();
  const [dateRange, setDateRange] = useState([sdate, edate]);

  // ============================
  // API CALL
  // ============================
  const getWithdrawHistory = async (page) => {
    try {
      const authTkn = getAuth();

      let response = await fetch(
        `${process.env.API_URL}withdraw-history`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            Authentication: "Bearer " + authTkn,
          },
          body: JSON.stringify({
            page,
            type: "1",
            status,
            sdate: filterdate(dateRange[0], 0),
            edate: filterdate(dateRange[1], 1),
            limit: process.env.PAGELIMIT,
          }),
        }
      );

      if (response.status === 200) {
        const data = await response.json();
        setWithdrawHisLoader(false);
        setdLoader(false);
        setWithList(data.data.withdrawData);
        setWithPinSt(data.isWithPinSet);
        setTotalPage(data.data.totalPage);
      } else {
        const err = await response.json();
        if (err.message === "Unauthorized") {
          setIsLogout(true);
        }
      }
    } catch (err) {
      console.error("Withdraw list fetch error:", err);
    }
  };

  const handlePageClick = (event) => {
    getWithdrawHistory(event.selected);
  };

  const searchdata = () => {
    setWithdrawHisLoader(true);
    getWithdrawHistory(0);
  };

  useEffect(() => {
    if (props.getUsdtWithlist) {
      getWithdrawHistory(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.getUsdtWithlist]);

  return (
    <>
      {dLoader ? (
        <div className="preDataLoader h-300">
          <i className="fa fa-spin spinner-border"></i>
        </div>
      ) : (
        <>
          {/* ================= Filter Section ================= */}
          <div className="row">
            <div className="col-md-5 col-sm-5 col-xl-3">
              <div className="form-group">
                <label className="mb-1">
                  Date
                </label>
                <Flatpickr
                  className="form-control"
                  options={{ mode: "range" }}
                  value={dateRange}
                  dateFormat="Y-m-d"
                  onChange={(e) => setDateRange(e)}
                />
              </div>
            </div>

            <div className="col-md-4 col-sm-4 col-xl-2">
              <div className="form-group">
                <label className="mb-1">
                  Status
                </label>
                <select
                  className="form-control"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="">All</option>
                  <option value="0">Pending</option>
                  <option value="1">Approved</option>
                  <option value="2">Rejected</option>
                </select>
              </div>
            </div>

            <div className="col-md-2 col-sm-3 col-xl-2 mb-3">
              <button
                className="btn-dark-orange ser-btn"
                disabled={withdrawHisLoader}
                onClick={searchdata}
              >
                <i
                  className={
                    "p-1 " +
                    (withdrawHisLoader
                      ? "fa fa-spin spinner-border mx-1"
                      : "fa fa-search")
                  }
                ></i>{" "}
                Search
              </button>
            </div>
          </div>

          {/* ================= Table ================= */}
            <div className='table-box table-responsive'>
                <table className='table'>
                    <thead>
                        <tr>
                            <th className="text-left">Date</th>
                            <th><div className="w-maxcontent m-auto">Amount</div></th>
                            <th><div className="w-maxcontent m-auto">Fee</div></th>
                            <th><div className="w-maxcontent m-auto">Total Amount</div></th>
                            <th><div className="w-maxcontent m-auto">Address</div></th>
                            <th><div className="w-maxcontent m-auto">Hash</div></th>
                            <th><div className="w-maxcontent m-auto">Status</div></th>
                            <th><div className="w-maxcontent ml-auto">Action</div></th>
                        </tr>
                    </thead>
                    <tbody>
                    {withList.map((d, k) => (
                      <tr key={k}>
                        <td><div className="w-maxcontent">{dateconvert(d.date)}</div></td>
                        <td><div className='w-maxcontent m-auto'>{d.amount} USDT</div></td>
                        <td><div className='w-maxcontent m-auto'>{d.fee} USDT</div></td>
                        <td><div className='w-maxcontent m-auto'>{d.totalAmount} USDT</div></td>
                        <td>
                          <div className="w-maxcontent m-auto">
                            <Link
                              href={`${process.env.EXPURL}address/${d.address}`}
                              className="text-white"
                              target="_blank"
                            >
                                {d.address.substr(0, 5) +
                                  "....." +
                                  d.address.substr(-5)}
                             
                            </Link>
                          </div>
                        </td>
                        <td>
                          <div className="w-maxcontent m-auto">
                            {d.hash ? (
                              <Link
                                href={`${process.env.EXPURL}tx/${d.hash}`}
                                className="text-white"
                                target="_blank"
                              >
                                  {d.hash.substr(0, 5) +
                                    "....." +
                                    d.hash.substr(-5)}
                                
                              </Link>
                            ) : (
                              "-"
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="w-maxcontent m-auto">
                            <span
                              className={
                                "badge-custom badge-custom-" +
                                (d.status == 0
                                  ? "warning"
                                  : d.status == 1
                                  ? "success"
                                  : "danger")
                              }
                            >
                              {d.status == 0
                                ? "Pending"
                                : d.status == 1
                                ? "Approved"
                                : "Rejected"}
                            </span>
                          </div>
                        </td>

                        <td className="text-right">
                          {d.invoiceUrl ? (
                            <a
                              download={true}
                              href={`/invoices/withdraw/${d.invoiceUrl}`}
                            >
                              <span className="badge light badge-info">
                                <i className="fa fa-download"></i>
                              </span>
                            </a>
                          ) : (
                            ""
                          )}
                        </td>
                      </tr>
                    ))}
                    {withList.length <= 0 ?
                        <tr>
                            <td colSpan={8} className="col-md-12 pb-3 pt-3 text-center">
                                <NoDataFound text="Transaction History Not Found" subText="You don't have any withdraw history yet."/>
                            </td>
                        </tr>
                        : ''}
                  </tbody>
                
              </table>
            </div>

          {/* ================= Pagination ================= */}
          {withList.length > 0 && (
            <div className="col-xl-12 page-pagination">
            <ReactPaginate
              breakLabel="..."
              nextLabel=">"
              onPageChange={handlePageClick}
              pageRangeDisplayed={5}
              pageCount={totalPage}
              previousLabel="<"
              renderOnZeroPageCount={null}
              containerClassName="pagination"
              activeClassName="active"
            /></div>
          )}
        </>
      )}
    </>
  );
};

export default UsdtWithdrawHistory;
