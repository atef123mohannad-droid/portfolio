import SectionHeading from '../components/SectionHeading'
import { motion } from 'framer-motion'

const MotionSection = motion.section

const EducationSection = ({ content, items }) => (
  <MotionSection
    id="education"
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
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/20"
          >
            <span className="rounded-full border border-sky-500/35 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
              {item.type}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-slate-100">{item.title}</h3>
            {item.organizationUrl ? (
              <a
                href={item.organizationUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex text-sm font-medium text-sky-300 transition hover:text-sky-200 hover:underline"
              >
                {item.organization}
              </a>
            ) : (
              <p className="mt-2 text-sm font-medium text-sky-300">{item.organization}</p>
            )}
            <p className="mt-1 text-sm text-slate-400">{item.period}</p>
            <p className="mt-4 text-slate-300">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  </MotionSection>
)

export default EducationSection
