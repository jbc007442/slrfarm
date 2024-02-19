import { useEffect,useContext, useState } from "react"
import {ContextData} from "@/context/authcontext"
import { getAuth, toFloat } from "@/utils/comman"
import toast, { Toaster } from "react-hot-toast"
import Modal from 'react-bootstrap/Modal';
export default function Farming() {
	const {setPageLoader,setIsLogout,authData,setAuthData} = useContext(ContextData)
	const [planList,setPlanList] = useState([])
	const [gstPerc,setGstPerc] = useState(0)
	const [showMdl,setShowMdl] = useState(false)
	const [stakeLoader,setStakeLoader] = useState(false)
	const [cfmData,setCfmData] = useState({fee:0,gst:0,totalFee:0,farmName:'',farmId:''})
	const getPlanList = async() =>{
        let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"get-farmPlanList", {
			method: 'POST',
			headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
			body:JSON.stringify({
				a:1
			})
		});
		if(response.status == 200){
			response = await response.json()
			setPlanList(response.data)
			setGstPerc(response.gstPer)
		}else{
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}
		}
	}
    useEffect(()=>{
		getPlanList()
		setPageLoader(false)
	},[])
	const handleBuyMdl = (t,index = -1) =>{
		setStakeLoader(false)
		setCfmData({fee:0,gst:0,totalFee:0,farmName:'',farmId:''})
       if(t == 1){
		    let fee = planList[index]['feeAmount']
			let name = planList[index]['name']
		    let gstFee = gstPerc > 0 ? toFloat((fee * gstPerc) / 100,2) : 0
			setCfmData({fee:fee,gst:gstFee,totalFee:toFloat(toFloat(fee) + gstFee,2),farmName:name,farmId:planList[index]['_farm']})
			if(toFloat(authData?.balance?.INR) < toFloat(toFloat(fee) + gstFee,2)){
                toast.error("INR balance is insufficiant")
				return false
			}
		    setShowMdl(true)
	   }else{
		setShowMdl(false)
	   }
	}
	const stakeInFarm = async() =>{
		if(stakeLoader || !cfmData.farmId){
			return false
		}
		setStakeLoader(true)
		let authTkn = getAuth()
		let response = await fetch(process.env.API_URL+"add-to-stake", {
			method: 'POST',
			headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
			body:JSON.stringify({
				_farmId:cfmData.farmId
			})
		});
		if(response.status == 200){
			setStakeLoader(false)
			response = await response.json()
			toast.success(cfmData.farmName+" farm has been active successfully")
			setCfmData({fee:0,gst:0,totalFee:0,farmName:'',farmId:''})
			if(response.data){
			setAuthData({...authData,balance:{...authData.balance,INR:response.data}})
			}
			handleBuyMdl(0)
			getPlanList()
		}else{
			response = await response.json()
			if(response.message == 'Unauthorized'){
				setIsLogout(true)
			}else{
				setStakeLoader(false)
                toast.error(response.message)
			}
		}
	}
    return (
		<>
		<Toaster position="top-right"/>
        <div className="content-body">
			<div className="container-fluid">
			    <div className="form-head  mb-3 d-flex flex-wrap align-items-center">
					<h2 className="font-w600 title mb-2 me-auto ">Farm</h2>
				</div>
				<div className="row">
					{planList.map((p,k)=>{
                        return <div className="col-xl-6 col-lg-12" key={k}>
						<div className="card project-card">
							<div className="card-body">
								<div className="d-flex mb-4 align-items-start">
									<div className="dz-media me-3 farm-pkg">
										<span>{p.ticker}</span>
									</div>
									<div className="me-auto">
										<h5 className="title font-w600 mb-2"><a href="post-details.html" className="text-primary">{p?.name}</a></h5>
										<span className="text-dark">Maximum <b>{p.maxStakeLimit} {p.ticker}</b></span>
										<p className="text-dark">Stake Fee <b>{p.feeAmount} {p.feeTicker} + GST {gstPerc ? "("+gstPerc+"%)" : ""}</b></p></div>
										<button className="btn btn-sm btn-success pb-2 pt-2" onClick={()=>handleBuyMdl(1,k)}>View Stake Data</button>
								</div>
								<div className="row mb-4">
									<div className="d-flex col-sm-4 mb-sm-0 mb-3">
										<div className="bgl-warning dt-icon me-3">
											<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
												<path d="M19 5H18V3C18 2.73478 17.8946 2.48043 17.7071 2.29289C17.5196 2.10536 17.2652 2 17 2C16.7348 2 16.4804 2.10536 16.2929 2.29289C16.1054 2.48043 16 2.73478 16 3V5H8V3C8 2.73478 7.89464 2.48043 7.70711 2.29289C7.51957 2.10536 7.26522 2 7 2C6.73478 2 6.48043 2.10536 6.29289 2.29289C6.10536 2.48043 6 2.73478 6 3V5H5C4.20435 5 3.44129 5.31607 2.87868 5.87868C2.31607 6.44129 2 7.20435 2 8V9H22V8C22 7.20435 21.6839 6.44129 21.1213 5.87868C20.5587 5.31607 19.7957 5 19 5Z" fill="#ffab2d"></path>
												<path d="M2 19C2 19.7956 2.31607 20.5587 2.87868 21.1213C3.44129 21.6839 4.20435 22 5 22H19C19.7957 22 20.5587 21.6839 21.1213 21.1213C21.6839 20.5587 22 19.7956 22 19V11H2V19Z" fill="#ffab2d"></path>
											</svg>
										</div>
										<div>
											<span>Filling Period</span>
											<p className="mb-0 pt-1 font-w500 text-black">{p.fillPeriod} days</p>
										</div>
									</div>
									<div className="d-flex col-sm-4 mb-sm-0 mb-3">
										<div className="dt-icon bgl-info me-3">
											<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
												<path d="M19 5H18V3C18 2.73478 17.8946 2.48043 17.7071 2.29289C17.5196 2.10536 17.2652 2 17 2C16.7348 2 16.4804 2.10536 16.2929 2.29289C16.1054 2.48043 16 2.73478 16 3V5H8V3C8 2.73478 7.89464 2.48043 7.70711 2.29289C7.51957 2.10536 7.26522 2 7 2C6.73478 2 6.48043 2.10536 6.29289 2.29289C6.10536 2.48043 6 2.73478 6 3V5H5C4.20435 5 3.44129 5.31607 2.87868 5.87868C2.31607 6.44129 2 7.20435 2 8V9H22V8C22 7.20435 21.6839 6.44129 21.1213 5.87868C20.5587 5.31607 19.7957 5 19 5Z" fill="#92caff"></path>
												<path d="M2 19C2 19.7956 2.31607 20.5587 2.87868 21.1213C3.44129 21.6839 4.20435 22 5 22H19C19.7957 22 20.5587 21.6839 21.1213 21.1213C21.6839 20.5587 22 19.7956 22 19V11H2V19Z" fill="#51A6F5"></path>
											</svg>
										</div>
										<div>
											<span>Lock for</span>
											<p className="mb-0 pt-1 font-w500 text-black">{p.lockingPeriod} days</p>
										</div>
									</div><div className="d-flex  col-sm-4">
										<div className="dt-icon me-3 bgl-success">
											<i className="fa fa-gift text-success"></i>
										</div>
										<div>
											<span>Reward till</span>
											<p className="mb-0 pt-1 font-w500 text-black">{p.rewardPeriod} days</p>
										</div>
									</div>
								</div>
								<div className="float-end">
								<button className="btn btn-sm btn-common" onClick={()=>handleBuyMdl(1,k)}>Stake Now</button>

								</div>
							</div>
						</div>
					</div>
					})}
				    
				</div>
			</div>
		</div>
		<Modal show={showMdl} centered>
        <Modal.Body><div className="text-center">
			<h6 className="mb-0 text-black-50">Are you sure,You want to stake in <span className="text-black">{cfmData?.farmName}</span> farm with <span className="text-black">{cfmData?.totalFee} INR</span> fee with GST?</h6>
		</div></Modal.Body>
        <Modal.Footer className="justify-content-center">
            <button className="btn btn-dark light btn-sm" onClick={()=>handleBuyMdl(0)}>
                No
            </button>
            <button className="btn btn-success btn-sm" disabled={stakeLoader}  onClick={()=>stakeInFarm()}>
			<i className={(stakeLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Yes
            </button>
        </Modal.Footer>
      </Modal>
		</>	 
    )
}