
import { useEffect,useContext, useState } from "react"
import { dateconvert,getAuth,truncEmail } from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';

const FarmActivationList = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [earnInrLoader,setEarnInrLoader] = useState(true)
	const [earnInrList,setEarnInrList] = useState([])
	const [earnInrTotalPage, setEarnInrTotalPage] = useState(0);  
	const get_earninr_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-from-farmactive-downline", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setEarnInrLoader(false)
			setEarnInrList(response.data.earnData)
			setEarnInrTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleEarnInrPageClick = (event) => {
		get_earninr_history(event.selected)
	};
	useEffect(()=>{
       if(props.getEarnInr){
		get_earninr_history(0)
	   }
	},[props.getEarnInr])
    return <>
	{earnInrLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
        <div className="earbox">
			<div className="table-responsive">
				<table className="table display mb-0 cus-tbl  card-table">
					{earnInrList?.length > 0 ?
						<tbody>
							{earnInrList.map((i,k)=>{
								return <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Date</span>
											<div className="text-dark">{dateconvert(i.date)}</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Farm Name</span>
											<div className="text-dark">{i.farmName}</div>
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
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Level</span>
											<div className="text-cyan"><b>L{i.level}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Email</span>
											<div className="text-dark"><b>{truncEmail(i.email)}</b></div>
										</div>
									</td>
								</tr>
							})}
						</tbody>
					: ''}
					
					{earnInrList.length <= 0 ?
						<><thead>
						<tr className="text-center">
							<th>Date</th>
							<th>Farm Name</th>
							<th>Earn (INR)</th>
							<th>Level</th>
							<th>Email</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td colSpan={5} className="col-md-12 pb-3 pt-3 text-center">
								<img src="/assets/user/images/nodata.jpg" className="nodataimg"/>
								<p><b className="text-black">History Not Found</b></p>
							</td>
						</tr>
					</tbody></>
					:''}
				</table>
			</div>
		</div>
		{earnInrList.length > 0 ? 
					<ReactPaginate
						breakLabel="..."
						nextLabel=">"
						onPageChange={handleEarnInrPageClick}
						pageRangeDisplayed={process.env.EARNLIMIT}
						pageCount={earnInrTotalPage}
						previousLabel="<"
						renderOnZeroPageCount={null}
						containerClassName="float-end pagination mt-4 pagination-sm pagination-gutter pagination-primary"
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
 export default FarmActivationList