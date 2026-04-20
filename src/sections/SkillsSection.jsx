import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { motion } from 'framer-motion'

const MotionSection = motion.section

const SkillsSection = ({ content, skillGroups, skillHighlights }) => (
  <MotionSection
    id="skills"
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
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => (
          <SkillCard key={group.id} group={group} />
        ))}
      </div>
      <div className="mt-10 grid gap-5">
        {skillHighlights.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-slate-200">{item.label}</p>
              <span className="text-sm font-semibold text-sky-300">{item.value}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-700">
              <div
                className="h-2 rounded-full bg-sky-600 transition-all duration-700"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  </MotionSection>
)

export default SkillsSection
