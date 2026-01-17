
import { useEffect, useContext, useState } from "react"
import { dateconvert, getAuth, truncEmail } from "@/utils/comman"
import { ContextData } from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "../includes/NoDataFound";
import { EARNLIMIT } from "@/utils/constants"
const LpLiquidityList = (props) => {
	const { setIsLogout } = useContext(ContextData)
	const [vlpLoader, setVlpLoader] = useState(true)
	const [vlpList, setVlpList] = useState([])
	const [vlpTotalPage, setVlpTotalPage] = useState(0);
	const get_vlpearn_history = async (p) => {
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL + "get-earn-vlphistory", {
			method: 'POST',
			headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
			body: JSON.stringify({
				page: p,
				limit: EARNLIMIT
			})
		});
		if (response.status == 200) {
			response = await response.json()
			setVlpLoader(false)
			setVlpList(response.data.vlpData)
			setVlpTotalPage(response.data.totalPage)
		} else {
			response = await response.json()
			if (response.message == 'Unauthorized') {
				setIsLogout(true)
			}
		}
	}
	const handleVlpPageClick = (event) => {
		get_vlpearn_history(event.selected)
	};
	useEffect(() => {
		if (props.getVlpEarn) {
			get_vlpearn_history(0)
		}
	}, [props.getVlpEarn])
	return <>
		{vlpLoader ?
			<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
			: <>
				<div className='table-box table-responsive mt-4'>
					<table className='table'>
						<thead>
							<tr>
								<th><div className="text-uppercase mr-auto w-maxcontent">Date</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Type</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Reward (VLP)</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Level</div></th>
								<th><div className="text-uppercase ml-auto w-maxcontent">Email</div></th>
							</tr>
						</thead>
						<tbody>
							{vlpList.map((l, k) => {
								return <tr key={k}>
									<td>
										<div className="w-maxcontent mr-auto">{dateconvert(l.date)}</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">{l.type == 1 ? 'Self' : (l.type == 6 ? 'Farm Level' : 'Liquid Level')}</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">{l.amount} VLP</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">L{l.level}
										</div>
									</td>
									<td>
										<div className="w-maxcontent ml-auto">{truncEmail(l.email)}
										</div>
									</td>
								</tr>
							})}
							{vlpList.length <= 0 ?
								<tr>
									<td colSpan={5} className="text-center">
										<NoDataFound text="Liquidity History Not Found" subText="You don't have any liquidity history yet." />
									</td>
								</tr>
								: ''}
						</tbody>
					</table>
				</div>
				{vlpList.length > 0 && vlpTotalPage > 1 ?
					<div className="col-xl-12 page-pagination">
						<ReactPaginate
							breakLabel="..."
							nextLabel=">"
							onPageChange={handleVlpPageClick}
							pageRangeDisplayed={EARNLIMIT}
							pageCount={vlpTotalPage}
							previousLabel="<"
							renderOnZeroPageCount={null}
							containerClassName="pagination"
							activeClassName="active"
						/></div>
					: ''}</>}
	</>
}
export default LpLiquidityList