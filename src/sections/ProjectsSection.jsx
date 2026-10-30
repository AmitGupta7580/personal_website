import ArrowIcon from '../components/ArrowIcon.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import './ProjectsSection.css'

const projects = [
  {
    number: '01',
    category: 'Autonomous systems · Carla · C++',
    title: 'L3 Autonomous Vehicle Research Platform',
    description:
      'Led a 20-member team converting an electric golf cart into an autonomous vehicle. Developed and tested object detection, drivable-region estimation, static-obstacle avoidance, and motion planning in Carla.',
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/AmitGupta7580/Static_vehicle_avoidance_carla',
      },
      {
        label: 'Project videos',
        href: 'https://youtube.com/playlist?list=PLvF-o_Kkrx182f--pGoFnpKpGXctXnowy',
      },
    ],
  },
  {
    number: '02',
    category: 'Robotics · Raspberry Pi · MavSDK',
    title: 'Autonomous Carrier Drone',
    description:
      'Simulated GPS waypoint navigation and autonomous flight. Used a Raspberry Pi and MavSDK for drone control, including precision landing.',
    links: [
      {
        label: 'Flight demos',
        href: 'https://www.youtube.com/playlist?list=PLvF-o_Kkrx1_D2NMjx95Cjl7ZDfirbYul',
      },
    ],
  },
  {
    number: '03',
    category: 'Open source · Python · CTF',
    title: 'Varnan',
    description:
      'Built a command-line tool for CTF players that creates organized workspaces and prepares competition write-ups from challenge solutions.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/AmitGupta7580/Varnan',
      },
      {
        label: 'Python package',
        href: 'https://test.pypi.org/project/varnan/',
      },
    ],
  },
  {
    number: '04',
    category: 'Mobile app · Flutter',
    title: 'Digi-Share',
    description:
      'Created an Android app for sharing files between phones over local networks or the internet, with cloud storage and public or private access.',
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/rdx-rockstar/Droidrush2020',
      },
    ],
  },
  {
    number: '05',
    category: 'Open source · Deep learning',
    title: 'Auto-DL',
    description:
      'Contributed to an open-source deep-learning code generator, working on OAuth authentication and code-related tooling before compilation.',
    links: [
      {
        label: 'Contribution',
        href: 'https://github.com/Auto-DL/Auto-DL/pull/451/commits/5733a58de1b055261c39df1672b6cd8db310effa',
      },
    ],
  },
  {
    number: '06',
    category: 'Web app · Node.js · JavaScript',
    title: 'Quantum Simulator',
    description:
      'Built a web app that simulates a selection of quantum circuits and demonstrates standard circuit examples.',
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/AmitGupta7580/Quantum_Simulator',
      },
    ],
  },
]

function ProjectsSection() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-wrap">
        <SectionLabel number="03">Selected projects</SectionLabel>
        <div className="projects-heading">
          <h2 className="section-heading">A few things I’ve built.</h2>
          <p>
            Independent, academic, and open-source projects drawn from
            different versions of my resume.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-top">
                <span>{project.number}</span>
                <ArrowIcon />
              </div>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    href={link.href}
                    key={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label} <ArrowIcon />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
