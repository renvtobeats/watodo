import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../contexts/userContext';
import { AIAgentService } from '../services/api';
import { AIResponse, Location, Event } from '../types';
import FloatingButton from '../components/FloatingButton';
import PinCard from '../components/PinCard';

const { width, height } = Dimensions.get('window');

const Home: React.FC = ({ navigation }: any) => {
  const { user, addAiCoins } = useUser();
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [userQuery, setUserQuery] = useState('');

  const defaultQueries = [
    "What can I do today?",
    "Find me a good restaurant",
    "Show me cultural activities",
    "Where can I get coffee?",
    "What's happening tonight?"
  ];

  useEffect(() => {
    // Load personalized suggestions on mount
    if (user && !aiResponse) {
      loadPersonalizedSuggestions();
    }
  }, [user]);

  const loadPersonalizedSuggestions = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      const response = await AIAgentService.getPersonalizedSuggestions(user);
      setAiResponse(response);
      // Only add coins if we don't already have a response
      if (!aiResponse) {
        addAiCoins(response.aiCoinsEarned || 0);
      }
    } catch (error) {
      console.error('Failed to load suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAIQuery = async (query: string) => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      setUserQuery(query);
      setShowAIModal(true);
      
      const response = await AIAgentService.queryAI(query, user);
      setAiResponse(response);
      addAiCoins(response.aiCoinsEarned || 0);
    } catch (error) {
      console.error('AI query failed:', error);
      Alert.alert('Error', 'Failed to get AI response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationPress = (location: Location) => {
    Alert.alert(
      location.name,
      `${location.description}\n\nRating: ${location.rating}/5\nPrice: ${location.price}\nCrowd Level: ${location.crowdLevel}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'View Details', onPress: () => console.log('Navigate to location details') },
        { text: 'Get Directions', onPress: () => console.log('Open directions') }
      ]
    );
  };

  const handleEventPress = (event: Event) => {
    Alert.alert(
      event.title,
      `${event.description}\n\nDate: ${event.startTime.toLocaleDateString()}\nTime: ${event.startTime.toLocaleTimeString()}\nPrice: $${event.price}\nAttendees: ${event.attendees}/${event.capacity}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'View Details', onPress: () => console.log('Navigate to event details') },
        { text: 'Book Now', onPress: () => console.log('Book event') }
      ]
    );
  };

  const renderAIResponse = () => {
    if (!aiResponse) return null;

    return (
      <View style={styles.aiResponseContainer}>
        <View style={styles.aiMessageContainer}>
          <Text style={styles.aiMessageTitle}>🤖 AI Assistant</Text>
          <Text style={styles.aiMessageText}>{aiResponse.personalizedMessage}</Text>
          <Text style={styles.aiReasoningText}>💡 {aiResponse.reasoning}</Text>
        </View>

        {aiResponse.suggestions.length > 0 && (
          <View style={styles.suggestionsContainer}>
            <Text style={styles.sectionTitle}>📍 Suggested Places</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {aiResponse.suggestions.map((location) => (
                <PinCard
                  key={location.id}
                  location={location}
                  onPress={() => handleLocationPress(location)}
                />
              ))}
            </ScrollView>
          </View>
        )}

        {aiResponse.events.length > 0 && (
          <View style={styles.eventsContainer}>
            <Text style={styles.sectionTitle}>🎉 Upcoming Events</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {aiResponse.events.map((event) => (
                <View key={event.id} style={styles.eventCard}>
                  <TouchableOpacity onPress={() => handleEventPress(event)}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventTime}>
                      {event.startTime.toLocaleDateString()} at {event.startTime.toLocaleTimeString()}
                    </Text>
                    <Text style={styles.eventLocation}>{event.location.name}</Text>
                    {event.highlights && event.highlights.length > 0 && (
                      <View style={styles.eventHighlights}>
                        {event.highlights.map((highlight, index) => (
                          <Text key={index} style={styles.eventHighlight}>
                            ✨ {highlight}
                          </Text>
                        ))}
                      </View>
                    )}
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </View>
    );
  };

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActionsGrid}>
        {defaultQueries.map((query, index) => (
          <TouchableOpacity
            key={index}
            style={styles.quickActionButton}
            onPress={() => handleAIQuery(query)}
          >
            <Text style={styles.quickActionText}>{query}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderUserStats = () => (
    <View style={styles.userStatsContainer}>
      <LinearGradient
        colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
        style={styles.userStatsCard}
      >
        <Text style={styles.welcomeText}>
          Welcome back, {user?.name}! 👋
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.level}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.aiCoins}</Text>
            <Text style={styles.statLabel}>AI Coins</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.badges.length}</Text>
            <Text style={styles.statLabel}>Badges</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FFD600', '#FFB300']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>WATODO</Text>
        <Text style={styles.headerSubtitle}>Stop asking what to do. Start WaToDo.</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderUserStats()}
        {renderAIResponse()}
        {renderQuickActions()}
      </ScrollView>

      <FloatingButton
        onPress={() => navigation.navigate('AIAssistant')}
        icon="🤖"
        label="Ask AI"
      />

      <Modal
        visible={showAIModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAIModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>AI Assistant</Text>
              <TouchableOpacity onPress={() => setShowAIModal(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.modalSubtitle}>What would you like to do today?</Text>
              
              <View style={styles.queryButtons}>
                {defaultQueries.map((query, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.queryButton}
                    onPress={() => handleAIQuery(query)}
                    disabled={isLoading}
                  >
                    <Text style={styles.queryButtonText}>{query}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {isLoading && (
                <View style={styles.loadingContainer}>
                  <Text style={styles.loadingText}>🤖 AI is thinking...</Text>
                </View>
              )}

              {aiResponse && userQuery && (
                <View style={styles.modalResponse}>
                  <Text style={styles.modalResponseTitle}>Response to: "{userQuery}"</Text>
                  <Text style={styles.modalResponseText}>{aiResponse.personalizedMessage}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </Modal>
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
    fontSize: 42,
    fontWeight: '900',
    color: '#000000',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 18,
    color: '#000000',
    textAlign: 'center',
    opacity: 0.9,
    marginTop: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  userStatsContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  userStatsCard: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 15,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '900',
    color: '#000000',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#000000',
    opacity: 0.9,
    marginTop: 2,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  aiResponseContainer: {
    marginBottom: 30,
  },
  aiMessageContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  aiMessageTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFD600',
    marginBottom: 10,
  },
  aiMessageText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 10,
  },
  aiReasoningText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  suggestionsContainer: {
    marginBottom: 20,
  },
  eventsContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#333',
    marginBottom: 15,
  },
  eventCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginRight: 15,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#333',
    marginBottom: 5,
  },
  eventTime: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  eventLocation: {
    fontSize: 12,
    color: '#FFD600',
    marginBottom: 5,
  },
  eventHighlights: {
    marginTop: 5,
  },
  eventHighlight: {
    fontSize: 10,
    color: '#ff6b6b',
    marginBottom: 2,
  },
  quickActionsContainer: {
    marginBottom: 30,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    width: '48%',
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: height * 0.6,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#333',
  },
  closeButton: {
    fontSize: 24,
    color: '#666',
  },
  modalBody: {
    flex: 1,
  },
  modalSubtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  queryButtons: {
    marginBottom: 20,
  },
  queryButton: {
    backgroundColor: '#FFD600',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  queryButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '500',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  modalResponse: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  modalResponseTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#333',
    marginBottom: 10,
  },
  modalResponseText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default Home;
