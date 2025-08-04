import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../contexts/userContext';
import { FeedItem } from '../types';
import FeedItemComponent from '../components/FeedItem';

const Feed: React.FC = () => {
  const { user } = useUser();
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [selectedTab, setSelectedTab] = useState<'personal' | 'global' | 'alerts'>('personal');
  const [refreshing, setRefreshing] = useState(false);

  // Mock feed data
  const mockFeedItems: FeedItem[] = [
    {
      id: '1',
      type: 'story',
      title: 'Amazing coffee at Gradina Eden!',
      content: 'Just discovered this hidden gem in the heart of Bucharest. The garden atmosphere is perfect for a chill afternoon. Highly recommend their vegan pastries! ☕🌿',
      author: {
        id: 'user1',
        name: 'Maria Explorer',
        avatar: 'https://via.placeholder.com/50',
        level: 8
      },
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      likes: 24,
      comments: 5,
      images: ['https://via.placeholder.com/300x200'],
      tags: ['coffee', 'vegan', 'garden', 'chill']
    },
    {
      id: '2',
      type: 'activity',
      title: 'Jazz Night at Control Club',
      content: 'Incredible live jazz performance tonight! The atmosphere was electric and the musicians were top-notch. If you love jazz, don\'t miss their next event! 🎷🎵',
      author: {
        id: 'user2',
        name: 'Alex Music',
        avatar: 'https://via.placeholder.com/50',
        level: 12
      },
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      likes: 18,
      comments: 3,
      images: ['https://via.placeholder.com/300x200'],
      tags: ['jazz', 'live-music', 'nightlife']
    },
    {
      id: '3',
      type: 'alert',
      title: 'Traffic Alert: Construction on Calea Victoriei',
      content: 'Heavy construction work on Calea Victoriei between 10 AM and 6 PM. Expect delays if you\'re heading to the National Art Museum. Consider alternative routes! 🚧',
      author: {
        id: 'system',
        name: 'WaToDo Alerts',
        avatar: 'https://via.placeholder.com/50',
        level: 1
      },
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      likes: 5,
      comments: 2,
      tags: ['traffic', 'construction', 'alert']
    },
    {
      id: '4',
      type: 'review',
      title: 'Caru\' cu Bere - Traditional Romanian Experience',
      content: 'Visited this historic restaurant and was blown away by the traditional Romanian cuisine. The live music added to the authentic atmosphere. A must-visit for anyone wanting to experience local culture! 🇷🇴🍽️',
      author: {
        id: 'user3',
        name: 'Cultural Explorer',
        avatar: 'https://via.placeholder.com/50',
        level: 15
      },
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      likes: 31,
      comments: 8,
      images: ['https://via.placeholder.com/300x200'],
      tags: ['romanian', 'traditional', 'live-music', 'historic']
    },
    {
      id: '5',
      type: 'story',
      title: 'Street Art Walking Tour',
      content: 'Just completed the street art walking tour and it was incredible! So many hidden murals and amazing artists. The guide was knowledgeable and passionate. Perfect for art lovers! 🎨🚶‍♀️',
      author: {
        id: 'user4',
        name: 'Art Lover',
        avatar: 'https://via.placeholder.com/50',
        level: 6
      },
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
      likes: 15,
      comments: 4,
      images: ['https://via.placeholder.com/300x200'],
      tags: ['street-art', 'walking-tour', 'culture']
    }
  ];

  useEffect(() => {
    if (user) {
      loadFeedData();
    }
  }, [selectedTab, user]);

  const loadFeedData = () => {
    // Filter feed items based on selected tab
    let filteredItems: FeedItem[] = [];
    
    switch (selectedTab) {
      case 'personal':
        // Show items from user's interests and nearby locations
        filteredItems = mockFeedItems.filter(item => 
          item.tags.some(tag => user?.preferences.interests.includes(tag))
        );
        break;
      case 'global':
        // Show all items
        filteredItems = mockFeedItems;
        break;
      case 'alerts':
        // Show only alert type items
        filteredItems = mockFeedItems.filter(item => item.type === 'alert');
        break;
    }
    
    setFeedItems(filteredItems);
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      loadFeedData();
      setRefreshing(false);
    }, 1000);
  };

  const handleLike = (itemId: string) => {
    setFeedItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, likes: item.likes + 1 }
          : item
      )
    );
  };

  const handleComment = (itemId: string) => {
    Alert.prompt(
      'Add Comment',
      'Write your comment:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Post',
          onPress: (comment) => {
            if (comment) {
              setFeedItems(prevItems =>
                prevItems.map(item =>
                  item.id === itemId
                    ? { ...item, comments: item.comments + 1 }
                    : item
                )
              );
            }
          }
        }
      ]
    );
  };

  const renderTabButton = (tab: 'personal' | 'global' | 'alerts', label: string, icon: string) => (
    <TouchableOpacity
      style={[styles.tabButton, selectedTab === tab && styles.tabButtonActive]}
      onPress={() => setSelectedTab(tab)}
    >
      <Text style={styles.tabIcon}>{icon}</Text>
      <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>📱</Text>
      <Text style={styles.emptyStateTitle}>No posts yet</Text>
      <Text style={styles.emptyStateText}>
        {selectedTab === 'personal' 
          ? 'Follow more interests to see personalized content'
          : selectedTab === 'alerts'
          ? 'No alerts at the moment'
          : 'Be the first to share something!'
        }
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FFD600', '#FFB300']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Feed</Text>
        <Text style={styles.headerSubtitle}>Discover what's happening</Text>
      </LinearGradient>

      <View style={styles.tabContainer}>
        {renderTabButton('personal', 'Personal', '👤')}
        {renderTabButton('global', 'Global', '🌍')}
        {renderTabButton('alerts', 'Alerts', '⚠️')}
      </View>

      <ScrollView
        style={styles.feedContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {feedItems.length > 0 ? (
          feedItems.map((item) => (
            <FeedItemComponent
              key={item.id}
              item={item}
              onLike={() => handleLike(item.id)}
              onComment={() => handleComment(item.id)}
            />
          ))
        ) : (
          renderEmptyState()
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#000000',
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
  feedContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default Feed;
