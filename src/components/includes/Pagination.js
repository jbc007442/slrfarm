'use client'
import ReactPaginate from 'react-paginate';

export function Pagination(props) {
  return (
    <div className="col-xl-12 page-pagination">
                    <ReactPaginate
                        breakLabel="..."
                        nextLabel=">"
                        onPageChange={props.handlePageClick}
                        pageRangeDisplayed={process.env.PAGELIMIT}
                        pageCount={props.totalPage}
                        previousLabel="<"
                        renderOnZeroPageCount={null}
                        containerClassName="pagination "
                        activeClassName="active"
                        /></div>
  );
}