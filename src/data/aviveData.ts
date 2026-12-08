import siteContent from './siteContent.json';

export interface UnitPlan {
  id: string;
  title: string;
  area: string;
  category: 'plunge-pool' | 'sundeck';
  bedrooms: string;
  highlight: string;
  hasPlungePool: boolean;
  officialImage: string;
  officialPreview: string;
}

export interface ConfigRow {
  type: string;
  area: string;
  unitId: string;
}

export interface AmenityItem {
  id: number;
  name: string;
  category: string;
  iconKey:
    | 'yoga'
    | 'spa'
    | 'gym'
    | 'cafe'
    | 'garden'
    | 'jogging'
    | 'pilates'
    | 'pool'
    | 'zumba'
    | 'theatre'
    | 'flexispace'
    | 'library'
    | 'badminton'
    | 'squash'
    | 'pickleball'
    | 'kids'
    | 'pet'
    | 'creche';
}

export interface LocationDistance {
  place: string;
  distance: string;
  driveTime: string;
  category: string;
}

export const SITE_CONTENT = siteContent;
export const NAV_LINKS = siteContent.navigation;
export const OVERVIEW_HIGHLIGHTS = siteContent.overview.highlights;
export const UNIT_PLANS = siteContent.unitPlans as UnitPlan[];
export const CONFIGURATION_ROWS = siteContent.configurations as ConfigRow[];
export const AMENITIES = siteContent.amenities as AmenityItem[];
export const LOCATION_DISTANCES = siteContent.location.landmarks as LocationDistance[];
export const GALLERY_VIDEOS = siteContent.galleryVideos;
export const RERA_NUMBER = siteContent.rera.number;
export const RERA_URL = siteContent.rera.url;
export const PROJECT_ADDRESS = siteContent.rera.address;
export const ABOUT_COPY = siteContent.about.copy;
export const LEGAL_DISCLAIMER = siteContent.rera.disclaimer;
