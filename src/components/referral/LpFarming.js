
import { useEffect,useContext, useState } from "react"
import { dateconvert,getAuth} from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';

const LpFarming = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [lpFarmLoader,setLpFarmLoader] = useState(true)
	const [lpFarmList,setLpFarmList] = useState([])
	const [lpFarmListTotalPage, setLpFarmListTotalPage] = useState(0);  
	const get_lpfarming_reward_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-lpfarm-history", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setLpFarmLoader(false)
			setLpFarmList(response.data.earnData)
			setLpFarmListTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleHoldVlpPageClick = (event) => {
		get_lpfarming_reward_history(event.selected)
	}
	useEffect(()=>{
		if(props.lpFarming){
			get_lpfarming_reward_history(0)
		}
	},[props.lpFarming])
    return <>
	{lpFarmLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
			<div className="table-responsive">
				<table className="table display mb-0 cus-tbl  card-table">
					{lpFarmList.length > 0 ?
						<tbody>
							{lpFarmList.map((i,k)=>{
								return <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Date</span>
											<div className="tblrowdate"><b><i className="far fa-calendar me-2" aria-hidden="true"></i>{dateconvert(i.date)}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Staked LP</span>
											<div className="pt-1 w-maxcontent">{i.lpAmount} LP</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Earn (INR)</span>
											<div className="d-flex align-items-center pt-1">
												<div className="project-media">
													<img src={"/assets/images/INR.png"} alt="" className="w-25px h-25px"/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 font-w50">{i.amount} INR</h5>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Farm</span>
											<div className="pt-1 w-maxcontent">{i.farmname}</div>
										</div>
									</td>
							</tr>
							})}
						</tbody>
					: ''}
					{lpFarmList.length <= 0 ?
						<><thead>
						<tr className="text-center">
							<th>Date</th>
							<th>Staked LP</th>
							<th>Earn (INR)</th>
							<th>Farm</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td colSpan={4} className="col-md-12 pb-3 pt-3 text-center">
								<img src="/assets/images/nodata.png" className="nodataimg"/>
								<p><b className=" ">History Not Found</b></p>
							</td>
						</tr>
					</tbody></>
					:''}
				</table>
			</div>
		{lpFarmList.length > 0 ? 
		<div className="col-xl-12 page-pagination">
					<ReactPaginate
						breakLabel="..."
						nextLabel=">"
						onPageChange={handleHoldVlpPageClick}
						pageRangeDisplayed={process.env.EARNLIMIT}
						pageCount={lpFarmListTotalPage}
						previousLabel="<"
						renderOnZeroPageCount={null}
						containerClassName="pagination"
						activeClassName="active"
						/></div>
				:''}</>}
    </>
 }
 export default LpFarming