import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../contexts/userContext';
import { UserPreferences } from '../types';
import { colors, typography, spacing, borderRadius, shadows } from '../theme/colors';

const { width, height } = Dimensions.get('window');

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const { updatePreferences } = useUser();
  const [currentStep, setCurrentStep] = useState(0);
  const [preferences, setPreferences] = useState<Partial<UserPreferences>>({
    budget: 'medium',
    interests: [],
    timeAvailable: 4,
    groupSize: 2,
    vibe: 'social'
  });

  const steps = [
    {
      title: 'WATODO',
      subtitle: 'Stop asking what to do. Start WaToDo.',
      content: 'Let\'s personalize your experience by learning about your preferences.'
    },
    {
      title: 'What\'s your budget?',
      subtitle: 'Choose your spending comfort level',
      options: [
        { label: 'Budget-friendly', value: 'low', icon: '💰' },
        { label: 'Moderate', value: 'medium', icon: '💳' },
        { label: 'Premium', value: 'high', icon: '💎' }
      ]
    },
    {
      title: 'What interests you?',
      subtitle: 'Select all that apply',
      options: [
        { label: 'Food & Dining', value: 'food', icon: '🍽️' },
        { label: 'Culture & Arts', value: 'culture', icon: '🎨' },
        { label: 'Music & Nightlife', value: 'music', icon: '🎵' },
        { label: 'Outdoor Activities', value: 'outdoor', icon: '🌳' },
        { label: 'Shopping', value: 'shopping', icon: '🛍️' },
        { label: 'History & Heritage', value: 'history', icon: '🏛️' }
      ]
    },
    {
      title: 'How much time do you have?',
      subtitle: 'Select your typical free time',
      options: [
        { label: '1-2 hours', value: 2, icon: '⏰' },
        { label: '3-4 hours', value: 4, icon: '🕐' },
        { label: '5-6 hours', value: 6, icon: '🕑' },
        { label: 'Full day', value: 8, icon: '🌅' }
      ]
    },
    {
      title: 'What\'s your group size?',
      subtitle: 'How many people typically join you?',
      options: [
        { label: 'Solo', value: 1, icon: '👤' },
        { label: 'Couple', value: 2, icon: '👫' },
        { label: 'Small group (3-4)', value: 4, icon: '👥' },
        { label: 'Large group (5+)', value: 6, icon: '👨‍👩‍👧‍👦' }
      ]
    },
    {
      title: 'What\'s your vibe?',
      subtitle: 'Choose your preferred atmosphere',
      options: [
        { label: 'Chill & Relaxed', value: 'chill', icon: '😌' },
        { label: 'Adventure & Exploration', value: 'adventure', icon: '🏃‍♂️' },
        { label: 'Social & Lively', value: 'social', icon: '🎉' },
        { label: 'Cultural & Educational', value: 'cultural', icon: '📚' },
        { label: 'Foodie & Culinary', value: 'foodie', icon: '👨‍🍳' }
      ]
    }
  ];

  const handleOptionSelect = (stepIndex: number, value: any) => {
    const step = steps[stepIndex];
    
    if (stepIndex === 1) { // Budget
      setPreferences(prev => ({ ...prev, budget: value }));
    } else if (stepIndex === 2) { // Interests
      const currentInterests = preferences.interests || [];
      const newInterests = currentInterests.includes(value)
        ? currentInterests.filter(interest => interest !== value)
        : [...currentInterests, value];
      setPreferences(prev => ({ ...prev, interests: newInterests }));
    } else if (stepIndex === 3) { // Time
      setPreferences(prev => ({ ...prev, timeAvailable: value }));
    } else if (stepIndex === 4) { // Group size
      setPreferences(prev => ({ ...prev, groupSize: value }));
    } else if (stepIndex === 5) { // Vibe
      setPreferences(prev => ({ ...prev, vibe: value }));
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    if (preferences.interests && preferences.interests.length === 0) {
      Alert.alert('Please select at least one interest');
      return;
    }

    const completePreferences: UserPreferences = {
      budget: preferences.budget as 'low' | 'medium' | 'high',
      interests: preferences.interests || [],
      timeAvailable: preferences.timeAvailable || 4,
      groupSize: preferences.groupSize || 2,
      vibe: preferences.vibe as 'chill' | 'adventure' | 'social' | 'cultural' | 'foodie',
      location: {
        latitude: 44.4268,
        longitude: 26.1025,
        city: 'Bucharest'
      }
    };

    updatePreferences(completePreferences);
    onComplete();
  };

  const handleSkip = () => {
    // Set default preferences and complete onboarding
    const defaultPreferences: UserPreferences = {
      budget: 'medium',
      interests: ['food', 'culture'],
      timeAvailable: 4,
      groupSize: 2,
      vibe: 'social',
      location: {
        latitude: 44.4268,
        longitude: 26.1025,
        city: 'Bucharest'
      }
    };
    
    updatePreferences(defaultPreferences);
    onComplete();
  };

  const renderStep = () => {
    const step = steps[currentStep];
    
    if (currentStep === 0) {
      return (
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>{step.title}</Text>
          <Text style={styles.welcomeSubtitle}>{step.subtitle}</Text>
          <Text style={styles.welcomeText}>{step.content}</Text>
        </View>
      );
    }

    return (
      <View style={styles.stepContainer}>
        <Text style={styles.stepTitle}>{step.title}</Text>
        <Text style={styles.stepSubtitle}>{step.subtitle}</Text>
        
        <View style={styles.optionsContainer}>
          {step.options?.map((option, index) => {
            const isSelected = step.title.includes('interests') 
              ? preferences.interests?.includes(option.value as string)
              : preferences[Object.keys(preferences)[currentStep - 1] as keyof UserPreferences] === option.value;
            
            return (
              <TouchableOpacity
                key={index}
                style={[styles.optionButton, isSelected && styles.optionButtonSelected]}
                onPress={() => handleOptionSelect(currentStep, option.value)}
              >
                <Text style={styles.optionIcon}>{option.icon}</Text>
                <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.gradientEnd]}
      style={styles.container}
    >
      {/* Skip button */}
      <TouchableOpacity
        style={styles.skipButton}
        onPress={handleSkip}
      >
        <Text style={styles.skipButtonText}>Skip</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {renderStep()}
        
        <View style={styles.navigationContainer}>
          {currentStep > 0 && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setCurrentStep(currentStep - 1)}
            >
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleNext}
          >
            <Text style={styles.nextButtonText}>
              {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.progressContainer}>
          {steps.map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                index <= currentStep && styles.progressDotActive
              ]}
            />
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.3)',
  },
  skipButtonText: {
    color: '#000',
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  welcomeTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: '#000',
    textAlign: 'center',
    marginBottom: 10,
  },
  welcomeSubtitle: {
    fontSize: 18,
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.9,
  },
  welcomeText: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 24,
  },
  stepContainer: {
    flex: 1,
    paddingTop: 40,
  },
  stepTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#000',
    textAlign: 'center',
    marginBottom: 10,
  },
  stepSubtitle: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.9,
  },
  optionsContainer: {
    flex: 1,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionButtonSelected: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderColor: '#000',
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  optionLabel: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  optionLabelSelected: {
    fontWeight: '900',
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  backButtonText: {
    color: '#000',
    fontSize: 16,
    opacity: 0.8,
  },
  nextButton: {
    backgroundColor: '#000',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    minWidth: 120,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFD600',
    fontSize: 16,
    fontWeight: '900',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: '#000',
  },
});

export default Onboarding;
