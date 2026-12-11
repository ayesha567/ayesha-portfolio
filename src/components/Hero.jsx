import { ArrowUpRight, Download, Sparkles } from "lucide-react";
import { heroTech } from "../data/content";
import profile from "../assets/bg.png";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="tag">UI Designer and front-end developer</span>
          <h1 className="hero__title">
            Hi, I'm <span className="accent">Ayesha</span>
            <br />I design and build for the web.
          </h1>
          <p className="hero__text">
            I'm a professional UI designer and front-end developer specializing
            in building exceptional digital experiences with modern
            technologies.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View My Work <ArrowUpRight size={14} />
            </a>
            {/* Put your CV at public/Ayesha-CV.pdf */}

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Ayesha-Riaz.pdf"
              className="btn btn--outline"
            >
              Download CV <Download size={14} />
            </a>
            {/* <a
              href="/public/Ayesha Riaz-Resume.pdf"
              download
              className="btn btn--outline"
            >
              Download CV <Download size={14} />
            </a> */}
          </div>

          <p className="eyebrow hero__tech-label">Technologies I work with</p>
          <ul className="hero__tech" id="js">
            {heroTech.map(({ name, Icon, color }) => (
              <li key={name} title={name}>
                <Icon size={26} color={color} aria-label={name} />
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__ring hero__ring--outer" />
          <div className="hero__ring hero__ring--inner" />
          <div className="hero__photo">
            <img src={profile} alt="Ayesha" />
          </div>

          <Sparkles className="hero__spark hero__spark--big" size={30} />
          <Sparkles className="hero__spark hero__spark--small" size={14} />
          <div className="hero__dots" aria-hidden="true" />

          <svg
            className="hero__arrow"
            viewBox="0 0 120 150"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M118 8C60 20 12 55 8 118"
              stroke="#cbd0ff"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M108 4L118 8L110 16"
              stroke="#cbd0ff"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(-4 0)"
            />
          </svg>

          <div className="float-card float-card--code">
            <div className="float-card__bar">
              <span>&lt;/&gt; Code</span>
              <i className="dot-live" />
            </div>
            <pre>
              <code>
                <span className="c-kw">const</span> dev = {"{"}
                {"\n"} name: <span className="c-str">'Ayesha'</span>,{"\n"}{" "}
                skills: [<span className="c-str">'Figma'</span>,{"\n"}{" "}
                <span className="c-str">'React'</span>],
                {"\n"} passion: <span className="c-str">'Clean UI'</span>
                {"\n"}
                {"};"}
              </code>
            </pre>
          </div>

          <div className="float-card float-card--exp">
            <span className="exp__badge">10+</span>
            <div>
              <strong>Years experience</strong>
              <small>UI design + front-end</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
