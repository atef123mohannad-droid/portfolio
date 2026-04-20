import { Moon, Sun } from 'lucide-react'

const ThemeToggle = ({ theme, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-slate-400 hover:text-white"
    aria-label="Toggle theme"
  >
    {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    {theme === 'dark' ? 'Light' : 'Dark'} mode
  </button>
)

export default ThemeToggle
