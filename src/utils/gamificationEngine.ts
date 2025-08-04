import { User, Location, Event, Challenge, MysteryDrop } from '../types';

export class GamificationEngine {
  private static readonly XP_PER_ACTIVITY = 10;
  private static readonly XP_PER_REVIEW = 15;
  private static readonly XP_PER_DISCOVERY = 20;
  private static readonly XP_PER_EVENT_ATTENDANCE = 25;
  private static readonly COINS_PER_ACTIVITY = 5;
  private static readonly COINS_PER_REVIEW = 8;
  private static readonly COINS_PER_DISCOVERY = 12;
  private static readonly COINS_PER_EVENT_ATTENDANCE = 15;

  // Calculate XP needed for next level
  static calculateXPForLevel(level: number): number {
    return Math.floor(100 * Math.pow(1.5, level - 1));
  }

  // Calculate total XP from current level and progress
  static calculateTotalXP(level: number, currentXP: number): number {
    let totalXP = currentXP;
    for (let i = 1; i < level; i++) {
      totalXP += this.calculateXPForLevel(i);
    }
    return totalXP;
  }

  // Award XP and coins for completing an activity
  static awardActivityCompletion(user: User, activity: Location | Event): {
    xpGained: number;
    coinsGained: number;
    newLevel?: number;
  } {
    const xpGained = this.XP_PER_ACTIVITY;
    const coinsGained = this.COINS_PER_ACTIVITY;
    
    const currentXP = this.calculateTotalXP(user.level, user.aiCoins); // Using aiCoins as XP for simplicity
    const newTotalXP = currentXP + xpGained;
    
    let newLevel = user.level;
    let remainingXP = newTotalXP;
    
    // Calculate new level
    for (let level = 1; level <= 100; level++) {
      const xpForLevel = this.calculateXPForLevel(level);
      if (remainingXP >= xpForLevel) {
        remainingXP -= xpForLevel;
        newLevel = level + 1;
      } else {
        break;
      }
    }

    return {
      xpGained,
      coinsGained,
      newLevel: newLevel > user.level ? newLevel : undefined
    };
  }

  // Award XP and coins for writing a review
  static awardReview(user: User, location: Location): {
    xpGained: number;
    coinsGained: number;
    newLevel?: number;
  } {
    const xpGained = this.XP_PER_REVIEW;
    const coinsGained = this.COINS_PER_REVIEW;
    
    const currentXP = this.calculateTotalXP(user.level, user.aiCoins);
    const newTotalXP = currentXP + xpGained;
    
    let newLevel = user.level;
    let remainingXP = newTotalXP;
    
    for (let level = 1; level <= 100; level++) {
      const xpForLevel = this.calculateXPForLevel(level);
      if (remainingXP >= xpForLevel) {
        remainingXP -= xpForLevel;
        newLevel = level + 1;
      } else {
        break;
      }
    }

    return {
      xpGained,
      coinsGained,
      newLevel: newLevel > user.level ? newLevel : undefined
    };
  }

  // Award XP and coins for discovering a new location
  static awardDiscovery(user: User, location: Location): {
    xpGained: number;
    coinsGained: number;
    newLevel?: number;
    badge?: string;
  } {
    const xpGained = this.XP_PER_DISCOVERY;
    const coinsGained = this.COINS_PER_DISCOVERY;
    
    const currentXP = this.calculateTotalXP(user.level, user.aiCoins);
    const newTotalXP = currentXP + xpGained;
    
    let newLevel = user.level;
    let remainingXP = newTotalXP;
    
    for (let level = 1; level <= 100; level++) {
      const xpForLevel = this.calculateXPForLevel(level);
      if (remainingXP >= xpForLevel) {
        remainingXP -= xpForLevel;
        newLevel = level + 1;
      } else {
        break;
      }
    }

    // Check for discovery badges
    let badge: string | undefined;
    const discoveryCount = user.badges.filter(b => b.includes('Discovery')).length;
    
    if (discoveryCount === 0) {
      badge = 'First Discovery';
    } else if (discoveryCount === 4) {
      badge = 'Explorer';
    } else if (discoveryCount === 9) {
      badge = 'Adventure Seeker';
    }

    return {
      xpGained,
      coinsGained,
      newLevel: newLevel > user.level ? newLevel : undefined,
      badge
    };
  }

