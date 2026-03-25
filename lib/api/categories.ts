import { API_BASE } from './config';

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
  const response = await fetch(`${API_BASE}/categories`);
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
  const response = await fetch(`${API_BASE}/categories/${id}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch category');
  }
  return response.json();
};
