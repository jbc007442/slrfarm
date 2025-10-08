
import { useEffect,useContext, useState } from "react"
import { dateconvert,getAuth} from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';

const IfvHolding = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [ifvLoader,setIfvLoader] = useState(true)
	const [ifvList,setIfvList] = useState([])
	const [ifvTotalPage, setIfvTotalPage] = useState(0);  
	const get_hold_ifv_reward_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-from-holdifv", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setIfvLoader(false)
			setIfvList(response.data.earnData)
			setIfvTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleIfvPageClick = (event) => {
		get_hold_ifv_reward_history(event.selected)
	};
	useEffect(()=>{
	
       if(props.getHoldIfv){
		get_hold_ifv_reward_history(0)
	   }
	},[props.getHoldIfv])
    return <>
	{ifvLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
        <div className="earbox">
			<div className="table-responsive">
				<table className="table display mb-0 cus-tbl  card-table">
					{ifvList?.length > 0 ?
						<tbody>
							{ifvList.map((i,k)=>{
								return <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Date</span>
											<div className="tblrowdate"><b><i className="far fa-calendar me-2" aria-hidden="true"></i>{dateconvert(i.date)}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Balance (IFV)</span>
											<div className="pt-1">{i.balance} IFV</div>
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
													<h5 className="mb-0 pt-1 font-w50  ">{i.amount} INR</h5>
												</div>
											</div>
										</div>
									</td>
								</tr>
							})}
						</tbody>
					: ''}
					
					{ifvList.length <= 0 ?
						<><thead>
						<tr className="text-center">
							<th>Date</th>
							<th>Balance (IFV)</th>
							<th>Earn (INR)</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td colSpan={3} className="col-md-12 pb-3 pt-3 text-center">
								<img src="/assets/images/nodata.png" className="nodataimg"/>
								<p><b className=" ">History Not Found</b></p>
							</td>
						</tr>
					</tbody></>
					:''}
				</table>
			</div>
		</div>
		{ifvList.length > 0 ? 
		<div className="col-xl-12 page-pagination">
					<ReactPaginate
						breakLabel="..."
						nextLabel=">"
						onPageChange={handleIfvPageClick}
						pageRangeDisplayed={process.env.EARNLIMIT}
						pageCount={ifvTotalPage}
						previousLabel="<"
						renderOnZeroPageCount={null}
						containerClassName="pagination"
						activeClassName="active"
						/></div>
				:''}</>}
    </>
 }
 export default IfvHolding