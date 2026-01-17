"use client";

import { useEffect, useContext, useState } from "react";
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import moment from "moment";
import { ContextData } from "@/context/authcontext";
import ReactPaginate from "react-paginate";
import Link from "next/link";
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"

const UsdtWithdrawHistory = (props) => {
  const { setIsLogout } = useContext(ContextData);
  const [dLoader, setdLoader] = useState(true);
  const [withList, setWithList] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);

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
            status: props.filterStatus,
            sdate: filterdate(moment(props.startDate, 'DD/MM/YYYY').toDate(), 0),
            edate: filterdate(moment(props.endDate, 'DD/MM/YYYY').toDate(), 1),
            limit: PAGELIMIT,
          }),
        }
      );

      if (response.status === 200) {
        const data = await response.json();
        setdLoader(false);
        setWithList(data.data.withdrawData);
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
    setCurrentPage(event.selected);
    getWithdrawHistory(event.selected);
  };

  useEffect(() => {
    if (props.getUsdtWithlist) {
      setCurrentPage(0);
      getWithdrawHistory(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.getUsdtWithlist]);

  // Re-fetch when filters change (only if this component is active)
  useEffect(() => {
    if (!dLoader && props.isActive) {
      setCurrentPage(0);
      getWithdrawHistory(0);
    }
  }, [props.startDate, props.endDate, props.filterStatus]);

  return (
    <>
      {dLoader ? (
        <div className="preDataLoader h-300">
          <i className="fa fa-spin spinner-border"></i>
        </div>
      ) : (
        <>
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

                    <td>
                      <div className="w-maxcontent ml-auto">
                        {d.invoiceUrl ? (
                          <a
                            download={true}
                            href={`/invoices/withdraw/${d.invoiceUrl}`}
                          >
                            <span className="btn-download"><i className="fa fa-download"></i></span>
                          </a>
                        ) : (
                          ""
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {withList.length <= 0 ?
                  <tr>
                    <td colSpan={8} className="col-md-12 pb-3 pt-3 text-center">
                      <NoDataFound text="Transaction History Not Found" subText="You don't have any withdraw history yet." />
                    </td>
                  </tr>
                  : ''}
              </tbody>

            </table>
          </div>

          {/* ================= Pagination ================= */}
          {withList.length > 0 && totalPage > 1 && (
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
                forcePage={currentPage}
              /></div>
          )}
        </>
      )}
    </>
  );
};

export default UsdtWithdrawHistory;
