import axios from 'axios';

const BASE_URL = 'https://newsdata.io/api/1/latest';
const API_KEY = import.meta.env.VITE_NEWS_API_KEY || 'YOUR_API_KEY';

export async function fetchNews({ country = 'in', language = 'en', category = 'breaking', page = null } = {}) {
  const params = {
    apikey: API_KEY,
    country,
    language,
    category,
    removeduplicate: 1,
  };

  if (page) {
    params.page = page;
  }

  const response = await axios.get(BASE_URL, { params });
  return response.data;
}
