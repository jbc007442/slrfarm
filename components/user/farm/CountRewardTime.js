import { calTimeDiff, get_currenttime  } from "@/utils/comman"
import { useEffect, useState } from "react"

const CountRewardTime = ({rewardEndOn}) =>{
    const [rewardTime,setRewardTime] = useState(-1)
    let t
    let time
    const getFillDays = () =>{
		time = get_currenttime()
		let gettime = calTimeDiff(time,rewardEndOn)
        if(gettime == '' || gettime?.hours <= 0){
            setRewardTime('')
        }
		setRewardTime(gettime?.days > 0 ? gettime?.days+' days' : gettime?.hours+' hours')
		 t = setInterval(()=>{
            time = get_currenttime()
			let gettime = calTimeDiff(time,rewardEndOn)
            if((gettime == '' || gettime?.hours <= 0) && t){
               clearInterval(t)
               setRewardTime('')
            }else{
                setRewardTime(gettime?.days > 0 ? gettime?.days+' days' : gettime?.hours+' hours')
            }
		},1000)
	}
    useEffect(()=>{
        if(rewardEndOn > get_currenttime()){
           getFillDays()
        }else{
            setRewardTime('')
        }
    },[rewardEndOn])
    return <>
    {rewardTime == '' ?
       <button className="btn light btn-warning btn-sm">Harvest</button>
    :
        <><div><span>Reward till</span></div>
        <div className="text-dark"><b>{rewardTime}</b></div></>
    }
    </>
 }
 export default CountRewardTime