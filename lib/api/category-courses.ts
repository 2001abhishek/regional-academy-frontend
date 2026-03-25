import { API_BASE } from './config';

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
  const response = await fetch(`${API_BASE}/categories-courses`);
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
  const response = await fetch(`${API_BASE}/categories-courses/${id}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch category course');
  }
  return response.json();
};
