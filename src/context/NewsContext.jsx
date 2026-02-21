import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchNews } from '../services/newsService';

const NewsContext = createContext();

const FAVORITES_KEY = 'news_app_favorites';

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch {
    return [];
  }
}

export function NewsProvider({ children }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextPage, setNextPage] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [searchQuery, setSearchQuery] = useState('');

  const [filters, setFilters] = useState({
    country: 'in',
    language: 'en',
    category: 'breaking',
  });

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true' ||
        window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const loadNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    setNextPage(null);
    try {
      const data = await fetchNews(filters);
      setArticles(data.results || []);
      setNextPage(data.nextPage || null);
    } catch (err) {
      setError(err.response?.data?.results?.message || err.message || 'Failed to fetch news');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadMore = useCallback(async () => {
    if (!nextPage || loadingMore) return;
    setLoadingMore(true);
    try {
      const data = await fetchNews({ ...filters, page: nextPage });
      setArticles(prev => [...prev, ...(data.results || [])]);
      setNextPage(data.nextPage || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMore(false);
    }
  }, [filters, nextPage, loadingMore]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((article) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.article_id === article.article_id);
      return exists
        ? prev.filter(f => f.article_id !== article.article_id)
        : [...prev, article];
    });
  }, []);

  const isFavorite = useCallback(
    (articleId) => favorites.some(f => f.article_id === articleId),
    [favorites]
  );

  const filteredArticles = searchQuery.trim()
    ? articles.filter(a =>
        (a.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (a.description || '').toLowerCase().includes(searchQuery.toLowerCase())
      )
    : articles;

  return (
    <NewsContext.Provider
      value={{
        articles: filteredArticles,
        loading,
        error,
        filters,
        setFilters,
        darkMode,
        setDarkMode,
        nextPage,
        loadMore,
        loadingMore,
        favorites,
        toggleFavorite,
        isFavorite,
        searchQuery,
        setSearchQuery,
        retry: loadNews,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error('useNews must be used within NewsProvider');
  return ctx;
}
