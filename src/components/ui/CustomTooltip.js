"use client"
import { useState } from 'react'

/**
 * Custom Tooltip Component
 * A lightweight, responsive tooltip that doesn't rely on Bootstrap.
 * 
 * @param {ReactNode} children - The element that triggers the tooltip on hover.
 * @param {string} text - The tooltip text to display.
 * @param {string} placement - Tooltip placement: 'top', 'bottom', 'left', 'right'. Default: 'top'.
 */
export default function CustomTooltip({ children, text, placement = 'top' }) {
    const [visible, setVisible] = useState(false)

    return (
        <span
            className="custom-tooltip-wrapper"
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
            onTouchStart={() => setVisible(!visible)}
        >
            {children}
            {visible && (
                <span className={`custom-tooltip custom-tooltip-${placement}`}>
                    {text}
                    <span className="custom-tooltip-arrow"></span>
                </span>
            )}
        </span>
    )
}
