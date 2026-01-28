"use client"
import { calTimeDiff, get_currenttime } from "@/utils/comman"
import { useEffect, useState } from "react"
import CustomTooltip from "@/components/ui/CustomTooltip"

const CountRewardTime = ({ rewardEndOn }) => {
    const [rewardTime, setRewardTime] = useState('')
    let t
    let time
    const getFillDays = () => {
        time = get_currenttime()
        let gettime = calTimeDiff(time, rewardEndOn)
        if (gettime == '' || gettime?.hours <= 0) {
            setRewardTime('')
        }
        setRewardTime(gettime?.days > 0 ? gettime?.days + 'D : ' + gettime?.hours + 'H' : gettime?.hours + ' hours')
        t = setInterval(() => {
            time = get_currenttime()
            let gettime = calTimeDiff(time, rewardEndOn)
            if ((gettime == '' || gettime?.hours <= 0) && t) {
                clearInterval(t)
                setRewardTime('')
            } else {
                setRewardTime(gettime?.days > 0 ? gettime?.days + 'D : ' + gettime?.hours + 'H' : gettime?.hours + ' hours')
            }
        }, 1000)
    }
    useEffect(() => {
        if (rewardEndOn > get_currenttime()) {
            getFillDays()
        } else {
            setRewardTime('')
        }
    }, [rewardEndOn])
    return <><div><span className="text-12 text-gray">Reward till <CustomTooltip text="Farm valid days for reward" placement="top"><i className="fa fa-question-circle"></i></CustomTooltip></span></div>
        <div className="text-white text-16"><b>{rewardTime ? rewardTime : '0 day'}</b></div></>
}
export default CountRewardTime