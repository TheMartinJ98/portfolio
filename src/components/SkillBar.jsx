import { useEffect, useState } from "react"
import "./SkillBar.css"

function SkillBar({name, level, percent}) {
    const [width, setWidth] = useState(0)

    useEffect(() => {
        setWidth(0)
        const frame1 = requestAnimationFrame(() => {
            const frame2 = requestAnimationFrame(() => {
                setWidth(percent)
            })
            return () => cancelAnimationFrame(frame2)
        })
        return () => cancelAnimationFrame(frame1)
    }, [percent])

    return (
        <div className="skill">
            <div className="skill-row">
                <span>{name}</span>
                <span className="skill-level">{level}</span>
            </div>
            <div className="skill-track">
                <div className="skill-fill" style={{ width: `${width}%` }}></div>
            </div>
        </div>
    )
}

export default SkillBar;