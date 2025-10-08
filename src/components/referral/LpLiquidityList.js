
import { useEffect,useContext, useState } from "react"
import { dateconvert,getAuth,truncEmail } from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';

const LpLiquidityList = (props) =>{
	const {setIsLogout} = useContext(ContextData)
	const [vlpLoader,setVlpLoader] = useState(true)
	const [vlpList,setVlpList] = useState([])
	const [vlpTotalPage, setVlpTotalPage] = useState(0);  
	const get_vlpearn_history = async(p) =>{
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-earn-vlphistory", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		body:JSON.stringify({
			page:p,
			limit:process.env.EARNLIMIT
		})
		});
		if(response.status == 200){
			response = await response.json()
			setVlpLoader(false)
			setVlpList(response.data.vlpData)
			setVlpTotalPage(response.data.totalPage)
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
	const handleVlpPageClick = (event) => {
		get_vlpearn_history(event.selected)
	};
	useEffect(()=>{
       if(props.getVlpEarn){
		   get_vlpearn_history(0)
	   }
	},[props.getVlpEarn])
    return <>
	{vlpLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
        <div className="earbox">
			<div className="table-responsive">
				<table className="table display mb-0 cus-tbl  card-table">
					{vlpList?.length > 0 ?
						<tbody>
							{vlpList.map((l,k)=>{
								return <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Date</span>
											<div className="tblrowdate"><b><i className="far fa-calendar me-2" aria-hidden="true"></i>{dateconvert(l.date)}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Type</span>
											<div className="mt-1">{l.type == 1 ? 'Self' : (l.type == 6 ? 'Farm Level' : 'Liquid Level')}</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Reward (VLP)</span>
											<div className="text-primary mt-1"><b>{l.amount} VLP</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Level</span>
											<div className="text-cyan mt-1"><b>L{l.level}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span className="earboxhead">Email</span>
											<div className="mt-1"><b>{truncEmail(l.email)}</b></div>
										</div>
									</td>
							</tr>
							})}
						</tbody>
					: ''}
					{vlpList.length <= 0 ?
						<><thead>
						<tr className="text-center">
							<th>Date</th>
							<th>Type</th>
							<th>Reward (VLP)</th>
							<th>Level</th>
							<th>Email</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td colSpan={5} className="col-md-12 pb-3 pt-3 text-center">
								<img src="/assets/images/nodata.png" className="nodataimg"/>
								<p><b className=" ">History Not Found</b></p>
							</td>
						</tr>
					</tbody></>
					:''}
				</table>
			</div>
		</div>
		{vlpList.length > 0 ? 
		<div className="col-xl-12 page-pagination">
				<ReactPaginate
					breakLabel="..."
			nextLabel=">"
			onPageChange={handleVlpPageClick}
			pageRangeDisplayed={process.env.EARNLIMIT}
			pageCount={vlpTotalPage}
			previousLabel="<"
			renderOnZeroPageCount={null}
			containerClassName="pagination"
			activeClassName="active"
				/></div>
			:''}</>}
    </>
 }
 export default LpLiquidityList