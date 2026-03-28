export const getBaseUrl = () => {
  const urlString = process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || 'http://localhost:3001';
  
  // Handle case where .env has multiple comma-separated URLs
  const firstUrl = urlString.split(',')[0].trim();
  
  // Ensure it doesn't end with a slash
  return firstUrl.endsWith('/') ? firstUrl.slice(0, -1) : firstUrl;
};

// Use this for Server-to-Backend calls (SSR/SSG)
export const BACKEND_API_BASE = `${getBaseUrl()}/api`;

// Use this for Browser-to-NextJS calls (Proxy/Middleman)
export const INTERNAL_API_BASE = '/api';

