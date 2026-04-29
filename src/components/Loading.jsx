import { useEffect, useState } from 'react'
import TopBarProgress from 'react-topbar-progress-indicator'

// Default global configuration
TopBarProgress.config({
    barColors: {
        "0": "#ff6347",   // tomato
        "0.5": "#ff6347",
        "1.0": "#ff6347"
    },
    shadowBlur: 8,
    barThickness: 3,
    shadowColor: "rgba(0, 0, 0, 0.2)",
})

/**
 * Top progress bar loader with optional color and delay props
 * Prevents flicker for very short loads.
 */
function Loading({ color = '#ff6347', delay = 150 }) {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), delay)
        return () => clearTimeout(timer)
    }, [delay])

    // Update color dynamically when prop changes
    useEffect(() => {
        TopBarProgress.config({
            barColors: {
                "0": color,
                "0.5": color,
                "1.0": color
            },
            shadowBlur: 8,
            barThickness: 3,
        })
    }, [color])

    return visible ? <TopBarProgress /> : null
}

export default Loading
