
import { useEffect, useContext, useState } from "react"
import { dateconvert, getAuth } from "@/utils/comman"
import { ContextData } from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "../includes/NoDataFound";
import { EARNLIMIT } from "@/utils/constants"
const LpFarming = (props) => {
	const { setIsLogout } = useContext(ContextData)
	const [lpFarmLoader, setLpFarmLoader] = useState(true)
	const [lpFarmList, setLpFarmList] = useState([])
	const [lpFarmListTotalPage, setLpFarmListTotalPage] = useState(0);
	const get_lpfarming_reward_history = async (p) => {
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL + "get-lpfarm-history", {
			method: 'POST',
			headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
			body: JSON.stringify({
				page: p,
				limit: EARNLIMIT
			})
		});
		if (response.status == 200) {
			response = await response.json()
			setLpFarmLoader(false)
			setLpFarmList(response.data.earnData)
			setLpFarmListTotalPage(response.data.totalPage)
		} else {
			response = await response.json()
			if (response.message == 'Unauthorized') {
				setIsLogout(true)
			}
		}
	}
	const handleHoldVlpPageClick = (event) => {
		get_lpfarming_reward_history(event.selected)
	}
	useEffect(() => {
		if (props.lpFarming) {
			get_lpfarming_reward_history(0)
		}
	}, [props.lpFarming])
	return <>
		{lpFarmLoader ?
			<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
			: <>
				<div className='table-box table-responsive mt-4'>
					<table className='table'>
						<thead>
							<tr>
								<th><div className="text-uppercase mr-auto w-maxcontent">Date</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Staked LP</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Earn (INR)</div></th>
								<th><div className="text-uppercase ml-auto w-maxcontent">Farm</div></th>
							</tr>
						</thead>
						<tbody>
							{lpFarmList.map((i, k) => {
								return <tr key={k}>
									<td>
										<div className="w-maxcontent mr-auto">{dateconvert(i.date)}</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">{i.lpAmount} LP
										</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto d-flex">
											<p className='table-rupees-icon mb-0'>₹</p> {i.amount} INR
										</div>
									</td>
									<td>
										<div className="w-maxcontent ml-auto">{i.farmname}</div>
									</td>
								</tr>
							})}
							{lpFarmList.length <= 0 ?
								<tr>
									<td colSpan={4} className="col-md-12 pb-3 pt-3 text-center">
										<NoDataFound text="LP Farming History Not Found" subText="You don't have any LP farming history yet." />
									</td>
								</tr>
								: ''}
						</tbody>
					</table>
				</div>
				{lpFarmList.length > 0 && lpFarmListTotalPage > 1 ?
					<div className="col-xl-12 page-pagination">
						<ReactPaginate
							breakLabel="..."
							nextLabel=">"
							onPageChange={handleHoldVlpPageClick}
							pageRangeDisplayed={EARNLIMIT}
							pageCount={lpFarmListTotalPage}
							previousLabel="<"
							renderOnZeroPageCount={null}
							containerClassName="pagination"
							activeClassName="active"
						/></div>
					: ''}</>}
	</>
}
export default LpFarming