import { useNews } from '../context/NewsContext';
import Filters from '../components/Filters';
import NewsGrid from '../components/NewsGrid';

const COUNTRY_NAMES = { in: 'India', au: 'Australia', pk: 'Pakistan', gb: 'United Kingdom', za: 'South Africa' };
const CATEGORY_NAMES = { breaking: 'Breaking', politics: 'Politics', sports: 'Sports', technology: 'Technology', science: 'Science', entertainment: 'Entertainment' };

export default function Home() {
  const { filters, articles, loading } = useNews();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <Filters />

      {/* Results header */}
      {!loading && articles.length > 0 && (
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">
              {CATEGORY_NAMES[filters.category] || filters.category} News
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {articles.length} articles from {COUNTRY_NAMES[filters.country] || filters.country}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Live updates
          </div>
        </div>
      )}

      <NewsGrid />
    </main>
  );
}
