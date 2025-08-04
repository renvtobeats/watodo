import { User, Location, Event, AIResponse, UserPreferences } from '../types';

// Mock data for MVP
const mockLocations: Location[] = [
  {
    id: '1',
    name: 'Caru\' cu Bere',
    type: 'restaurant',
    coordinates: { latitude: 44.4319, longitude: 26.1017 },
    address: 'Strada Stavropoleos 5, București',
    rating: 4.5,
    price: 'medium',
    description: 'Historic restaurant with traditional Romanian cuisine and live music',
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400'
    ],
    mainImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
    openingHours: '11:00-23:00',
    crowdLevel: 'medium',
    specialOffers: ['25% OFF today', 'Live music @ 8PM'],
    tags: ['traditional', 'romanian', 'live-music', 'historic']
  },
  {
    id: '2',
    name: 'Gradina Eden',
    type: 'cafe',
    coordinates: { latitude: 44.4268, longitude: 26.1025 },
    address: 'Strada C.A. Rosetti 9, București',
    rating: 4.3,
    price: 'low',
    description: 'Cozy garden cafe with great coffee and vegan options',
    images: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400',
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400'
    ],
    mainImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400',
    openingHours: '08:00-22:00',
    crowdLevel: 'low',
    specialOffers: ['Free coffee with pastry'],
    tags: ['vegan', 'coffee', 'garden', 'chill']
  },
  {
    id: '3',
    name: 'Control Club',
    type: 'bar',
    coordinates: { latitude: 44.4289, longitude: 26.1034 },
    address: 'Strada Constantin Mille 4, București',
    rating: 4.7,
    price: 'medium',
    description: 'Alternative music venue and bar with underground vibes',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400'
    ],
    mainImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    openingHours: '18:00-04:00',
    crowdLevel: 'high',
    specialOffers: ['Live DJ tonight', 'Happy Hour 18:00-20:00'],
    tags: ['music', 'alternative', 'nightlife', 'underground']
  },
  {
    id: '4',
    name: 'Muzeul Național de Artă',
    type: 'attraction',
    coordinates: { latitude: 44.4378, longitude: 26.0975 },
    address: 'Calea Victoriei 49-53, București',
    rating: 4.6,
    price: 'low',
    description: 'National Art Museum with impressive Romanian and European collections',
    images: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
      'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400'
    ],
    mainImage: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400',
    openingHours: '10:00-18:00',
    crowdLevel: 'low',
    specialOffers: ['Free entry on first Sunday'],
    tags: ['museum', 'art', 'culture', 'historic']
  },
  {
    id: '5',
    name: 'Spoken Word Night',
    type: 'event',
    coordinates: { latitude: 44.4268, longitude: 26.1025 },
    address: 'Gradina Eden, Strada C.A. Rosetti 9',
    rating: 4.4,
    price: 'low',
    description: 'Monthly spoken word poetry event with local artists',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400',
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400'
    ],
    mainImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    openingHours: '19:00-22:00',
    crowdLevel: 'medium',
    specialOffers: ['Open mic available', 'Free entry'],
    tags: ['poetry', 'culture', 'local-artists', 'community']
  }
];

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Jazz Night at Control Club',
    description: 'Live jazz performance featuring local musicians',
    location: mockLocations[2],
    startTime: new Date('2024-01-15T20:00:00'),
    endTime: new Date('2024-01-15T23:00:00'),
    price: 25,
    capacity: 100,
    attendees: 45,
    category: 'music',
    organizer: 'Control Club',
    highlights: ['Live jazz', 'Local musicians', 'Cocktail specials']
  },
  {
    id: '2',
    title: 'Street Art Walking Tour',
    description: 'Explore Bucharest\'s vibrant street art scene',
    location: mockLocations[1],
    startTime: new Date('2024-01-16T14:00:00'),
    endTime: new Date('2024-01-16T16:00:00'),
    price: 15,
    capacity: 20,
    attendees: 12,
    category: 'culture',
    organizer: 'Urban Art Collective',
    highlights: ['Street art', 'Walking tour', 'Local guide']
  }
];

