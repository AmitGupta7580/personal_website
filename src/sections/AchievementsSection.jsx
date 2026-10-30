import SectionLabel from '../components/SectionLabel.jsx'
import './AchievementsSection.css'

const achievements = [
  {
    category: 'Amazon · Recent recognition',
    title: 'Optimizer Award',
    detail: 'Recognized with an Optimizer Award within my organization at Amazon.',
  },
  {
    category: 'Competitive programming',
    title: 'Expert on Codeforces',
    detail: 'Reached a rating of 1706.',
  },
  {
    category: 'Programming contests',
    title: 'ICPC Regionalist',
    detail: 'Qualified as a regionalist in 2021.',
  },
  {
    category: 'Leadership',
    title: 'President · Aero & Robo Club',
    detail: 'Led the club during the 2022–2023 academic year.',
  },
  {
    category: 'Hackathon',
    title: '3rd place · HACK36',
    detail: 'Placed 3rd in the 36-hour 2021 hackathon.',
  },
  {
    category: 'Cybersecurity',
    title: 'Top 20 in India · CTFTime',
    detail:
      'Ranked in India’s top 20 on CTFTime for capture-the-flag competitions.',
  },
  {
    category: 'Research',
    title: 'Best Paper Award',
    detail:
      'Recognized at the 2022 International Conference on Robotics, Control and Computer Vision.',
  },
  {
    category: 'College competitions',
    title: 'Avishkar 2020',
    detail: '1st in CodeWarriors and 2nd in Guardian.',
  },
  {
    category: 'College competitions',
    title: 'Devjam & Droidrush',
    detail: 'Placed in the top 10.',
  },
]

function AchievementsSection() {
  return (
    <section
      className="achievements-section"
      id="achievements"
      aria-labelledby="achievements-title"
    >
      <div className="section-wrap">
        <SectionLabel number="06">Achievements</SectionLabel>
        <div className="achievements-heading">
          <h2 className="section-heading" id="achievements-title">
            Milestones along the way.
          </h2>
        </div>
        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <article
              className="achievement-card"
              key={achievement.title}
            >
              <p className="achievement-category">{achievement.category}</p>
              <h3>{achievement.title}</h3>
              <p className="achievement-detail">{achievement.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AchievementsSection
