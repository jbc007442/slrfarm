
"use client"
import {useState,useContext, useEffect } from "react";
import { getAuth } from "@/utils/comman";
import {ContextData} from "@/context/authcontext"

const DownlineUser = ({data}) =>{
    const {setIsLogout} = useContext(ContextData)
    const [downline, setDownline] = useState([]);
    useEffect(()=>{
        if(data?.downline?.length > 0){
            setDownline(data.downline)
        }
    },[data])
    const getdownline = async () => {
        if(downline.length > 0){
            setDownline([])
        }else{
            let authTkn = getAuth()     
            let response = await fetch(process.env.API_URL+"get-downline", {
            method: 'POST',
            headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
                body:JSON.stringify({_uplineUser:data._userUplineId})
            });
            if(response.status == 200){
                response = await response.json()
                setDownline(response.data?.downline)
            }else{
                response = await response.json()
                if(response.message == 'Unauthorized'){
                    setIsLogout(true)
                }
            }
        }
      };
    return <>
        <li>
            <a href="javascript:void(0);">
                <div className="member-view-box" onClick={()=>data.isUpline ? getdownline() : ''}>
                    <div className="member-image">
                        <div className="member-details">
                            <div className="d-flex align-items-center justify-content-center">
                                <span className="badge badge-cyan d-flex"><span className="downlineprofile">{data.username ? data.username.substr(0,1).toUpperCase() : ''}</span>{data.username} {data.isUpline ? <i className={"pl-3px fa "+(downline.length > 0 ? "fa-minus-circle" : "fa-plus-circle")}></i> : ''}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </a>
            {downline.length > 0 ?
            <ul className="active">
                {downline.map((d,k)=>{
                    return <DownlineUser key={k} data={d}/>
                })}
            </ul>
            :''}
        </li>
    </>
 }
 export default DownlineUser