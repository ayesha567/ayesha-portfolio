import { ArrowUpRight, Mail, Phone, Quote } from 'lucide-react'
import { SiFiverr } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa'
import { contact, testimonial } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        <div className="contact__cta">
          <span className="eyebrow eyebrow--accent">Let's work together</span>
          <h2>Have a project in mind?</h2>
          <p>Let's talk and turn your idea into something real.</p>
          <a href={`mailto:${contact.email}`} className="btn btn--primary btn--sm">
            Get In Touch <ArrowUpRight size={13} />
          </a>
        </div>

        <figure className="testimonial">
          <Quote className="testimonial__quote" size={30} fill="currentColor" />
          <blockquote>{testimonial.text}</blockquote>
          <figcaption>
            <span className="avatar" aria-hidden="true">
              {testimonial.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <strong>{testimonial.name}</strong>
              <small>{testimonial.country}</small>
            </div>
          </figcaption>
        </figure>

        <div className="contact__follow">
          <span className="eyebrow eyebrow--accent">Follow me</span>
          <div className="socials">
            <a href={contact.fiverr} aria-label="Fiverr" className="social social--fiverr" target="_blank" rel="noreferrer">
              <SiFiverr size={14} />
            </a>
            <a href={contact.linkedin} aria-label="LinkedIn" className="social social--linkedin" target="_blank" rel="noreferrer">
              <FaLinkedinIn size={13} />
            </a>
          </div>
          <ul className="contact__list">
            <li>
              <Mail size={16} />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <Phone size={16} />
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
