"use client";

import { useEffect, useContext, useState } from "react";
import { dateconvert, filterdate, getAuth } from "@/utils/comman";
import moment from "moment";
import { ContextData } from "@/context/authcontext";
import ReactPaginate from "react-paginate";
import Link from "next/link";
import NoDataFound from "@/components/includes/NoDataFound";
import { PAGELIMIT } from "@/utils/constants"

const IfvDepositHistory = ({ getIfvDeplist, startDate, endDate, filterStatus, isActive }) => {
  const { setIsLogout } = useContext(ContextData);

  const [dLoader, setdLoader] = useState(true);
  const [depositList, setDepositList] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);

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
            sdate: filterdate(moment(startDate, 'DD/MM/YYYY').toDate(), 0),
            edate: filterdate(moment(endDate, 'DD/MM/YYYY').toDate(), 1),
            limit: PAGELIMIT,
          }),
        }
      );

      const json = await response.json();

      if (response.status === 200) {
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
    setCurrentPage(event.selected);
    getDepositHistory(event.selected);
  };

  useEffect(() => {
    if (getIfvDeplist) {
      setCurrentPage(0);
      getDepositHistory(0);
    }
  }, [getIfvDeplist]);

  // Re-fetch when filters change (only if this component is active)
  useEffect(() => {
    if (!dLoader && isActive) {
      setCurrentPage(0);
      getDepositHistory(0);
    }
  }, [startDate, endDate, filterStatus]);

  return (
    <>
      {dLoader ? (
        <div className="preDataLoader h-300">
          <i className="fa fa-spin spinner-border"></i>
        </div>
      ) : (
        <>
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
                      <NoDataFound text="Transaction History Not Found" subText="You don't have any deposit history yet." />
                    </td>
                  </tr>
                  : ''}
              </tbody>
            </table>
          </div>

          {depositList.length > 0 && totalPage > 1 && (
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
                forcePage={currentPage}
              />
            </div>
          )}
        </>
      )}
    </>
  );
};

export default IfvDepositHistory;
