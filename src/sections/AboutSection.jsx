import SectionHeading from '../components/SectionHeading'
import { motion } from 'framer-motion'

const MotionSection = motion.section

const AboutSection = ({ personalInfo, content }) => (
  <MotionSection
    id="about"
    className="px-6 py-20 md:py-24"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.45 }}
  >
    <div className="mx-auto max-w-5xl">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-300/30 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-slate-950/30 md:p-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-12">
          <div className="mx-auto shrink-0 md:mx-0">
            <div className="relative h-56 w-44 overflow-hidden rounded-2xl border border-slate-200 shadow-lg dark:border-slate-700">
              <img
                src={personalInfo.profileImage}
                alt={`Portrait of ${personalInfo.name}`}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{personalInfo.about}</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                {personalInfo.status}
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                {personalInfo.location}
              </span>
              <span className="rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-2 text-sky-700 dark:text-sky-300">
                MERN + Next.js
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </MotionSection>
)

export default AboutSection
