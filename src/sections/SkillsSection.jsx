import SectionLabel from '../components/SectionLabel.jsx'
import './SkillsSection.css'

const skillGroups = [
  {
    category: 'Programming languages',
    skills: ['C', 'C++', 'Go', 'Python', 'Java', 'JavaScript', 'TypeScript', 'PHP'],
  },
  {
    category: 'Cloud, data & systems',
    skills: [
      'AWS',
      'Airflow',
      'OpenSearch',
      'Apache Spark',
      'Strands',
      'SQL',
      'MongoDB',
      'Firebase',
      'Linux',
    ],
  },
  {
    category: 'Robotics & simulation',
    skills: [
      'ROS',
      'ROS 2',
      'Gazebo',
      'Carla',
      'AirSim',
      'Webots',
      'PX4',
      'MavSDK',
      'Mission Planner',
    ],
  },
  {
    category: 'Technical areas',
    skills: [
      'Data structures & algorithms',
      'Low-latency programming',
      'Machine learning',
      'Deep learning',
      'Computer vision',
      'Motion planning',
      'Aerial robotics',
      'Web application security',
    ],
  },
]

function SkillsSection() {
  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-wrap">
        <SectionLabel number="07">Skills</SectionLabel>
        <div className="skills-heading">
          <h2 className="section-heading" id="skills-title">
            Tools and areas I work with.
          </h2>
          <p>
            A selection of technologies and technical strengths from my
            engineering, research, and project work.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.category}>
              <h3>{group.category}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
