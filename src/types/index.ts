export interface UserPreferences {
  budget: 'low' | 'medium' | 'high';
  interests: string[];
  timeAvailable: number; // in hours
  groupSize: number;
  vibe: 'chill' | 'adventure' | 'social' | 'cultural' | 'foodie';
  location: {
    latitude: number;
    longitude: number;
    city: string;
  };
}

export interface Location {
  id: string;
  name: string;
  type: 'restaurant' | 'cafe' | 'bar' | 'event' | 'attraction' | 'safety_alert';
  coordinates: {
    latitude: number;
    longitude: number;
  };
  address: string;
  rating?: number;
  price?: 'low' | 'medium' | 'high';
  description: string;
  images?: string[];
  openingHours?: string;
  crowdLevel?: 'low' | 'medium' | 'high';
  specialOffers?: string[];
  tags: string[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  location: Location;
  startTime: Date;
  endTime: Date;
  price?: number;
  capacity?: number;
  attendees?: number;
  category: string;
  organizer: string;
  highlights?: string[]; // e.g., "25% OFF today", "Spoken Word @ 8PM"
}

export interface FeedItem {
  id: string;
  type: 'story' | 'activity' | 'alert' | 'review';
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    level: number;
  };
  location?: Location;
  timestamp: Date;
  likes: number;
  comments: number;
  images?: string[];
  tags: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  level: number;
  aiCoins: number;
  preferences: UserPreferences;
  groups: string[];
  badges: string[];
  createdAt: Date;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  category: 'Foodie' | 'Explorer' | 'Nightlife' | 'Creative' | 'Fitness' | 'Family';
  members: number;
  avatar: string;
  tags: string[];
}

export interface AIResponse {
  suggestions: Location[];
  events: Event[];
  personalizedMessage: string;
  reasoning: string;
  aiCoinsEarned?: number;
}

export interface GamificationData {
  aiCoins: number;
  level: number;
  badges: string[];
  weeklyChallenges: Challenge[];
  mysteryDrops: MysteryDrop[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  reward: number;
  progress: number;
  maxProgress: number;
  completed: boolean;
}

export interface MysteryDrop {
  id: string;
  location: {
    latitude: number;
    longitude: number;
  };
  reward: number;
  found: boolean;
}

export interface DigitalGhost {
  id: string;
  location: {
    latitude: number;
    longitude: number;
  };
  content: string;
  type: 'note' | 'photo' | 'audio';
  author: string;
  createdAt: Date;
  expiresAt?: Date;
}
