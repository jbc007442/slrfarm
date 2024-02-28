
import {useState } from "react";
import { getAuth } from "@/utils/comman";
const DownlineUser = ({data}) =>{
    const [downline, setDownline] = useState([]);
    const getdownline = async () => {
        console.log('call---')
        let authTkn = getAuth()     
		let response = await fetch(process.env.API_URL+"get-downline", {
		method: 'POST',
		headers:{'content-type': 'application/json','Authentication':'Bearer '+authTkn},
		    body:JSON.stringify({_uplineUser:data._userUplineId})
		});
		if(response.status == 200){
            response = await response.json()
            console.log("response ==",response)
            setDownline(response.data?.downline)
		}else{
            response = await response.json()
            if(response.message == 'Unauthorized'){
                setIsLogout(true)
            }
		}
      };
    return <>
        <li>
            <a href="javascript:void(0);">
                <div className="member-view-box" onClick={()=>getdownline()}>
                    <div className="member-image">
                        <div className="member-details">
                            <div className="d-flex align-items-center justify-content-center">
                                <span className="badge badge-cyan">{data.username} {data.isUpline ? <i className="font-10 fa fa-plus"></i> : ''}</span>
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