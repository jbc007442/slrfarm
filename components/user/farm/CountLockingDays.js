import { calTimeDiff, get_currenttime  } from "@/utils/comman"
import { useEffect, useState } from "react"

const CountLockingDays = ({lockingEndTime,k}) =>{
    const [lockTime,setLockTime] = useState(-1)
    let t
    let time
    const getFillDays = () =>{
		time = get_currenttime()
		let gettime = calTimeDiff(time,lockingEndTime)
        if(gettime == ''){
            setLockTime('')
        }
		setLockTime(gettime?.days > 0 ? gettime?.days+' days' : gettime?.hours+'H : '+gettime?.minutes+'M : '+gettime?.seconds+'S')
		 t = setInterval(()=>{
            time = get_currenttime()
			let gettime = calTimeDiff(time,lockingEndTime)
            if(gettime == '' && t){
               clearInterval(t)
               setLockTime('')
            }else{
			    setLockTime(gettime?.days > 0 ? gettime?.days+' days' : gettime?.hours+'H : '+gettime?.minutes+'M : '+gettime?.seconds+'S')
            }
		},1000)
	}
    useEffect(()=>{
        if(t){
            clearInterval(t)
        }
        if(lockingEndTime > get_currenttime()){
           getFillDays()
        }else{
            setLockTime('')
        }
    },[lockingEndTime])
    return <>
    {lockTime == '' ?
       <button className="btn light btn-warning">Unstake</button>
    :
        <><div><span>Locking Period</span></div>
        <div className="text-dark"><b>{lockTime}</b></div></>
   }
    </>
 }
 export default CountLockingDays