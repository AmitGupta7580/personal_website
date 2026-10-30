import SectionLabel from '../components/SectionLabel.jsx'
import './InterestsSection.css'

const focusAreas = [
  'Distributed systems',
  'Data infrastructure',
  'Quantitative research',
  'Robotics & autonomy',
  'Security',
]

function InterestsSection() {
  return (
    <section className="interests-section">
      <div className="interests-grid section-wrap">
        <SectionLabel number="08">Beyond the day job</SectionLabel>
        <div>
          <h2 className="section-heading">
            Different fields. A shared love of systems.
          </h2>
          <div className="focus-list">
            {focusAreas.map((area) => (
              <span className="focus-tag" key={area}>
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default InterestsSection
