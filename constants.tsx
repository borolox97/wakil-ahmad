
import { Ride } from './types';

export const RIDES: Ride[] = [
  { id: '1', name: 'Space Mountain', waitTime: 45, capacity: 1200, status: 'Open', category: 'Thrill', location: 'Tomorrowland', popularityScore: 92 },
  { id: '2', name: 'Splash Mountain', waitTime: 60, capacity: 1500, status: 'Open', category: 'Thrill', location: 'Frontierland', popularityScore: 88 },
  { id: '3', name: 'Pirates of the Caribbean', waitTime: 25, capacity: 2000, status: 'Open', category: 'Family', location: 'Adventureland', popularityScore: 85 },
  { id: '4', name: 'Haunted Mansion', waitTime: 35, capacity: 1800, status: 'Open', category: 'Family', location: 'Liberty Square', popularityScore: 80 },
  { id: '5', name: 'Peter Pan\'s Flight', waitTime: 75, capacity: 800, status: 'Open', category: 'Kids', location: 'Fantasyland', popularityScore: 95 },
  { id: '6', name: 'Seven Dwarfs Mine Train', waitTime: 90, capacity: 1100, status: 'Open', category: 'Family', location: 'Fantasyland', popularityScore: 98 },
  { id: '7', name: 'Big Thunder Mountain', waitTime: 50, capacity: 1600, status: 'Open', category: 'Thrill', location: 'Frontierland', popularityScore: 89 },
  { id: '8', name: 'It\'s a Small World', waitTime: 15, capacity: 2500, status: 'Open', category: 'Kids', location: 'Fantasyland', popularityScore: 70 },
];

export const CROWD_HISTORY = [
  { time: '08:00', density: 20, capacity: 100 },
  { time: '10:00', density: 65, capacity: 100 },
  { time: '12:00', density: 85, capacity: 100 },
  { time: '14:00', density: 92, capacity: 100 },
  { time: '16:00', density: 78, capacity: 100 },
  { time: '18:00', density: 60, capacity: 100 },
  { time: '20:00', density: 40, capacity: 100 },
  { time: '22:00', density: 15, capacity: 100 },
];

export const ECO_METRICS = {
  energySaved: '12,450 kWh',
  waterRecycled: '45,000 Liters',
  carbonOffset: '2.5 Tons',
  treesPlanted: 150
};
