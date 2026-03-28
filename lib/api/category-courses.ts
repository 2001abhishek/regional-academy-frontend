import { BACKEND_API_BASE, INTERNAL_API_BASE } from './config';

export interface CategoryCourse {
  id: string;
  courseName: string;
  categoryId: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Fetch all category courses (Public)
 */
export const getCategoryCourses = async (): Promise<CategoryCourse[]> => {
  const isBrowser = typeof window !== 'undefined';
  const url = isBrowser ? `${INTERNAL_API_BASE}/categories-courses` : `${BACKEND_API_BASE}/categories-courses`;

  const response = await fetch(url);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch category courses');
  }
  return response.json();
};

/**
 * Fetch a single category course by ID (Public)
 */
export const getCategoryCourseById = async (id: string): Promise<CategoryCourse> => {
  const isBrowser = typeof window !== 'undefined';
  const url = isBrowser ? `${INTERNAL_API_BASE}/categories-courses/${id}` : `${BACKEND_API_BASE}/categories-courses/${id}`;

  const response = await fetch(url);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch category course');
  }
  return response.json();
};
