
import { useEffect,useContext, useState } from "react"
import { dateconvert,getAuth, truncEmail} from "@/utils/comman"
import {ContextData} from "@/context/authcontext"
import ReactPaginate from 'react-paginate';
import NoDataFound from "../includes/NoDataFound";
import {EARNLIMIT} from "@/utils/constants"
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
                limit: EARNLIMIT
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
			<div className='table-box table-responsive mt-4'>
                <table className='table'>
					<thead>
						<tr>
							<th><div className="text-uppercase mr-auto w-maxcontent">Date</div></th>
							<th><div className="text-uppercase m-auto w-maxcontent">Type</div></th>
							<th><div className="text-uppercase m-auto w-maxcontent">Earn (INR)</div></th>
							<th><div className="text-uppercase m-auto w-maxcontent">Level</div></th>
							<th><div className="text-uppercase ml-auto w-maxcontent">Email</div></th>
						</tr>
					</thead>
					<tbody>
						<>
						{swapList.map((s,k)=>{
						return  <tr key={k}>
									<td>
										<div className="w-maxcontent">{dateconvert(s.date)}</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">{s.type}</div>
									</td>
									<td>
										<div className='d-flex w-maxcontent m-auto'>
										<p className='table-rupees-icon mb-0'>₹</p> {s.amount} INR
										</div>
									</td>
									<td>
										<div className="w-maxcontent m-auto">L{s.level}</div>
									</td>
									<td>
										<div className="w-maxcontent ml-auto">{truncEmail(s.email)}</div>
									</td>
								</tr>
						})}
						{swapList.length <= 0 ?
							<tr>
								<td colSpan="5" className='text-center'>
									<NoDataFound text="Swap History Not Found" subText="You don't have any swap history yet."/>
								</td>
							</tr>
						:''}
						</>
					</tbody>
					
				</table>
			</div>
		{swapList.length > 0 ? 
		<div className="col-xl-12 page-pagination">
					<ReactPaginate
						breakLabel="..."
						nextLabel=">"
						onPageChange={handleSwapPageClick}
						pageRangeDisplayed={ EARNLIMIT}
						pageCount={swapTotalPage}
						previousLabel="<"
						renderOnZeroPageCount={null}
						containerClassName="pagination"
                        activeClassName="active"
						/></div>
				:''}</>}
    </>
 }
 export default SwappingList