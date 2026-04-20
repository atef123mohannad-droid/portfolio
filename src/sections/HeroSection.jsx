import { motion } from 'framer-motion'

const MotionDiv = motion.div
const MotionH1 = motion.h1
const MotionP = motion.p

const HeroSection = ({ personalInfo }) => (
  <section id="hero" className="mesh-bg relative overflow-hidden px-6 pb-24 pt-36 md:pb-28">
    <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">{personalInfo.role}</p>
        <MotionH1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-6xl">
          {personalInfo.headline}
        </MotionH1>
        <MotionP className="mt-6 max-w-2xl text-base text-slate-600 dark:text-slate-200 md:text-lg">{personalInfo.subheadline}</MotionP>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:-translate-y-1 hover:bg-sky-400"
          >
            {personalInfo.ctaPrimary}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-1 hover:border-slate-500 dark:border-slate-600 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-slate-300"
          >
            {personalInfo.ctaSecondary}
          </a>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-sky-500/60 px-6 py-3 text-sm font-semibold text-sky-700 transition hover:-translate-y-1 hover:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-sky-500/15"
          >
            View CV (PDF)
          </a>
        </div>
      </MotionDiv>
      <MotionDiv
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-2xl shadow-slate-300/40 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-slate-950/40"
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Profile Snapshot</p>
        <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">{personalInfo.name}</h2>
        <p className="mt-2 text-slate-700 dark:text-slate-300">{personalInfo.status}</p>
        <p className="mt-1 text-slate-600 dark:text-slate-400">{personalInfo.location}</p>
        <div className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-slate-100/80 p-5 dark:border-slate-800 dark:bg-slate-950/70">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-600 dark:text-slate-500">Core Focus</p>
          <p className="text-sm text-slate-700 dark:text-slate-200">{personalInfo.focus}</p>
        </div>
      </MotionDiv>
    </div>
  </section>
)

export default HeroSection
