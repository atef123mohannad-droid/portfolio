import ProjectCard from '../components/ProjectCard'
import ProjectFilters from '../components/ProjectFilters'
import SectionHeading from '../components/SectionHeading'
import { motion } from 'framer-motion'

const MotionSection = motion.section

const ProjectsSection = ({ content, filters, activeFilter, onFilterChange, projects }) => (
  <MotionSection
    id="projects"
    className="px-6 py-20 md:py-24"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.45 }}
  >
    <div className="mx-auto max-w-6xl">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <ProjectFilters filters={filters} activeFilter={activeFilter} onChange={onFilterChange} />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  </MotionSection>
)

export default ProjectsSection