  // Award XP and coins for attending an event
  static awardEventAttendance(user: User, event: Event): {
    xpGained: number;
    coinsGained: number;
    newLevel?: number;
  } {
    const xpGained = this.XP_PER_EVENT_ATTENDANCE;
    const coinsGained = this.COINS_PER_EVENT_ATTENDANCE;
    
    const currentXP = this.calculateTotalXP(user.level, user.aiCoins);
    const newTotalXP = currentXP + xpGained;
    
    let newLevel = user.level;
    let remainingXP = newTotalXP;
    
    for (let level = 1; level <= 100; level++) {
      const xpForLevel = this.calculateXPForLevel(level);
      if (remainingXP >= xpForLevel) {
        remainingXP -= xpForLevel;
        newLevel = level + 1;
      } else {
        break;
      }
    }

    return {
      xpGained,
      coinsGained,
      newLevel: newLevel > user.level ? newLevel : undefined
    };
  }

  // Generate weekly challenges
  static generateWeeklyChallenges(user: User): Challenge[] {
    const challenges: Challenge[] = [
      {
        id: 'weekly-1',
        title: 'Explore 5 New Places',
        description: 'Visit 5 new locations this week',
        reward: 100,
        progress: 0,
        maxProgress: 5,
        completed: false
      },
      {
        id: 'weekly-2',
        title: 'Share 3 Reviews',
        description: 'Write reviews for 3 places you visit',
        reward: 75,
        progress: 0,
        maxProgress: 3,
        completed: false
      },
      {
        id: 'weekly-3',
        title: 'Attend 2 Events',
        description: 'Participate in 2 events this week',
        reward: 150,
        progress: 0,
        maxProgress: 2,
        completed: false
      },
      {
        id: 'weekly-4',
        title: 'Join 1 New Group',
        description: 'Become a member of a new interest group',
        reward: 50,
        progress: 0,
        maxProgress: 1,
        completed: false
      }
    ];

    return challenges;
  }

  // Generate mystery drops
  static generateMysteryDrops(cityCenter: { latitude: number; longitude: number }): MysteryDrop[] {
    const drops: MysteryDrop[] = [];
    const numDrops = Math.floor(Math.random() * 3) + 2; // 2-4 drops

    for (let i = 0; i < numDrops; i++) {
      // Generate random location within 5km of city center
      const latOffset = (Math.random() - 0.5) * 0.045; // ~5km
      const lngOffset = (Math.random() - 0.5) * 0.045;
      
      drops.push({
        id: `drop-${Date.now()}-${i}`,
        location: {
          latitude: cityCenter.latitude + latOffset,
          longitude: cityCenter.longitude + lngOffset
        },
        reward: Math.floor(Math.random() * 50) + 25, // 25-75 coins
        found: false
      });
    }

    return drops;
  }

  // Check if user is near a mystery drop
  static checkMysteryDropProximity(
    userLocation: { latitude: number; longitude: number },
    mysteryDrops: MysteryDrop[]
  ): MysteryDrop | null {
    const PROXIMITY_THRESHOLD = 0.001; // ~100 meters

    for (const drop of mysteryDrops) {
      if (drop.found) continue;

      const distance = this.calculateDistance(userLocation, drop.location);
      if (distance <= PROXIMITY_THRESHOLD) {
        return drop;
      }
    }

    return null;
  }

  // Calculate distance between two coordinates (Haversine formula)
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

  // Get user's current rank based on level and activity
  static getUserRank(user: User): string {
    if (user.level >= 20) return 'Urban Legend';
    if (user.level >= 15) return 'City Master';
    if (user.level >= 10) return 'Local Expert';
    if (user.level >= 5) return 'Neighborhood Explorer';
    if (user.level >= 2) return 'City Newcomer';
    return 'Fresh Explorer';
  }

  // Calculate AI coins cost for premium features
  static getAICoinsCost(feature: string): number {
    const costs = {
      'top3HiddenSpots': 100,
      'feedBoost': 50,
      'premiumSuggestion': 75,
      'exclusiveEvent': 200,
      'customRoute': 150
    };
    return costs[feature as keyof typeof costs] || 0;
  }
}
