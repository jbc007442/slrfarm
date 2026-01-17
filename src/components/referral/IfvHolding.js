
import { useEffect, useContext, useState } from "react"
import { dateconvert, getAuth } from "@/utils/comman"
import { ContextData } from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "../includes/NoDataFound";
import { EARNLIMIT } from "@/utils/constants"
const IfvHolding = (props) => {
	const { setIsLogout } = useContext(ContextData)
	const [ifvLoader, setIfvLoader] = useState(true)
	const [ifvList, setIfvList] = useState([])
	const [ifvTotalPage, setIfvTotalPage] = useState(0);
	const get_hold_ifv_reward_history = async (p) => {
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL + "get-earn-from-holdifv", {
			method: 'POST',
			headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
			body: JSON.stringify({
				page: p,
				limit: EARNLIMIT
			})
		});
		if (response.status == 200) {
			response = await response.json()
			setIfvLoader(false)
			setIfvList(response.data.earnData)
			setIfvTotalPage(response.data.totalPage)
		} else {
			response = await response.json()
			if (response.message == 'Unauthorized') {
				setIsLogout(true)
			}
		}
	}
	const handleIfvPageClick = (event) => {
		get_hold_ifv_reward_history(event.selected)
	};
	useEffect(() => {

		if (props.getHoldIfv) {
			get_hold_ifv_reward_history(0)
		}
	}, [props.getHoldIfv])
	return <>
		{ifvLoader ?
			<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
			: <>
				<div className='table-box table-responsive mt-4'>
					<table className='table'>
						<thead>
							<tr>
								<th><div className="text-uppercase mr-auto w-maxcontent">Date</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Balance (IFV)</div></th>
								<th><div className="text-uppercase ml-auto w-maxcontent">Earn (INR)</div></th>
							</tr>
						</thead>
						<tbody>
							{ifvList.map((i, k) => {
								return <tr key={k}>
									<td>
										<div className="w-maxcontent mr-auto">{dateconvert(i.date)}
										</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">{i.balance} IFV
										</div>
									</td>
									<td>
										<div className="w-maxcontent ml-auto d-flex">
											<p className='table-rupees-icon mb-0'>₹</p> {i.amount} INR
										</div>
									</td>
								</tr>
							})}
							{ifvList.length <= 0 ?
								<tr>
									<td colSpan={3} className="col-md-12 text-center">
										<NoDataFound text="IFV Holding History Not Found" subText="You don't have any IFV holding history yet." />
									</td>
								</tr>
								: ''}
						</tbody>
					</table>
				</div>
				{ifvList.length > 0 && ifvTotalPage > 1 ?
					<div className="col-xl-12 page-pagination">
						<ReactPaginate
							breakLabel="..."
							nextLabel=">"
							onPageChange={handleIfvPageClick}
							pageRangeDisplayed={EARNLIMIT}
							pageCount={ifvTotalPage}
							previousLabel="<"
							renderOnZeroPageCount={null}
							containerClassName="pagination"
							activeClassName="active"
						/></div>
					: ''}</>}
	</>
}
export default IfvHolding