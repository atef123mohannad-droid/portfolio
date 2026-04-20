import clsx from 'clsx'

const ProjectFilters = ({ filters, activeFilter, onChange }) => (
  <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
    {filters.map((filter) => (
      <button
        key={filter}
        type="button"
        onClick={() => onChange(filter)}
        className={clsx(
          'rounded-full border px-4 py-2 text-sm font-medium transition',
          activeFilter === filter
            ? 'border-sky-500 bg-sky-500/20 text-sky-200'
            : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-400 hover:text-white'
        )}
      >
        {filter}
      </button>
    ))}
  </div>
)

export default ProjectFilters
