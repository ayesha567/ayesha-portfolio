import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section__title">Services I offer</h2>
        <div className="services">
          {services.map(({ Icon, title, text }) => (
            <article className="card service" key={title}>
              <span className="icon-box">
                <Icon size={24} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
