import { BACKEND_API_BASE, INTERNAL_API_BASE } from './config';

export enum TimeSlot {
    MORNING = '10AM-12PM',
    AFTERNOON = '12PM-3PM',
    EVENING = '3PM-6PM',
}

export interface CreateEnquiryPayload {
  name: string;
  email: string;
  country: string;
  state: string;
  contactNumber: string;
  highestQualification: string;
  preferredCategoryId: string;
  preferredCourseId: string;
  preferredTime: TimeSlot;
}

export interface EnquiryResponse {
  id: string;
  name: string;
  email: string;
  country: string;
  state: string;
  contactNumber: string;
  highestQualification: string;
  preferredCategoryId: string;
  preferredCourseId: string;
  preferredTime: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Submit an enquiry form (Public)
 */
export const submitEnquiry = async (payload: CreateEnquiryPayload): Promise<EnquiryResponse> => {
  // If running in browser, hit our Next.js Route Handler middleman instead of NestJS directly
  const isBrowser = typeof window !== 'undefined';
  const url = isBrowser ? `${INTERNAL_API_BASE}/enquiry` : `${BACKEND_API_BASE}/enquiry-form`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to submit enquiry');
  }
  return response.json();
};
