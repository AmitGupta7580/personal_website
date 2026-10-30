import ArrowIcon from '../components/ArrowIcon.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import './PublicationsSection.css'

const publications = [
  {
    number: '01',
    title: 'Architecture and Algorithms for a Pixhawk-Based Autonomous Vehicle',
    authors: 'Amit Gupta, Bhuvan Jhamb, Anurag Gupta, Samir Saraswati',
    venue:
      'International Conference on Robotics, Control and Computer Vision, 2022',
    distinction: 'Best Paper Award',
    href: 'https://link.springer.com/chapter/10.1007/978-981-99-0236-1_34',
  },
  {
    number: '02',
    title:
      '3D Obstacle Detection and Path Planning for Aerial Platform Using Modified DWA Approach',
    authors: 'Amit Gupta, Karimulla Mohammad, Ankur Pratap Singh, Bhuvan Jhamb',
    venue:
      'International Conference on Robotics, Control and Computer Vision, 2022',
    distinction: 'Presented',
    href: 'https://link.springer.com/chapter/10.1007/978-981-99-0236-1_35',
  },
]

function PublicationsSection() {
  return (
    <section
      className="publications-section"
      id="publications"
      aria-labelledby="publications-title"
    >
      <div className="section-wrap">
        <SectionLabel number="04">Publications</SectionLabel>
        <div className="publications-heading">
          <h2 className="section-heading" id="publications-title">
            Research in robotics and autonomous systems.
          </h2>
        </div>
        <div className="publications-list">
          {publications.map((publication) => (
            <article className="publication-card" key={publication.number}>
              <span className="publication-number">{publication.number}</span>
              <div className="publication-content">
                <p className="publication-venue">{publication.venue}</p>
                <h3>{publication.title}</h3>
                <p className="publication-authors">{publication.authors}</p>
                <span className="publication-distinction">
                  {publication.distinction}
                </span>
              </div>
              <a
                className="publication-link"
                href={publication.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Read ${publication.title}`}
              >
                <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PublicationsSection
