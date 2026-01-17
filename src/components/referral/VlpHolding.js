
import { useEffect, useContext, useState } from "react"
import { dateconvert, getAuth } from "@/utils/comman"
import { ContextData } from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "../includes/NoDataFound";
import { EARNLIMIT } from "@/utils/constants"
const VlpHolding = (props) => {
	const { setIsLogout } = useContext(ContextData)
	const [holdVlpLoader, setHoldVlpLoader] = useState(true)
	const [holdVlpList, setHoldVlpList] = useState([])
	const [holdVlpTotalPage, setHoldVlpTotalPage] = useState(0);
	const get_hold_vlp_reward_history = async (p) => {
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL + "get-earn-from-holdvlp", {
			method: 'POST',
			headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
			body: JSON.stringify({
				page: p,
				limit: EARNLIMIT
			})
		});
		if (response.status == 200) {
			response = await response.json()
			setHoldVlpLoader(false)
			setHoldVlpList(response.data.earnData)
			setHoldVlpTotalPage(response.data.totalPage)
		} else {
			response = await response.json()
			if (response.message == 'Unauthorized') {
				setIsLogout(true)
			}
		}
	}
	const handleHoldVlpPageClick = (event) => {
		get_hold_vlp_reward_history(event.selected)
	}
	useEffect(() => {
		if (props.getHoldVlp) {
			get_hold_vlp_reward_history(0)
		}
	}, [props.getHoldVlp])
	return <>
		{holdVlpLoader ?
			<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
			: <>
				<div className='table-box table-responsive mt-4'>
					<table className='table'>
						<thead>
							<tr>
								<th><div className="text-uppercase mr-auto w-maxcontent">Date</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Balance (VLP)</div></th>
								<th><div className="text-uppercase ml-auto w-maxcontent">Earn (INR)</div></th>
							</tr>
						</thead>
						<tbody>
							{holdVlpList.map((i, k) => {
								return <tr key={k}>
									<td>
										<div className="w-maxcontent mr-auto">{dateconvert(i.date)}
										</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">{i.balance} VLP
										</div>
									</td>
									<td>
										<div className='d-flex w-maxcontent ml-auto'>
											<p className='table-rupees-icon mb-0'>₹</p> {i.amount} INR
										</div>
									</td>
								</tr>
							})}
							{holdVlpList.length <= 0 ?
								<tr>
									<td colSpan={3} className="col-md-12 text-center">
										<NoDataFound text="VLP Holding History Not Found" subText="You don't have any VLP holding history yet." />
									</td>
								</tr>
								: ''}
						</tbody>
					</table>
				</div>
				{holdVlpList.length > 0 && holdVlpTotalPage > 1 ?
					<div className="col-xl-12 page-pagination">
						<ReactPaginate
							breakLabel="..."
							nextLabel=">"
							onPageChange={handleHoldVlpPageClick}
							pageRangeDisplayed={EARNLIMIT}
							pageCount={holdVlpTotalPage}
							previousLabel="<"
							renderOnZeroPageCount={null}
							containerClassName="pagination"
							activeClassName="active"
						/></div>
					: ''}</>}
	</>
}
export default VlpHolding