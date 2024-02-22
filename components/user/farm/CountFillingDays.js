import { calTimeDiff, get_currenttime  } from "@/utils/comman"
import { useEffect, useState } from "react"

const CountFillingDays = ({fillingEndTime,k}) =>{
    const [fillingTime,setFillingTime] = useState(-1)
    let t = {[k]:''}
    let time
    const getFillDays = () =>{
		time = get_currenttime()
		let gettime = calTimeDiff(time,fillingEndTime)
        if(gettime == ''){
            setFillingTime('')
         }
		setFillingTime(gettime?.days > 0 ? gettime?.days+' days' : gettime?.hours+'H : '+gettime?.minutes+'M : '+gettime?.seconds+'S')
		 t[k] = setInterval(()=>{
            time = get_currenttime()
			let gettime = calTimeDiff(time,fillingEndTime)
            if(gettime == '' && t[k]){
               clearInterval(t[k])
               setFillingTime('')
            }else{
			    setFillingTime(gettime?.days > 0 ? gettime?.days+' days' : gettime?.hours+'H : '+gettime?.minutes+'M : '+gettime?.seconds+'S')
            }
		},1000)
	}
    useEffect(()=>{
        if(fillingEndTime > get_currenttime()){
           getFillDays()
        }else{
            setFillingTime('')
        }
    },[fillingEndTime])
    return <>
         <div><span>Filing Remaining</span></div>
        <div className="text-dark"><b>{fillingTime}</b></div>
    </>
 }
 export default CountFillingDays