import { useEffect, useMemo, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import { personalInfo, socialLinks } from './data/personal'
import { projectFilters, projects } from './data/projects'
import { journey } from './data/education'
import { navLinks, sectionContent } from './data/sections'
import { skillGroups, skillHighlights } from './data/skills'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'
import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'
import EducationSection from './sections/EducationSection'
import HeroSection from './sections/HeroSection'
import ProjectsSection from './sections/ProjectsSection'
import SkillsSection from './sections/SkillsSection'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')
  const { theme, toggleTheme } = useTheme()
  const activeSection = useActiveSection(navLinks.map((item) => item.id))

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100)
    return () => clearTimeout(timer)
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  if (isLoading) return <Loader />

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(56,189,248,0.12),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(168,85,247,0.1),transparent_32%),radial-gradient(circle_at_50%_85%,rgba(14,165,233,0.08),transparent_40%)] dark:bg-[radial-gradient(circle_at_15%_10%,rgba(56,189,248,0.15),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(168,85,247,0.16),transparent_32%),radial-gradient(circle_at_50%_85%,rgba(14,165,233,0.12),transparent_40%)]" />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        resumeUrl={personalInfo.resumeUrl}
        profileImage={personalInfo.profileImage}
        name={personalInfo.name}
        links={navLinks}
        activeSection={activeSection}
      />
      <main>
        <div className="relative z-10 animate-[fadeIn_0.5s_ease-out]">
          <HeroSection personalInfo={personalInfo} />
          <ProjectsSection
            content={sectionContent.projects}
            filters={projectFilters}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            projects={filteredProjects}
          />
          <AboutSection personalInfo={personalInfo} content={sectionContent.about} />
          <SkillsSection
            content={sectionContent.skills}
            skillGroups={skillGroups}
            skillHighlights={skillHighlights}
          />
          <EducationSection content={sectionContent.education} items={journey} />
          <ContactSection content={sectionContent.contact} personalInfo={personalInfo} socialLinks={socialLinks} />
        </div>
      </main>
    </div>
  )
}

export default App
