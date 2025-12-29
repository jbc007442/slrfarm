"use client"
import { calTimeDiff, get_currenttime } from "@/utils/comman"
import { useEffect, useState, useContext } from "react"
import { getAuth } from "@/utils/comman"
import toast from "react-hot-toast"
import Swal from 'sweetalert2';
import { ContextData } from "@/context/authcontext"
const CountLockingDays = ({ lockingEndTime, status, _userfarm, getActiveFarmData, filledStake }) => {

    const { setIsLogout } = useContext(ContextData)
    const [lockTime, setLockTime] = useState('')
    const [unstakeLoader, setUnstakeLoader] = useState(false)
    let t
    let time
    const getFillDays = () => {
        time = get_currenttime()
        let gettime = calTimeDiff(time, lockingEndTime)
        if (gettime == '') {
            setLockTime('')
        }
        setLockTime(gettime?.days > 0 ? gettime?.days + 'D : ' + gettime?.hours + 'H : ' + gettime?.minutes + 'M' : gettime?.hours + 'H : ' + gettime?.minutes + 'M : ' + gettime?.seconds + 'S')
        t = setInterval(() => {
            time = get_currenttime()
            let gettime = calTimeDiff(time, lockingEndTime)
            if (gettime == '' && t) {
                clearInterval(t)
                setLockTime('')
            } else {
                setLockTime(gettime?.days > 0 ? gettime?.days + 'D : ' + gettime?.hours + 'H : ' + gettime?.minutes + 'M' : gettime?.hours + 'H : ' + gettime?.minutes + 'M : ' + gettime?.seconds + 'S')
            }
        }, 1000)
    }
    useEffect(() => {
        if (t) {
            clearInterval(t)
        }
        if (lockingEndTime > get_currenttime()) {
            getFillDays()
        } else {
            setLockTime('')
        }

    }, [lockingEndTime])
    const handleUnstake = async () => {
        if (unstakeLoader) {
            return false
        }
        Swal.fire({
            title: 'Are you sure?',
            html: `You want to unstake <b>${filledStake} LP</b>`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes',
            customClass: {
                confirmButton: 'btn-dark-orange me-2',
                cancelButton: 'btn-outline-secondary '
            },
            buttonsStyling: false
        }).then(async (result) => {
            if (result.isConfirmed) {
                setUnstakeLoader(true)
                let authTkn = getAuth()
                let response = await fetch(process.env.API_URL + "unstack-farm", {
                    method: 'POST',
                    headers: { 'content-type': 'application/json', 'Authentication': 'Bearer ' + authTkn },
                    body: JSON.stringify({
                        _userFarmId: _userfarm
                    })
                });
                if (response.status == 200) {
                    setUnstakeLoader(false)
                    response = await response.json()
                    toast.success(response.message)
                    getActiveFarmData()
                } else {
                    response = await response.json()
                    if (response.message == 'Unauthorized') {
                        setIsLogout(true)
                    } else {
                        setUnstakeLoader(false)
                        toast.error(response.message)
                    }
                }
            }
            setUnstakeLoader(false)
        })
    }
    return <>
        {lockTime == '' ?
            <div>{status == 4 ? <span className="badge badge-cyan">Unstaked</span> : (filledStake > 0 ? <button className="btn-stakelp" onClick={() => handleUnstake()} disabled={unstakeLoader}><i className={(unstakeLoader ? 'p-1 fa fa-spin spinner-border' : '')}></i> Unstake</button> : '')}</div>
            :
            <><div><span className="text-12 text-gray">Locking Period</span></div>
                <div className="text-blue text-16">{lockTime}</div></>
        }
    </>
}
export default CountLockingDays