// AI Agent Service
export class AIAgentService {
  private static readonly API_BASE_URL = 'https://api.openai.com/v1/chat/completions';
  private static readonly API_KEY = process.env.OPENAI_API_KEY || 'mock-key';

  // Main AI query method
  static async queryAI(
    userQuery: string,
    user: User,
    context?: {
      currentLocation?: { latitude: number; longitude: number };
      weather?: string;
      timeOfDay?: string;
    }
  ): Promise<AIResponse> {
    try {
      // For MVP, we'll use mock responses based on the query
      const mockResponse = this.generateMockAIResponse(userQuery, user, context);
      return mockResponse;
    } catch (error) {
      console.error('AI query failed:', error);
      throw new Error('Failed to get AI response');
    }
  }

  // Generate mock AI responses for MVP
  private static generateMockAIResponse(
    query: string,
    user: User,
    context?: {
      currentLocation?: { latitude: number; longitude: number };
      weather?: string;
      timeOfDay?: string;
    }
  ): AIResponse {
    const queryLower = query.toLowerCase();
    
    // Sample AI responses based on different query types
    if (queryLower.includes('food') || queryLower.includes('eat') || queryLower.includes('restaurant')) {
      return {
        suggestions: [mockLocations[0], mockLocations[1]],
        events: [],
        personalizedMessage: `Based on your foodie preferences and medium budget, I found some great spots! Caru' cu Bere offers traditional Romanian cuisine with live music, while Gradina Eden is perfect for a chill coffee break with vegan options. Both are within your budget and match your social vibe!`,
        reasoning: 'Selected restaurants based on user\'s food interests, medium budget, and social preference. Caru\' cu Bere for traditional experience, Gradina Eden for casual dining.',
        aiCoinsEarned: 10
      };
    }

    if (queryLower.includes('music') || queryLower.includes('nightlife') || queryLower.includes('bar')) {
      return {
        suggestions: [mockLocations[2]],
        events: [mockEvents[0]],
        personalizedMessage: `Perfect timing for some nightlife! Control Club has a live jazz night tonight that fits your social vibe. It's an alternative music venue with underground vibes - exactly what you're looking for. The crowd is lively but not overwhelming for your group size.`,
        reasoning: 'Matched user\'s social preference with live music event. Control Club offers alternative music which aligns with cultural interests.',
        aiCoinsEarned: 15
      };
    }

    if (queryLower.includes('culture') || queryLower.includes('museum') || queryLower.includes('art')) {
      return {
        suggestions: [mockLocations[3]],
        events: [mockEvents[1]],
        personalizedMessage: `Great cultural options for you! The National Art Museum has impressive collections and is perfect for your 4-hour time slot. There\'s also a street art walking tour tomorrow that combines culture with exploration - both fit your medium budget perfectly.`,
        reasoning: 'Selected cultural activities based on user\'s cultural interests and available time. Museum for indoor activity, walking tour for exploration.',
        aiCoinsEarned: 12
      };
    }

    if (queryLower.includes('coffee') || queryLower.includes('cafe') || queryLower.includes('chill')) {
      return {
        suggestions: [mockLocations[1]],
        events: [],
        personalizedMessage: `For a chill coffee experience, Gradina Eden is perfect! It's a cozy garden cafe with great coffee and vegan options. The crowd level is low, making it ideal for your group size. Plus, they have a special offer on coffee with pastry today!`,
        reasoning: 'Selected cafe based on chill vibe preference and low crowd level. Garden setting provides relaxed atmosphere.',
        aiCoinsEarned: 8
      };
    }

    // Default response for general queries
    return {
      suggestions: mockLocations.slice(0, 3),
      events: mockEvents,
      personalizedMessage: `Here are some great options for your day in Bucharest! I've selected places that match your social vibe and medium budget. From traditional dining to cultural experiences, there's something for everyone in your group.`,
      reasoning: 'Provided diverse options covering food, culture, and entertainment based on user preferences and location.',
      aiCoinsEarned: 5
    };
  }

