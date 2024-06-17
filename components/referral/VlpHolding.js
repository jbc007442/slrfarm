
import { useEffect,useContext, useState } from "react"
import { dateconvert,getAuth} from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';

const VlpHolding = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [holdVlpLoader,setHoldVlpLoader] = useState(true)
	const [holdVlpList,setHoldVlpList] = useState([])
	const [holdVlpTotalPage, setHoldVlpTotalPage] = useState(0);  
	const get_hold_vlp_reward_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-from-holdvlp", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setHoldVlpLoader(false)
			setHoldVlpList(response.data.earnData)
			setHoldVlpTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleHoldVlpPageClick = (event) => {
		get_hold_vlp_reward_history(event.selected)
	}
	useEffect(()=>{
		if(props.getHoldVlp){
			get_hold_vlp_reward_history(0)
		}
	},[props.getHoldVlp])
    return <>
	{holdVlpLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
        <div className="earbox">
			<div className="table-responsive">
				<table className="table display mb-0 cus-tbl  card-table">
					{holdVlpList.length > 0 ?
						<tbody>
							{holdVlpList.map((i,k)=>{
								return <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Date</span>
											<div className="text-dark">{dateconvert(i.date)}</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Balance (VLP)</span>
											<div className="text-dark w-maxcontent">{i.balance} VLP</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Earn (INR)</span>
											<div className="d-flex align-items-center">
												<div className="project-media">
													<img src={"/assets/user/images/INR.png"} alt="" className="w-25px h-25px"/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 font-w50 text-black">{i.amount} INR</h5>
												</div>
											</div>
										</div>
									</td>
							</tr>
							})}
						</tbody>
					: ''}
					{holdVlpList.length <= 0 ?
						<><thead>
						<tr className="text-center">
							<th>Date</th>
							<th>Balance (VLP)</th>
							<th>Earn (INR)</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td colSpan={3} className="col-md-12 pb-3 pt-3 text-center">
								<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
								<p><b className="text-black">History Not Found</b></p>
							</td>
						</tr>
					</tbody></>
					:''}
				</table>
			</div>
		</div>
		{holdVlpList.length > 0 ? 
					<ReactPaginate
						breakLabel="..."
						nextLabel=">"
						onPageChange={handleHoldVlpPageClick}
						pageRangeDisplayed={process.env.EARNLIMIT}
						pageCount={holdVlpTotalPage}
						previousLabel="<"
						renderOnZeroPageCount={null}
						containerClassName="float-end mt-4 pagination pagination-sm pagination-gutter pagination-primary"
						pageClassName="page-item"
						pageLinkClassName="page-link"
						previousLinkClassName="page-link"
						nextLinkClassName="page-link"
						activeClassName="active"
						previousClassName="page-item page-indicator"
						nextClassName="page-item page-indicator"
						/>
				:''}</>}
    </>
 }
 export default VlpHolding