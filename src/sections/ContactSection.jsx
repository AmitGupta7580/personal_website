import ArrowIcon from '../components/ArrowIcon.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import './ContactSection.css'

const currentYear = new Date().getFullYear()

function ContactSection() {
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-inner section-wrap">
        <SectionLabel number="09">Contact</SectionLabel>
        <div className="contact-copy">
          <p className="eyebrow">Have a good problem?</p>
          <h2>Let’s make something meaningful.</h2>
          <a className="contact-email" href="mailto:amitgupta75800@gmail.com">
            amitgupta75800@gmail.com <ArrowIcon />
          </a>
          <div className="contact-links">
            <a
              href="https://www.linkedin.com/in/amit-gupta-7580/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowIcon />
            </a>
            <a href="mailto:amitgupta75800@gmail.com">
              Email <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="wordmark footer-wordmark" href="#home">
            AG<span>.</span>
          </a>
          <p>Designed with intention. © {currentYear} Amit Gupta</p>
          <a className="back-to-top" href="#home">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

export default ContactSection
