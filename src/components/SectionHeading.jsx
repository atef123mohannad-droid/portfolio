import { motion } from 'framer-motion'

const MotionDiv = motion.div

const SectionHeading = ({ eyebrow, title, description, align = 'center' }) => (
  <MotionDiv
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 0.45 }}
    className={`mb-12 max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}
  >
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">{eyebrow}</p>
    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 md:text-4xl">
      {title}
    </h2>
    {description ? (
      <p className="mt-4 text-base text-slate-600 dark:text-slate-200 md:text-lg">{description}</p>
    ) : null}
  </MotionDiv>
)

export default SectionHeading
