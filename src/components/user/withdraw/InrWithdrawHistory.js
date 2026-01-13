"use client";

import { useEffect, useContext, useState } from "react";
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import moment from "moment";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import { ContextData } from "@/context/authcontext";
import ReactPaginate from "react-paginate";
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"
const InrWithdrawHistory = (props) => {
  const { setIsLogout } = useContext(ContextData);

  const [dLoader, setdLoader] = useState(true);
  const [withList, setWithList] = useState([]);
  const [withdrawHisLoader, setWithdrawHisLoader] = useState(false);
  const [totalPage, setTotalPage] = useState(0);
  const [status, setStatus] = useState("");

  let sdate = new Date(moment().subtract(1, "year"));
  let edate = new Date();

  const [dateRange, setDateRange] = useState([sdate, edate]);

  // -------- API FUNCTION ----------
  const getWithdrawHistory = async (page = 0) => {
    try {
      let authTkn = getAuth();

      const response = await fetch(
        process.env.API_URL + "inr-withdraw-list",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            Authentication: "Bearer " + authTkn,
          },
          body: JSON.stringify({
            page,
            status,
            sdate: filterdate(dateRange[0], 0),
            edate: filterdate(dateRange[1], 1),
            limit: PAGELIMIT,
          }),
        }
      );

      if (response.status === 200) {
        const res = await response.json();
        setWithdrawHisLoader(false);
        setdLoader(false);
        setWithList(res.data.withdrawData || []);
        setTotalPage(res.data.totalPage || 0);
      } else {
        const res = await response.json();
        if (res.message === "Unauthorized") {
          setIsLogout(true);
        }
      }
    } catch (err) {
      console.error("API Error:", err);
      setWithdrawHisLoader(false);
    }
  };

  // -------- PAGINATION ----------
  const handlePageClick = (event) => {
    getWithdrawHistory(event.selected);
  };

  // -------- SEARCH ----------
  const searchdata = () => {
    setWithdrawHisLoader(true);
    getWithdrawHistory(0);
  };

  // -------- ON LOAD ----------
  useEffect(() => {
    if (props.getInrWithlist) {
      getWithdrawHistory(0);
    }
  }, [props.getInrWithlist]);

  return (
    <>
      {dLoader ? (
        <div className="preDataLoader h-300">
          <i className="fa fa-spin spinner-border"></i>
        </div>
      ) : (
        <>
          <div className="row">
            <div className="col-md-5 col-sm-5 col-xl-3  mb-2 ">
              <div className="form-group">
                <label className="mb-1">Date</label>
                <div>
                  <Flatpickr className="form-control" options={{ mode: "range", dateFormat: "Y-m-d" }} value={dateRange} onClose={(selectedDates) => { if (selectedDates.length === 2) setDateRange(selectedDates) }} />
                </div>
              </div>
            </div>

            <div className="col-md-4 col-sm-4 col-xl-2  mb-2">
              <div className="form-group">
                <label className="mb-1">Status</label>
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

            <div className="col-md-2 col-md-3 col-sm-3 col-xl-2 mb-3">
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
                ></i>
                Search
              </button>
            </div>
          </div>

          <div className='table-box table-responsive'>
            <table className='table'>
              <thead>
                <tr>
                  <th className="text-left">Date</th>
                  <th><div className="w-maxcontent m-auto">Amount</div></th>
                  <th><div className="w-maxcontent m-auto">Fees</div></th>
                  <th><div className="w-maxcontent m-auto">Total Amount</div></th>
                  <th><div className="w-maxcontent m-auto">Remark</div></th>
                  <th><div className="w-maxcontent m-auto">System Remark</div></th>
                  <th><div className="w-maxcontent m-auto">Status</div></th>
                  <th><div className="w-maxcontent ml-auto">Action</div></th>
                </tr>
              </thead>
              <tbody>
                {withList.map((d, k) => (
                  <tr key={k}>
                    <td>{dateconvert(d.date)}</td>
                    <td><div className='w-maxcontent m-auto'>₹{d.amount}</div></td>
                    <td><div className='w-maxcontent m-auto'>₹{d.fees}</div></td>
                    <td><div className='w-maxcontent m-auto'>₹{d.amountWithFee}</div></td>
                    <td><div className='w-maxcontent m-auto'> {d.remark}</div></td>
                    <td><div className='w-maxcontent m-auto'> {d.systemRemark}</div></td>
                    <td><div className="w-maxcontent m-auto">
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
                    <td colSpan={7} className="col-md-12 pb-3 pt-3 text-center">
                      <NoDataFound text="Transaction History Not Found" subText="You don't have any withdraw history yet." />
                    </td>
                  </tr>
                  : ''}
              </tbody>
            </table>
          </div>

          {withList.length > 0 ? (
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
          ) : (
            ""
          )}
        </>
      )}
    </>
  );
};

export default InrWithdrawHistory;
