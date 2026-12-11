import { useEffect, useRef, useState } from 'react'
import { skills } from '../data/content'

export default function Skills() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  // Animate the bars once when the section scrolls into view
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="section section--alt" ref={ref}>
      <div className="container">
        <h2 className="section__title">Technologies I Master</h2>
        <div className="skills">
          {skills.map(({ name, level, Icon, color }) => (
            <div className="skill" key={name}>
              <div className="skill__head">
                <span className="skill__name">
                  <Icon size={16} color={color} />
                  {name}
                </span>
                <span className="skill__pct">{level}%</span>
              </div>
              <div
                className="skill__bar"
                role="progressbar"
                aria-valuenow={level}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={name}
              >
                <span style={{ width: visible ? `${level}%` : '0%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
