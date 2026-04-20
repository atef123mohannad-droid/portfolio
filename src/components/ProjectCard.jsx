import { ExternalLink, GitFork } from 'lucide-react'

const ProjectCard = ({ project }) => (
  <article className="group rounded-2xl border border-slate-800 bg-slate-900/75 p-6 shadow-xl shadow-slate-950/20 transition duration-300 hover:-translate-y-1 hover:border-slate-600">
    <div className="mb-4 inline-flex rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
      {project.category}
    </div>
    <h3 className="mb-3 text-xl font-semibold text-slate-100">{project.title}</h3>
    <p className="mb-5 text-slate-300">{project.description}</p>
    <div className="mb-6 flex flex-wrap gap-2">
      {project.techStack.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300"
        >
          {tech}
        </span>
      ))}
    </div>
    <div className="flex gap-3">
      <a
        className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-white"
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
      >
        <GitFork size={14} />
        GitHub
      </a>
      <a
        className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-300 hover:text-white"
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
      >
        <ExternalLink size={14} />
        Live Demo
      </a>
    </div>
  </article>
)

export default ProjectCard
