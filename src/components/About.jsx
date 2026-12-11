import { CalendarDays, Code2, Smile, Trophy, User } from 'lucide-react'
import { stats } from '../data/content'

const icons = {
  calendar: CalendarDays,
  code: Code2,
  smile: Smile,
  trophy: Trophy,
}

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <div>
          <span className="tag">About me</span>
          <h2 className="about__title">
            I'm passionate about creating digital solutions
          </h2>
          <p className="about__text">
            With 10 years of experience in web development, I help businesses and
            individuals turn their ideas into reality through clean, efficient, and
            user-friendly code.
          </p>
          <a href="#contact" className="btn btn--outline btn--sm">
            Learn More About Me <User size={13} />
          </a>
        </div>

        <div className="stats">
          {stats.map(({ icon, value, label }) => {
            const Icon = icons[icon]
            return (
              <div className="stat" key={label}>
                <span className="icon-box icon-box--sm">
                  <Icon size={20} />
                </span>
                <div>
                  <strong className="stat__value">{value}</strong>
                  <span className="stat__label">{label}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
