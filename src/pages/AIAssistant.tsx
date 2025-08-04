import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Dimensions,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../contexts/userContext';
import { AIAgentService } from '../services/api';
import { colors, typography, spacing, borderRadius, shadows } from '../theme/colors';

const { width, height } = Dimensions.get('window');

interface AIAssistantProps {
  navigation: any;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ navigation }) => {
  const { user } = useUser();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<any>(null);
  const [suggestedQueries] = useState([
    'Find me a good restaurant',
    'Show me cultural activities',
    'Where can I get coffee?',
    'What\'s happening tonight?',
    'Find hidden gems',
    'Best places for photos',
    'Family-friendly activities',
    'Romantic date spots',
  ]);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const inputAnim = useRef(new Animated.Value(0)).current;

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
  }, []);

  const handleQuerySubmit = async () => {
    if (!query.trim() || !user) return;

    setIsLoading(true);
    try {
      const response = await AIAgentService.queryAI(query, user);
      setAiResponse(response);
      
      // Animate response appearance
      Animated.timing(inputAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } catch (error) {
      console.error('AI query failed:', error);
      Alert.alert('Error', 'Failed to get AI response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestedQuery = (suggestedQuery: string) => {
    setQuery(suggestedQuery);
  };

  const handleLocationPress = (location: any) => {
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

  const renderSuggestedQueries = () => (
    <View style={styles.suggestedContainer}>
      <Text style={styles.suggestedTitle}>Popular Questions</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {suggestedQueries.map((suggestedQuery, index) => (
          <TouchableOpacity
            key={index}
            style={styles.suggestedButton}
            onPress={() => handleSuggestedQuery(suggestedQuery)}
          >
            <Text style={styles.suggestedButtonText}>{suggestedQuery}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderAIResponse = () => {
    if (!aiResponse) return null;

    return (
      <Animated.View 
        style={[
          styles.responseContainer,
          {
            opacity: inputAnim,
            transform: [{ translateY: inputAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0],
            })}],
          }
        ]}
      >
        <View style={styles.responseHeader}>
          <Text style={styles.responseTitle}>AI Assistant</Text>
          <View style={styles.responseBadge}>
            <Text style={styles.responseBadgeText}>AI</Text>
          </View>
        </View>
        
        <Text style={styles.responseMessage}>{aiResponse.personalizedMessage}</Text>
        <Text style={styles.responseReasoning}>{aiResponse.reasoning}</Text>

        {aiResponse.suggestions && aiResponse.suggestions.length > 0 && (
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Suggested Places</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {aiResponse.suggestions.map((location: any, index: number) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionCard}
                  onPress={() => handleLocationPress(location)}
                >
                  <Text style={styles.suggestionName}>{location.name}</Text>
                  <Text style={styles.suggestionType}>{location.type}</Text>
                  <Text style={styles.suggestionRating}>⭐ {location.rating}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </Animated.View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={[colors.primary, colors.gradientEnd]}
        style={styles.header}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Assistant</Text>
        <View style={styles.headerSpacer} />
      </LinearGradient>

      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }
        ]}
      >
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>What would you like to do today?</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Ask me anything about places, events, or activities..."
              placeholderTextColor={colors.textLight}
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                { backgroundColor: query.trim() ? colors.primary : colors.surface }
              ]}
              onPress={handleQuerySubmit}
              disabled={!query.trim() || isLoading}
            >
              <Text style={styles.sendButtonText}>
                {isLoading ? '...' : 'Send'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {renderSuggestedQueries()}
        {renderAIResponse()}
      </Animated.View>
    </KeyboardAvoidingView>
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: typography.fontWeight.bold,
  },
  headerTitle: {
    flex: 1,
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
    marginLeft: -40, // Compensate for back button
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  inputContainer: {
    marginBottom: spacing.xl,
  },
  inputLabel: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    borderWidth: 2,
    borderColor: colors.primary,
    ...shadows.medium,
  },
  textInput: {
    flex: 1,
    padding: spacing.md,
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  sendButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    margin: spacing.sm,
  },
  sendButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
  },
  suggestedContainer: {
    marginBottom: spacing.xl,
  },
  suggestedTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  suggestedButton: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  suggestedButtonText: {
    color: colors.textPrimary,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
  responseContainer: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.medium,
  },
  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  responseTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    flex: 1,
  },
  responseBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.round,
  },
  responseBadgeText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  responseMessage: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  responseReasoning: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: spacing.lg,
  },
  suggestionsContainer: {
    marginTop: spacing.md,
  },
  suggestionsTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  suggestionCard: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginRight: spacing.md,
    width: 150,
    ...shadows.small,
  },
  suggestionName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  suggestionType: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  suggestionRating: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
});

export default AIAssistant;
