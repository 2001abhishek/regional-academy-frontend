import { BACKEND_API_BASE, INTERNAL_API_BASE } from './config';

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Fetch all categories (Public)
 */
export const getCategories = async (): Promise<Category[]> => {
  const isBrowser = typeof window !== 'undefined';
  const url = isBrowser ? `${INTERNAL_API_BASE}/categories` : `${BACKEND_API_BASE}/categories`;

  const response = await fetch(url);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch categories');
  }
  return response.json();
};

/**
 * Fetch a single category by ID (Public)
 */
export const getCategoryById = async (id: string): Promise<Category> => {
  const isBrowser = typeof window !== 'undefined';
  const url = isBrowser ? `${INTERNAL_API_BASE}/categories/${id}` : `${BACKEND_API_BASE}/categories/${id}`;

  const response = await fetch(url);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch category');
  }
  return response.json();
};
