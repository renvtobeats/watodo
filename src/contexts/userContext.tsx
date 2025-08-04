import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserPreferences, GamificationData } from '../types';

interface UserContextType {
  user: User | null;
  gamificationData: GamificationData | null;
  isLoading: boolean;
  updateUser: (userData: Partial<User>) => void;
  updatePreferences: (preferences: UserPreferences) => void;
  addAiCoins: (amount: number) => void;
  completeChallenge: (challengeId: string) => void;
  findMysteryDrop: (dropId: string) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [gamificationData, setGamificationData] = useState<GamificationData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock user data for MVP
  const mockUser: User = {
    id: '1',
    name: 'Alex Urban',
    email: 'alex@example.com',
    avatar: 'https://via.placeholder.com/100',
    level: 5,
    aiCoins: 1250,
    preferences: {
      budget: 'medium',
      interests: ['food', 'culture', 'music'],
      timeAvailable: 4,
      groupSize: 2,
      vibe: 'social',
      location: {
        latitude: 44.4268,
        longitude: 26.1025,
        city: 'Bucharest'
      }
    },
    groups: ['foodie', 'explorer'],
    badges: ['First Discovery', 'Social Butterfly', 'Foodie Explorer'],
    createdAt: new Date()
  };

  const mockGamificationData: GamificationData = {
    aiCoins: 1250,
    level: 5,
    badges: ['First Discovery', 'Social Butterfly', 'Foodie Explorer'],
    weeklyChallenges: [
      {
        id: '1',
        title: 'Explore 5 New Places',
        description: 'Visit 5 new locations this week',
        reward: 100,
        progress: 3,
        maxProgress: 5,
        completed: false
      },
      {
        id: '2',
        title: 'Share 3 Reviews',
        description: 'Write reviews for 3 places you visit',
        reward: 75,
        progress: 1,
        maxProgress: 3,
        completed: false
      }
    ],
    mysteryDrops: [
      {
        id: '1',
        location: { latitude: 44.4268, longitude: 26.1025 },
        reward: 50,
        found: false
      }
    ]
  };

  useEffect(() => {
    // Simulate loading user data
    const loadUserData = async () => {
      try {
        setIsLoading(true);
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser(mockUser);
        setGamificationData(mockGamificationData);
      } catch (error) {
        console.error('Failed to load user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, []);

  const updateUser = (userData: Partial<User>) => {
    setUser(prevUser => prevUser ? { ...prevUser, ...userData } : null);
  };

  const updatePreferences = (preferences: UserPreferences) => {
    setUser(prevUser => prevUser ? { ...prevUser, preferences } : null);
  };

  const addAiCoins = (amount: number) => {
    if (user && gamificationData) {
      const newUserCoins = user.aiCoins + amount;
      const newGamificationCoins = gamificationData.aiCoins + amount;
      
      setUser(prevUser => prevUser ? { ...prevUser, aiCoins: newUserCoins } : null);
      setGamificationData(prevData => prevData ? { ...prevData, aiCoins: newGamificationCoins } : null);
    }
  };

  const completeChallenge = (challengeId: string) => {
    setGamificationData(prevData => {
      if (!prevData) return prevData;
      
      const updatedChallenges = prevData.weeklyChallenges.map(challenge =>
        challenge.id === challengeId
          ? { ...challenge, completed: true, progress: challenge.maxProgress }
          : challenge
      );
      
      const completedChallenge = prevData.weeklyChallenges.find(c => c.id === challengeId);
      if (completedChallenge) {
        // Update coins separately to avoid loops
        const newUserCoins = user ? user.aiCoins + completedChallenge.reward : 0;
        const newGamificationCoins = prevData.aiCoins + completedChallenge.reward;
        
        setUser(prevUser => prevUser ? { ...prevUser, aiCoins: newUserCoins } : null);
        
        return { ...prevData, aiCoins: newGamificationCoins, weeklyChallenges: updatedChallenges };
      }
      
      return { ...prevData, weeklyChallenges: updatedChallenges };
    });
  };

  const findMysteryDrop = (dropId: string) => {
    setGamificationData(prevData => {
      if (!prevData) return prevData;
      
      const updatedDrops = prevData.mysteryDrops.map(drop =>
        drop.id === dropId ? { ...drop, found: true } : drop
      );
      
      const foundDrop = prevData.mysteryDrops.find(d => d.id === dropId);
      if (foundDrop) {
        // Update coins separately to avoid loops
        const newUserCoins = user ? user.aiCoins + foundDrop.reward : 0;
        const newGamificationCoins = prevData.aiCoins + foundDrop.reward;
        
        setUser(prevUser => prevUser ? { ...prevUser, aiCoins: newUserCoins } : null);
        
        return { ...prevData, aiCoins: newGamificationCoins, mysteryDrops: updatedDrops };
      }
      
      return { ...prevData, mysteryDrops: updatedDrops };
    });
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate login API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUser(mockUser);
      setGamificationData(mockGamificationData);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setGamificationData(null);
    setIsLoading(false);
  };

  const value: UserContextType = {
    user,
    gamificationData,
    isLoading,
    updateUser,
    updatePreferences,
    addAiCoins,
    completeChallenge,
    findMysteryDrop,
    login,
    logout
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
