export const getBaseUrl = () => {
  const urlString = process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || 'http://localhost:3001';
  
  // Handle case where .env has multiple comma-separated URLs
  const firstUrl = urlString.split(',')[0].trim();
  
  // Ensure it doesn't end with a slash
  return firstUrl.endsWith('/') ? firstUrl.slice(0, -1) : firstUrl;
};

export const API_BASE = `${getBaseUrl()}/api`;

