import SectionLabel from '../components/SectionLabel.jsx'
import './ExperienceSection.css'

const experiences = [
  {
    company: 'Amazon',
    role: 'Software Development Engineer II',
    date: 'Jan 2024 — Present',
    location: 'Bengaluru, India',
    details: [
      'Work in the India Sponsored Products Ads Coverage & Relevance team, optimizing ad sourcing for the IN marketplace.',
      'Designed an OpenSearch-based ad-sourcing engine integrated with the ads stream for near-real-time freshness and lexical and semantic capabilities.',
      'Migrated the Offline-Searcher to Go, reducing execution latency by 55%+ and infrastructure costs by 35–40%.',
      'Built centralized Airflow orchestration for offline ad-sourcing pipelines and improved Ads-Server sourcing logic, increasing Sponsored Products revenue by 1%.',
      'Designed and deployed a Strands-based agent on AWS AgentCore to generate and execute OpenSearch DSL queries from natural-language prompts.',
    ],
  },
  {
    company: 'Swaayatt Robotics',
    role: 'Research Intern',
    date: 'Jun 2023 — Dec 2023',
    location: 'Bhopal, India',
    details: [
      'Built scalable C++ route- and motion-planning systems for autonomous vehicles and mobile robots operating in large geo-fenced environments.',
      'Developed high-fidelity Gazebo simulation pipelines for reinforcement-learning-based autonomous navigation.',
      'Implemented DQN- and DDPG-based planning frameworks and solved mixed-integer optimization problems with CasADi.',
    ],
  },
  {
    company: 'Amazon',
    role: 'Software Intern',
    date: 'May 2022 — Jul 2022',
    location: '',
    details: [
      'Created a Python CRUD API for AWS DynamoDB and deployed it on AWS Lambda.',
      'Resolved internal package dependency risks.',
    ],
  },
  {
    company: 'Institute of Systems Studies and Analyses (ISSA), DRDO',
    role: 'Software Intern',
    date: 'Jan 2021 — Dec 2021',
    location: '',
    details: [
      'Automated the Analytic Hierarchy Process (AHP) mathematical model to support real-time processing and calculation of input from multiple experts.',
      'Built the web application with Node.js, MongoDB, Firebase, and Chart.js.',
    ],
  },
  {
    company: 'TSAW Drones',
    role: 'Research Intern',
    date: 'Mar 2021 — May 2021',
    location: '',
    details: [
      'Researched aerial obstacle-avoidance algorithms using the Dynamic Window Approach (DWA).',
      'Simulated drone behavior in the AirSim Blocks environment.',
    ],
  },
]

function ExperienceSection() {
  return (
    <section
      className="experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="experience-layout section-wrap">
        <SectionLabel number="02">Experience</SectionLabel>
        <div className="experience-content">
          <h2 className="section-heading" id="experience-title">
            Building across industries and systems.
          </h2>
          <div className="experience-list">
            {experiences.map((experience) => (
              <article
                className="experience-card"
                key={`${experience.company}-${experience.role}-${experience.date}`}
              >
                <div className="experience-topline">
                  <div>
                    <p className="company">{experience.company}</p>
                    <p className="role">{experience.role}</p>
                  </div>
                  <p className="experience-date">{experience.date}</p>
                </div>
                {experience.location && (
                  <p className="experience-location">{experience.location}</p>
                )}
                <ul className="experience-details">
                  {experience.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
