import { NewsProvider } from './context/NewsContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';

export default function App() {
  return (
    <NewsProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <Navbar />
        <Home />
        <footer className="border-t border-gray-200 dark:border-gray-800 py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Built with React + Tailwind CSS &middot; Powered by{' '}
              <a href="https://newsdata.io" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                NewsData.io
              </a>
            </p>
          </div>
        </footer>
      </div>
    </NewsProvider>
  );
}
