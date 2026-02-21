import { useNews } from '../context/NewsContext';

const COUNTRIES = [
  { code: 'in', name: 'India', flag: '🇮🇳' },
  { code: 'au', name: 'Australia', flag: '🇦🇺' },
  { code: 'pk', name: 'Pakistan', flag: '🇵🇰' },
  { code: 'gb', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'za', name: 'South Africa', flag: '🇿🇦' },
];

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'te', name: 'Telugu' },
  { code: 'kn', name: 'Kannada' },
  { code: 'ta', name: 'Tamil' },
];

const CATEGORIES = [
  { code: 'breaking', name: 'Breaking', icon: '⚡' },
  { code: 'politics', name: 'Politics', icon: '🏛️' },
  { code: 'sports', name: 'Sports', icon: '⚽' },
  { code: 'technology', name: 'Technology', icon: '💻' },
  { code: 'science', name: 'Science', icon: '🔬' },
  { code: 'entertainment', name: 'Entertainment', icon: '🎬' },
];

function FilterGroup({ label, children }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5">
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium
        transition-all duration-200 cursor-pointer select-none
        ${active
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-[1.02]'
          : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400'
        }
      `}
    >
      {children}
    </button>
  );
}

export default function Filters() {
  const { filters, setFilters } = useNews();

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex items-center gap-2 mb-1">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
        </svg>
        <h2 className="text-base font-semibold">Filters</h2>
      </div>

      <FilterGroup label="Country">
        {COUNTRIES.map(c => (
          <FilterChip
            key={c.code}
            active={filters.country === c.code}
            onClick={() => updateFilter('country', c.code)}
          >
            <span>{c.flag}</span>
            <span className="hidden sm:inline">{c.name}</span>
            <span className="sm:hidden">{c.code.toUpperCase()}</span>
          </FilterChip>
        ))}
      </FilterGroup>

      <FilterGroup label="Language">
        {LANGUAGES.map(l => (
          <FilterChip
            key={l.code}
            active={filters.language === l.code}
            onClick={() => updateFilter('language', l.code)}
          >
            {l.name}
          </FilterChip>
        ))}
      </FilterGroup>

      <FilterGroup label="Category">
        {CATEGORIES.map(c => (
          <FilterChip
            key={c.code}
            active={filters.category === c.code}
            onClick={() => updateFilter('category', c.code)}
          >
            <span>{c.icon}</span>
            {c.name}
          </FilterChip>
        ))}
      </FilterGroup>
    </div>
  );
}
