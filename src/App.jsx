import './App.css'
import AboutSection from './sections/AboutSection.jsx'
import AchievementsSection from './sections/AchievementsSection.jsx'
import ContactSection from './sections/ContactSection.jsx'
import EducationSection from './sections/EducationSection.jsx'
import ExperienceSection from './sections/ExperienceSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import InterestsSection from './sections/InterestsSection.jsx'
import PublicationsSection from './sections/PublicationsSection.jsx'
import ProjectsSection from './sections/ProjectsSection.jsx'
import SkillsSection from './sections/SkillsSection.jsx'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <main id="main">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <PublicationsSection />
        <EducationSection />
        <AchievementsSection />
        <SkillsSection />
        <InterestsSection />
        <ContactSection />
      </main>
    </>
  )
}

export default App
