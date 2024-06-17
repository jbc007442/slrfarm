
import { useEffect,useContext, useState } from "react"
import { dateconvert,getAuth, truncEmail} from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';

const SwappingList = (props) =>{
	const {setPageLoader,setIsLogout} = useContext(ContextData)
	const [swapLoader,setSwapLoader] = useState(true)
        const [swapList,setSwapList] = useState([])
        const [swapPage, setSwapPage] = useState(0);  
        const [swapTotalPage, setSwapTotalPage] = useState(0);  
        const get_swapearn_history = async() =>{
            let authTkn = getAuth()
            let response = await fetch(process.env.API_URL+"get-earn-from-swaphistory", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
            body:JSON.stringify({
                page:swapPage,
                limit:process.env.EARNLIMIT
            })
            });
            setPageLoader(false)
            if(response.status == 200){
                response = await response.json()
                setSwapLoader(false)
                setSwapList(response.data.swapData)
                setSwapTotalPage(response.data.totalPage)
            }else{
                response = await response.json()
                if(response.message == 'Unauthorized'){
                    setIsLogout(true)
                }
            }
        }
        useEffect(()=>{
            get_swapearn_history()
        },[swapPage])
        const handleSwapPageClick = (event) => {
            setSwapPage(event.selected)
        };
		useEffect(()=>{
		   if(props.getSwaplist){
			if(swapPage > 0){
				setSwapPage(0)
			}else{
				get_swapearn_history()
			}
		   }
		},[props.getSwaplist])
    return <>
	{swapLoader ? 
					<div className="preDataLoader h-300"><i className="fa fa-spin spinner-border"></i></div>
				:<>
        <div className="earbox">
			<div className="table-responsive">
				<table className="table display mb-0 cus-tbl  card-table">
					{swapList?.length > 0 ?
					<tbody>
						{swapList.map((s,k)=>{
						return  <tr key={k}>
									<td>
										<div className="w-maxcontent">
											<span>Date</span>
											<div className="text-dark"><b>{dateconvert(s.date)}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Type</span>
											<div className="text-dark w-maxcontent">{s.type}</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Earn (INR)</span>
											<div className="d-flex align-items-center">
												<div className="project-media">
													<img src={"/assets/user/images/INR.png"} alt="" className="w-25px h-25px"/>
												</div>
												<div className="ms-1">
													<h5 className="mb-0 pt-1 font-w50 text-black">{s.amount} INR</h5>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Level</span>
											<div className="w-maxcontent text-cyan"><b>L{s.level}</b></div>
										</div>
									</td>
									<td>
										<div className="w-maxcontent">
											<span>Email</span>
											<div className="text-dark w-maxcontent"><b>{truncEmail(s.email)}</b></div>
										</div>
									</td>
								</tr>
						})}
					</tbody>
					:''}
					{swapList.length <= 0 ?
						<><thead>
							<tr className="text-center">
								<th>Date</th>
								<th>Type</th>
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
		{swapList.length > 0 ? 
					<ReactPaginate
						breakLabel="..."
						nextLabel=">"
						onPageChange={handleSwapPageClick}
						pageRangeDisplayed={process.env.EARNLIMIT}
						pageCount={swapTotalPage}
						previousLabel="<"
						renderOnZeroPageCount={null}
						containerClassName="float-end pagination pagination-sm pagination-gutter pagination-primary"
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
 export default SwappingList