
import { useEffect, useContext, useState } from "react"
import { dateconvert, getAuth, truncEmail } from "@/utils/comman"
import { ContextData } from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "../includes/NoDataFound";
import { EARNLIMIT } from "@/utils/constants"
const FarmActivationList = (props) => {
	const { setIsLogout } = useContext(ContextData)
	const [earnInrLoader, setEarnInrLoader] = useState(true)
	const [earnInrList, setEarnInrList] = useState([])
	const [earnInrTotalPage, setEarnInrTotalPage] = useState(0);
	const get_earninr_history = async (p) => {
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL + "get-earn-from-farmactive-downline", {
			method: 'POST',
			headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
			body: JSON.stringify({
				page: p,
				limit: EARNLIMIT
			})
		});
		if (response.status == 200) {
			response = await response.json()
			setEarnInrLoader(false)
			setEarnInrList(response.data.earnData)
			setEarnInrTotalPage(response.data.totalPage)
		} else {
			response = await response.json()
			if (response.message == 'Unauthorized') {
				setIsLogout(true)
			}
		}
	}
	const handleEarnInrPageClick = (event) => {
		get_earninr_history(event.selected)
	};
	useEffect(() => {
		if (props.getEarnInr) {
			get_earninr_history(0)
		}
	}, [props.getEarnInr])
	return <>
		{earnInrLoader ?
			<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
			: <>
				<div className='table-box table-responsive mt-4'>
					<table className='table'>
						<thead>
							<tr>
								<th><div className="text-uppercase mr-auto w-maxcontent">Date</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Farm Name</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Earn (INR)</div></th>
								<th><div className="text-uppercase m-auto w-maxcontent">Level</div></th>
								<th><div className="text-uppercase ml-auto w-maxcontent">Email</div></th>
							</tr>
						</thead>
						<tbody>
							{earnInrList.map((i, k) => {
								return <tr key={k}>
									<td>
										<div className="w-maxcontent mr-auto">{dateconvert(i.date)}</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">{i.farmName}</div>
									</td>
									<td>
										<div className='d-flex w-maxcontent m-auto'>
											<p className='table-rupees-icon mb-0'>₹</p> {i.amount} INR
										</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">L{i.level}
										</div>
									</td>
									<td>
										<div className="w-maxcontent ml-auto">{truncEmail(i.email)}
										</div>
									</td>
								</tr>
							})}
							{earnInrList.length <= 0 ?
								<tr>
									<td colSpan={5} className="text-center">
										<NoDataFound text="Farm Activation History Not Found" subText="You don't have any farm activation history yet." />
									</td>
								</tr>
								: ''}
						</tbody>

					</table>
				</div>
				{earnInrList.length > 0 && earnInrTotalPage > 1 ?
					<div className="col-xl-12 page-pagination">
						<ReactPaginate
							breakLabel="..."
							nextLabel=">"
							onPageChange={handleEarnInrPageClick}
							pageRangeDisplayed={EARNLIMIT}
							pageCount={earnInrTotalPage}
							previousLabel="<"
							renderOnZeroPageCount={null}
							containerClassName="pagination"
							activeClassName="active"
						/></div>
					: ''}</>}
	</>
}
export default FarmActivationList