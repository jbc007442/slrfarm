"use client"
import { useContext, useEffect, useState } from "react";
import {ContextData} from "@/context/authcontext"
import { getAuth } from "@/utils/comman";
import DownlineUser from "@/components/user/downline/DownlineUser";
export default function DLine() {
	const {setPageLoader,setIsLogout} = useContext(ContextData)
    const [downlineData,setDownlineData] = useState({})
    const getDownlineData = async(_uplineUser='') =>{
		let authTkn = getAuth()     
		let response = await fetch(process.env.API_URL+"get-downline", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		    body:JSON.stringify({_uplineUser})
		});
		setPageLoader(false)
		if(response.status == 200){
            response = await response.json()
            setPageLoader(false)
            setDownlineData(response.data)
		}else{
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }
		}
	}
	useEffect(()=>{
        getDownlineData()
	},[])
    
    return (
		<>
       <div className='inner-section'>
            <div className='container'>
                <div className='row'>
                    <div className='col-md-12'>
                    <p className='page-title'>Downline</p>
                    </div>
                </div>
				<div className="row">
                    <div className="col-md-12">
                        <div className="genealogy-body genealogy-scroll">
                            <div className="genealogy-tree">
                                <ul>
                                    <DownlineUser data={downlineData}/>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
			</div>
		</div></>	 
    )
}