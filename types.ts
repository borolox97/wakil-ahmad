
export type Page = 'landing' | 'home' | 'map' | 'tickets' | 'planner' | 'sustainability' | 'admin' | 'features';

export interface Ride {
  id: string;
  name: string;
  waitTime: number; // in minutes
  capacity: number;
  status: 'Open' | 'Maintenance' | 'Closed';
  category: 'Thrill' | 'Family' | 'Kids';
  location: string;
  popularityScore: number; // 1-100
}

export interface CrowdData {
  time: string;
  density: number;
  capacity: number;
}

export interface UserPreferences {
  ageGroup: string;
  duration: number;
  preference: 'Thrill' | 'Family' | 'Kids';
}

export interface ItineraryItem {
  time: string;
  activity: string;
  tip: string;
}
