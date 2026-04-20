import { Braces, Database, Hammer, Layers } from 'lucide-react'

const iconByGroup = {
  Languages: Braces,
  Frontend: Layers,
  Backend: Braces,
  Databases: Database,
  Tools: Hammer,
}

const SkillCard = ({ group }) => {
  const Icon = iconByGroup[group.title] || Layers

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/20 transition duration-300 hover:-translate-y-1 hover:border-slate-600">
      <div className="mb-4 inline-flex rounded-xl bg-sky-500/15 p-3 text-sky-300">
        <Icon size={18} />
      </div>
      <h3 className="mb-4 text-lg font-semibold text-slate-100">{group.title}</h3>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  )
}

export default SkillCard
