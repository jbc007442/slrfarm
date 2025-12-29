"use client"
import { useEffect, useState } from "react"

const CountdownTimer = ({ endTimeInSeconds, onExpire }) => {
    const [activeTimer, setActiveTimer] = useState('')

    useEffect(() => {
        if (!endTimeInSeconds || endTimeInSeconds <= 0) {
            setActiveTimer('')
            return
        }

        const updateRemainingTime = () => {
            const currentTimeInSeconds = Math.floor(Date.now() / 1000)
            const timeDifferenceInSeconds = endTimeInSeconds - currentTimeInSeconds

            if (timeDifferenceInSeconds <= 0) {
                setActiveTimer('')
                if (onExpire) onExpire()
            } else {
                const days = Math.floor(timeDifferenceInSeconds / (3600 * 24))
                const hours = Math.floor((timeDifferenceInSeconds % (3600 * 24)) / 3600)
                const minutes = Math.floor((timeDifferenceInSeconds % 3600) / 60)
                const remainingSeconds = timeDifferenceInSeconds % 60
                setActiveTimer(
                    (days > 9 ? days : '0' + days) + "D : " +
                    (hours > 9 ? hours : '0' + hours) + "H : " +
                    (minutes > 9 ? minutes : '0' + minutes) + "M : " +
                    (remainingSeconds > 9 ? remainingSeconds : '0' + remainingSeconds) + "S"
                )
            }
        }

        updateRemainingTime()
        const intervalId = setInterval(updateRemainingTime, 1000)

        return () => clearInterval(intervalId)
    }, [endTimeInSeconds, onExpire])

    if (!activeTimer) return null

    return <small className="text-info"><b>{activeTimer}</b></small>
}

export default CountdownTimer
