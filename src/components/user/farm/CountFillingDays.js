"use client"
import { calTimeDiff, get_currenttime  } from "@/utils/comman"
import { useEffect, useState } from "react"

const CountFillingDays = ({fillingEndTime,k}) =>{
    const [fillingTime,setFillingTime] = useState('')
    let t = {[k]:''}
    let time
    const getFillDays = () =>{
		time = get_currenttime()
		let gettime = calTimeDiff(time,fillingEndTime)
        if(gettime == ''){
            setFillingTime('0 day')
         }
		setFillingTime(gettime?.days > 0 ? gettime?.days+'D : '+gettime?.hours+'H : '+gettime?.minutes+'M' : gettime?.hours+'H : '+gettime?.minutes+'M : '+gettime?.seconds+'S')
		 t[k] = setInterval(()=>{
            time = get_currenttime()
			let gettime = calTimeDiff(time,fillingEndTime)
            if(gettime == '' && t[k]){
               clearInterval(t[k])
               setFillingTime('0 day')
            }else{
			    setFillingTime(gettime?.days > 0 ? gettime?.days+'D : '+gettime?.hours+'H : '+gettime?.minutes+'M' : gettime?.hours+'H : '+gettime?.minutes+'M : '+gettime?.seconds+'S')
            }
		},1000)
	}
    useEffect(()=>{
        if(fillingEndTime > get_currenttime()){
           getFillDays()
        }else{
            setFillingTime('0 day')
        }
    },[fillingEndTime])
    useEffect(()=>{
		$('[data-toggle="tooltip"]').tooltip()
	},[])
    return <>
         <div><span className="text-12 text-gray">Filing Remaining <i className="fa fa-question-circle cursor-pointer" data-toggle="tooltip" data-placement="top" title="Available days of total days of  farm filling period"></i></span></div>
        <div className="text-danger text-16">{fillingTime ? fillingTime : ''}</div>
    </>
 }
 export default CountFillingDays