import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Animated
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../contexts/userContext';
import { GamificationEngine } from '../utils/gamificationEngine';
import GroupCard from '../components/GroupCard';
import { colors, typography, spacing, borderRadius, shadows } from '../theme/colors';

const Profile: React.FC = () => {
  const { user, gamificationData, logout } = useUser();
  const [selectedTab, setSelectedTab] = useState<'profile' | 'achievements' | 'groups'>('profile');
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Animate progress bar
    if (user && gamificationData) {
      const progress = (user.level % 10) / 10; // Progress within current level
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 1000,
        useNativeDriver: false,
      }).start();
    }
  }, [user, gamificationData]);

  if (!user || !gamificationData) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const userRank = GamificationEngine.getUserRank(user);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout }
      ]
    );
  };

  const renderProfileTab = () => (
    <Animated.View 
      style={[
        styles.tabContent,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }
      ]}
    >
      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: user.avatar }} style={styles.profileAvatar} />
          <View style={styles.levelBadge}>
            <Text style={styles.levelBadgeText}>{user.level}</Text>
          </View>
        </View>
        <Text style={styles.profileName}>{user.name}</Text>
        <Text style={styles.profileEmail}>{user.email}</Text>
        
        <View style={styles.rankContainer}>
          <Text style={styles.rankTitle}>Urban Rank</Text>
          <Text style={styles.rankText}>{userRank}</Text>
        </View>

        {/* XP Progress Bar */}
        <View style={styles.xpContainer}>
          <View style={styles.xpHeader}>
            <Text style={styles.xpLabel}>Experience Points</Text>
            <Text style={styles.xpValue}>{user.level * 1000} XP</Text>
          </View>
          <View style={styles.xpBarContainer}>
            <Animated.View 
              style={[
                styles.xpBarFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                }
              ]}
            />
          </View>
          <Text style={styles.xpNextLevel}>Next level: {(user.level + 1) * 1000} XP</Text>
        </View>
      </View>

      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{user.aiCoins}</Text>
          <Text style={styles.statLabel}>AI Coins</Text>
          <View style={styles.statIcon}>
            <Text style={styles.statIconText}>💎</Text>
          </View>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{user.badges.length}</Text>
          <Text style={styles.statLabel}>Badges</Text>
          <View style={styles.statIcon}>
            <Text style={styles.statIconText}>🏆</Text>
          </View>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{user.preferences.interests.length}</Text>
          <Text style={styles.statLabel}>Interests</Text>
          <View style={styles.statIcon}>
            <Text style={styles.statIconText}>❤️</Text>
          </View>
        </View>
      </View>

      <View style={styles.preferencesSection}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.preferenceItem}>
          <Text style={styles.preferenceLabel}>Budget:</Text>
          <Text style={styles.preferenceValue}>{user.preferences.budget}</Text>
        </View>
        <View style={styles.preferenceItem}>
          <Text style={styles.preferenceLabel}>Vibe:</Text>
          <Text style={styles.preferenceValue}>{user.preferences.vibe}</Text>
        </View>
        <View style={styles.preferenceItem}>
          <Text style={styles.preferenceLabel}>Group Size:</Text>
          <Text style={styles.preferenceValue}>{user.preferences.groupSize} people</Text>
        </View>
        <View style={styles.preferenceItem}>
          <Text style={styles.preferenceLabel}>Time Available:</Text>
          <Text style={styles.preferenceValue}>{user.preferences.timeAvailable} hours</Text>
        </View>
      </View>

      <View style={styles.interestsSection}>
        <Text style={styles.sectionTitle}>Interests</Text>
        <View style={styles.interestsContainer}>
          {user.preferences.interests.map((interest, index) => (
            <View key={index} style={styles.interestTag}>
              <Text style={styles.interestText}>{interest}</Text>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderAchievementsTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.badgesSection}>
        <Text style={styles.sectionTitle}>Badges Earned</Text>
        <View style={styles.badgesContainer}>
          {user.badges.map((badge, index) => (
            <View key={index} style={styles.badgeItem}>
              <Text style={styles.badgeIcon}>🏆</Text>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.challengesSection}>
        <Text style={styles.sectionTitle}>Weekly Challenges</Text>
        {gamificationData.weeklyChallenges.map((challenge) => (
          <View key={challenge.id} style={styles.challengeItem}>
            <View style={styles.challengeHeader}>
              <Text style={styles.challengeTitle}>{challenge.title}</Text>
              <Text style={styles.challengeReward}>+{challenge.reward} coins</Text>
            </View>
            <Text style={styles.challengeDescription}>{challenge.description}</Text>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${(challenge.progress / challenge.maxProgress) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>
                {challenge.progress}/{challenge.maxProgress}
              </Text>
            </View>
            {challenge.completed && (
              <View style={styles.completedBadge}>
                <Text style={styles.completedText}>✅ Completed</Text>
              </View>
            )}
          </View>
        ))}
      </View>

      <View style={styles.mysteryDropsSection}>
        <Text style={styles.sectionTitle}>Mystery Drops</Text>
        <View style={styles.mysteryDropsContainer}>
          {gamificationData.mysteryDrops.map((drop) => (
            <View key={drop.id} style={styles.mysteryDropItem}>
              <Text style={styles.mysteryDropIcon}>
                {drop.found ? '🎁' : '❓'}
              </Text>
              <Text style={styles.mysteryDropText}>
                {drop.found ? 'Found!' : 'Hidden nearby'}
              </Text>
              <Text style={styles.mysteryDropReward}>+{drop.reward} coins</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const renderGroupsTab = () => (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>Your Groups</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Mock groups data */}
        <GroupCard
          group={{
            id: '1',
            name: 'Foodie Explorers',
            description: 'Discover the best restaurants and cafes in the city',
            category: 'Foodie',
            members: 156,
            avatar: 'https://via.placeholder.com/100',
            tags: ['food', 'restaurants', 'cafes']
          }}
          onPress={() => console.log('Navigate to group')}
        />
        <GroupCard
          group={{
            id: '2',
            name: 'Urban Adventurers',
            description: 'Explore hidden gems and off-the-beaten-path locations',
            category: 'Explorer',
            members: 89,
            avatar: 'https://via.placeholder.com/100',
            tags: ['exploration', 'adventure', 'hidden-gems']
          }}
          onPress={() => console.log('Navigate to group')}
        />
      </ScrollView>
    </View>
  );

  const renderTabButton = (tab: string, label: string, icon: string) => (
    <TouchableOpacity
      style={[styles.tabButton, selectedTab === tab && styles.tabButtonActive]}
      onPress={() => setSelectedTab(tab as any)}
    >
      <Text style={styles.tabIcon}>{icon}</Text>
      <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FFD600', '#FFB300']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Profile</Text>
        <Text style={styles.headerSubtitle}>Your urban journey</Text>
      </LinearGradient>

      <View style={styles.tabContainer}>
        {renderTabButton('profile', 'Profile', '👤')}
        {renderTabButton('achievements', 'Achievements', '🏆')}
        {renderTabButton('groups', 'Groups', '👥')}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {selectedTab === 'profile' && renderProfileTab()}
        {selectedTab === 'achievements' && renderAchievementsTab()}
        {selectedTab === 'groups' && renderGroupsTab()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.white,
    textAlign: 'center',
    opacity: 0.9,
    marginTop: 5,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: '#FFD600',
  },
  tabIcon: {
    fontSize: 16,
    marginBottom: 4,
  },
  tabText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#000000',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  tabContent: {
    paddingVertical: 20,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  rankContainer: {
    backgroundColor: '#FFD600',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  rankText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
  },
  rankTitle: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    marginBottom: 4,
  },
  xpContainer: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginTop: spacing.md,
    ...shadows.medium,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  xpLabel: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
  },
  xpValue: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  xpBarContainer: {
    height: 8,
    backgroundColor: colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.xs,
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  xpNextLevel: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: spacing.xs,
    ...shadows.medium,
    position: 'relative',
  },
  statValue: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
  statIcon: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statIconText: {
    fontSize: typography.fontSize.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  preferencesSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  preferenceLabel: {
    fontSize: 14,
    color: '#666',
  },
  preferenceValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textTransform: 'capitalize',
  },
  interestsSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  interestTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  interestText: {
    fontSize: 12,
    color: '#FFD600',
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: '#ff6b6b',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  badgesSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badgeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    marginBottom: 10,
  },
  badgeIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  challengesSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  challengeItem: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  challengeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  challengeReward: {
    fontSize: 12,
    color: '#FFD600',
    fontWeight: '500',
  },
  challengeDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    marginRight: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFD600',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
  },
  completedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  completedText: {
    fontSize: 10,
    color: '#000000',
    fontWeight: 'bold',
  },
  mysteryDropsSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mysteryDropsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  mysteryDropItem: {
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginRight: 10,
    marginBottom: 10,
    minWidth: 80,
  },
  mysteryDropIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  mysteryDropText: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    marginBottom: 4,
  },
  mysteryDropReward: {
    fontSize: 10,
    color: '#FFD600',
    fontWeight: '500',
  },
});

export default Profile;
