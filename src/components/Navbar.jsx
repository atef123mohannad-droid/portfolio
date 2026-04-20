import ThemeToggle from './ThemeToggle'
import clsx from 'clsx'

const Navbar = ({ theme, onToggleTheme, resumeUrl, profileImage, name, links, activeSection }) => (
  <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
    <div className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border border-slate-200/90 bg-white/90 px-5 py-3 backdrop-blur dark:border-slate-700/70 dark:bg-slate-950/80">
      <a
        href="#hero"
        className="flex items-center gap-3 transition hover:opacity-90"
        aria-label={`${name} — home`}
      >
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-sky-500/40 ring-offset-2 ring-offset-white dark:ring-sky-400/35 dark:ring-offset-slate-950">
          <img src={profileImage} alt="" className="h-full w-full object-cover object-top" />
        </span>
        <span className="hidden text-sm font-bold tracking-wide text-slate-900 sm:inline dark:text-slate-100">
          {name.split(' ')[0]}
        </span>
      </a>
      <nav className="hidden gap-6 md:flex">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={clsx(
              'rounded-full px-3 py-1.5 text-sm font-medium transition',
              activeSection === link.id
                ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <a
          href={resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-500 hover:text-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-400 dark:hover:text-white md:inline-flex"
        >
          View CV
        </a>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </div>
  </header>
)

export default Navbar
