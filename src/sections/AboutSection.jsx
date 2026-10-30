import ArrowIcon from '../components/ArrowIcon.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import './AboutSection.css'

function AboutSection() {
  return (
    <section className="about-section section-wrap" id="about">
      <SectionLabel number="01">About me</SectionLabel>
      <div className="about-copy">
        <h2 className="section-heading">
          I like hard problems, thoughtful engineering, and ideas that make it
          out of the notebook.
        </h2>
        <p>
          I’m a software development engineer at Amazon. My work spans
          high-throughput systems, data pipelines, and search experiences.
          Outside of production systems, I’m drawn to quantitative finance,
          robotics, and the fundamentals that connect them.
        </p>
        <a
          className="inline-link"
          href="https://www.linkedin.com/in/amit-gupta-7580/"
          target="_blank"
          rel="noreferrer"
        >
          More about my journey <ArrowIcon />
        </a>
      </div>
    </section>
  )
}

export default AboutSection
