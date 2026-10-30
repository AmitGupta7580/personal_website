import ArrowIcon from '../components/ArrowIcon.jsx'
import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-shade" />
      <header className="site-header page-width">
        <a className="wordmark" href="#home" aria-label="Amit Gupta, home">
          AG<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a className="nav-secondary" href="#experience">
            Experience
          </a>
          <a className="nav-secondary" href="#projects">
            Projects
          </a>
          <a className="nav-secondary" href="#publications">
            Publications
          </a>
          <a className="nav-secondary" href="#education">
            Education
          </a>
          <a className="nav-secondary" href="#achievements">
            Achievements
          </a>
          <a className="nav-secondary" href="#skills">
            Skills
          </a>
          <a className="nav-contact" href="#contact">
            Let’s talk <ArrowIcon />
          </a>
        </nav>
      </header>

      <div className="hero-content page-width">
        <p className="hero-eyebrow">
          <span className="status-dot" />
          Software engineer · Bengaluru, India
        </p>
        <h1 id="hero-title">
          I’m Amit.
          <br />
          I build <span>what’s next.</span>
        </h1>
        <p className="hero-description">
          Engineering high-scale products at Amazon, with a curiosity for
          quantitative research, robotics, and the systems behind them.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#projects">
            Explore my work <ArrowIcon />
          </a>
          <a className="text-link" href="mailto:amitgupta75800@gmail.com">
            Get in touch
          </a>
        </div>
      </div>

      <a className="scroll-cue page-width" href="#about">
        <span className="scroll-line" />
        Scroll to explore
      </a>
      <p className="hero-note">Curious by nature. Practical by design.</p>
    </section>
  )
}

export default HeroSection