  // Get personalized suggestions based on user preferences
  static async getPersonalizedSuggestions(user: User): Promise<AIResponse> {
    const { preferences } = user;
    
    // Filter locations based on user preferences
    const filteredLocations = mockLocations.filter(location => {
      // Budget filter
      if (preferences.budget === 'low' && location.price === 'high') return false;
      if (preferences.budget === 'high' && location.price === 'low') return false;
      
      // Vibe filter
      if (preferences.vibe === 'chill' && location.tags.includes('nightlife')) return false;
      if (preferences.vibe === 'adventure' && location.tags.includes('chill')) return false;
      
      return true;
    });

    return {
      suggestions: filteredLocations.slice(0, 3),
      events: mockEvents.slice(0, 2),
      personalizedMessage: `Based on your ${preferences.vibe} vibe and ${preferences.budget} budget, here are some perfect matches for your ${preferences.timeAvailable}-hour adventure!`,
      reasoning: `Filtered locations based on user's ${preferences.budget} budget, ${preferences.vibe} vibe, and ${preferences.timeAvailable} hour time constraint.`,
      aiCoinsEarned: 10
    };
  }

  // Get premium AI suggestions (costs AI coins)
  static async getPremiumSuggestions(user: User, feature: string): Promise<AIResponse> {
    // This would integrate with real AI APIs in production
    const premiumResponse = {
      suggestions: mockLocations.filter(l => l.rating && l.rating > 4.5),
      events: mockEvents,
      personalizedMessage: `Here are the top-rated hidden gems in your area! These premium suggestions are carefully curated based on your preferences and local insider knowledge.`,
      reasoning: 'Premium suggestions use advanced AI algorithms and local insider data to find the best hidden spots.',
      aiCoinsEarned: 0
    };

    return premiumResponse;
  }
}

// Location Service
export class LocationService {
  static async getNearbyLocations(
    latitude: number,
    longitude: number,
    radius: number = 5000
  ): Promise<Location[]> {
    // Mock implementation - in production this would call Google Places API
    return mockLocations.filter(location => {
      const distance = this.calculateDistance(
        { latitude, longitude },
        location.coordinates
      );
      return distance <= radius / 1000; // Convert to km
    });
  }

  static async getLocationDetails(locationId: string): Promise<Location | null> {
    return mockLocations.find(location => location.id === locationId) || null;
  }

  private static calculateDistance(
    point1: { latitude: number; longitude: number },
    point2: { latitude: number; longitude: number }
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(point2.latitude - point1.latitude);
    const dLon = this.toRadians(point2.longitude - point1.longitude);
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(this.toRadians(point1.latitude)) * Math.cos(this.toRadians(point2.latitude)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }
}

// Event Service
export class EventService {
  static async getUpcomingEvents(
    latitude: number,
    longitude: number,
    radius: number = 10000
  ): Promise<Event[]> {
    // Mock implementation - in production this would call Eventbrite API
    return mockEvents.filter(event => {
      const distance = LocationService['calculateDistance'](
        { latitude, longitude },
        event.location.coordinates
      );
      return distance <= radius / 1000;
    });
  }

  static async getEventDetails(eventId: string): Promise<Event | null> {
    return mockEvents.find(event => event.id === eventId) || null;
  }
}

// Firebase Service (mock implementation)
export class FirebaseService {
  static async saveUserData(user: User): Promise<void> {
    // Mock implementation
    console.log('Saving user data:', user);
  }

  static async getUserData(userId: string): Promise<User | null> {
    // Mock implementation
    return null;
  }

  static async updateUserPreferences(userId: string, preferences: UserPreferences): Promise<void> {
    // Mock implementation
    console.log('Updating user preferences:', preferences);
  }
}
