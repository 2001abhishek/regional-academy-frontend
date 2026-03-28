import { BACKEND_API_BASE, INTERNAL_API_BASE } from './config';

export interface Banner {
  id: string;
  instituteId: string;
  bannerUrl: string;
  trademarkUrl: string;
  order: number;
  institute?: {
    name: string;
    slug: string;
  };
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl?: string;
  order: number;
}

/**
 * Fetch all hero banners (Public)
 */
export const getBanners = async (): Promise<Banner[]> => {
  const isBrowser = typeof window !== 'undefined';
  const url = isBrowser ? `${INTERNAL_API_BASE}/home-page/banners` : `${BACKEND_API_BASE}/home-page/banners`;

  const response = await fetch(url);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch banners');
  }
  return response.json();
};

/**
 * Fetch all sponsors/partners (Public)
 */
export const getSponsors = async (): Promise<Sponsor[]> => {
  const isBrowser = typeof window !== 'undefined';
  const url = isBrowser ? `${INTERNAL_API_BASE}/home-page/sponsors` : `${BACKEND_API_BASE}/home-page/sponsors`;

  const response = await fetch(url);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch sponsors');
  }
  return response.json();
};
