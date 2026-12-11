import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section__title">Some of My Recent Work</h2>
        <div className="projects">
          {projects.map((p) => (
            <article className="card project" key={p.title}>
              <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
              <div className="project__body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <a href={p.href} className="project__link" target="_blank" rel="noreferrer">
                  View Project <ArrowUpRight size={11} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
