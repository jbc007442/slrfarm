"use client";

import { useEffect, useContext, useState } from "react";
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import moment from "moment";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import { ContextData } from "@/context/authcontext";
import ReactPaginate from "react-paginate";
import Link from "next/link";
import NoDataFound from "@/components/includes/NoDataFound";
import {PAGELIMIT} from "@/utils/constants"
const IfvDepositHistory = ({ getIfvDeplist }) => {
  const { setIsLogout } = useContext(ContextData);

  const [dLoader, setdLoader] = useState(true);
  const [depositList, setDepositList] = useState([]);
  const [depositLoader, setDepositLoader] = useState(false);
  const [totalPage, setTotalPage] = useState(0);

  const sdate = new Date(moment().subtract(1, "year"));
  const edate = new Date();
  const [dateRange, setDateRange] = useState([sdate, edate]);

  const getDepositHistory = async (page) => {
    try {
      const authTkn = getAuth();

      const response = await fetch(
        `${process.env.API_URL}deposit-history`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authentication: "Bearer " + authTkn,
          },
          body: JSON.stringify({
            page,
            type: "0",
            sdate: filterdate(dateRange[0], 0),
            edate: filterdate(dateRange[1], 1),
            limit:  PAGELIMIT,
          }),
        }
      );

      const json = await response.json();

      if (response.status === 200) {
        setDepositLoader(false);
        setDepositList(json.data?.depositData || []);
        setTotalPage(json.data.totalPage);
        setdLoader(false);
      } else {
        if (json.message === "Unauthorized") {
          setIsLogout(true);
        }
      }
    } catch (error) {
      console.error("Deposit Error:", error);
    }
  };

  const handlePageClick = (event) => {
    getDepositHistory(event.selected);
  };

  const searchdata = () => {
    setDepositLoader(true);
    getDepositHistory(0);
  };

  useEffect(() => {
    if (getIfvDeplist) {
      getDepositHistory(0);
    }
  }, [getIfvDeplist]);

  return (
    <>
      {dLoader ? (
        <div className="preDataLoader h-300">
          <i className="fa fa-spin spinner-border"></i>
        </div>
      ) : (
        <>
          <div className="row">
            <div className="col-md-3">
              <div className="form-group">
                <label className="mb-1">
                  <strong>Date</strong>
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

            <div className="col-md-2 mb-3">
              <button
                className="btn-dark-orange ser-btn"
                disabled={depositLoader}
                onClick={searchdata}
              >
                <i
                  className={
                    "p-1 " +
                    (depositLoader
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
                        <th><div className="w-maxcontent m-auto">Address</div></th>
                        <th><div className="w-maxcontent ml-auto">Hash</div></th>
                      </tr>
                    </thead>
                    <tbody>
                    {depositList.map((d, k) => (
                      <tr key={k}>
                        <td>
                          <div className="w-maxcontent">{dateconvert(d.date)}</div>
                        </td>
                        <td>
                          <div className="w-maxcontent m-auto">{d.amount} IFV</div>
                        </td>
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
                          <div className="w-maxcontent ml-auto">
                            <Link
                              href={`${process.env.EXPURL}tx/${d.hash}`}
                              className="text-white"
                              target="_blank"
                            >
                                {d.hash.substr(0, 5) +
                                  "....." +
                                  d.hash.substr(-5)}
                              
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {depositList.length <= 0 ?
                        <tr>
                            <td colSpan={4} className="col-md-12 text-center">
                                <NoDataFound text="Transaction History Not Found" subText="You don't have any deposit history yet."/>
                            </td>
                        </tr>
                        : ''}
                  </tbody>
              </table>
            </div>

          {depositList.length > 0 && (
            <div className="col-xl-12 page-pagination">
            <ReactPaginate
              breakLabel="..."
              nextLabel=">"
              onPageChange={handlePageClick}
              pageRangeDisplayed={3}
              pageCount={totalPage}
              previousLabel="<"
              renderOnZeroPageCount={null}
              containerClassName="pagination"
              activeClassName="active"
            />
            </div>
          )}
        </>
      )}
    </>
  );
};

export default IfvDepositHistory;
