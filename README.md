# WaToDo - AI-Powered Urban Guide

WaToDo is a React Native mobile application that acts as a personalized city guide and social network, powered by AI to help users discover and explore urban experiences.

## 🚀 Features

### Core Features
- **AI Assistant**: Personalized recommendations based on user preferences
- **Dynamic Map**: Interactive map with location pins and categories
- **Social Feed**: Reddit-inspired feed with local stories and activities
- **Gamification**: AI Coins, levels, badges, and challenges
- **Onboarding Quiz**: Collects user preferences for personalization

### AI Agent Capabilities
- Query APIs for live data (events, traffic, business hours)
- Suggest places based on context and user preferences
- Learn user patterns and adapt suggestions over time
- Provide personalized reasoning for recommendations

### Gamification System
- **AI Coins**: Earned for activities, reviews, discoveries
- **Urban League**: Weekly challenges and badges
- **Mystery Drops**: Random rewards hidden in the city
- **Digital Ghost Objects**: Leave digital notes at real locations

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── FloatingButton.tsx
│   ├── PinCard.tsx
│   ├── FeedItem.tsx
│   └── GroupCard.tsx
├── contexts/           # React Context providers
│   └── userContext.tsx
├── pages/             # Main app screens
│   ├── Onboarding.tsx
│   ├── Home.tsx
│   ├── Map.tsx
│   ├── Feed.tsx
│   └── Profile.tsx
├── services/          # API and external services
│   └── api.ts
├── types/             # TypeScript type definitions
│   └── index.ts
└── utils/             # Utility functions
    └── gamificationEngine.ts
```

## 🛠️ Technical Stack

- **Frontend**: React Native with Expo
- **Navigation**: React Navigation
- **Maps**: React Native Maps (Google Maps)
- **Styling**: React Native StyleSheet with Linear Gradients
- **State Management**: React Context API
- **Type Safety**: TypeScript

## 📱 Sample AI Responses

### Example 1: Food Query
**User Query**: "Find me a good restaurant"

**AI Response**:
```
Based on your foodie preferences and medium budget, I found some great spots! 
Caru' cu Bere offers traditional Romanian cuisine with live music, while 
Gradina Eden is perfect for a chill coffee break with vegan options. Both 
are within your budget and match your social vibe!

💡 Selected restaurants based on user's food interests, medium budget, and 
social preference. Caru' cu Bere for traditional experience, Gradina Eden 
for casual dining.
```

### Example 2: Cultural Activities Query
**User Query**: "Show me cultural activities"

**AI Response**:
```
Great cultural options for you! The National Art Museum has impressive 
collections and is perfect for your 4-hour time slot. There's also a street 
art walking tour tomorrow that combines culture with exploration - both fit 
your medium budget perfectly.

💡 Selected cultural activities based on user's cultural interests and 
available time. Museum for indoor activity, walking tour for exploration.
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd WaToDo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```
OPENAI_API_KEY=your_openai_api_key_here
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

### API Integration
The app currently uses mock data for the MVP. To integrate with real APIs:

1. **Google Places API**: Replace mock data in `src/services/api.ts`
2. **OpenAI API**: Update the AI agent service with real API calls
3. **Firebase**: Configure Firebase for user management and data storage

## 🎯 MVP Features Implemented

### ✅ Completed
- [x] Onboarding quiz with preference collection
- [x] AI assistant with mock responses
- [x] Dynamic map with location pins
- [x] Social feed with Reddit-inspired design
- [x] User profile with gamification elements
- [x] Bottom tab navigation
- [x] TypeScript type definitions
- [x] Modular component architecture
- [x] Mock data for testing

### 🔄 Future Enhancements
- [ ] Real API integrations (Google Places, OpenAI, Firebase)
- [ ] Push notifications for events and alerts
- [ ] Offline support with local caching
- [ ] Advanced filtering and search
- [ ] Business dashboard for location owners
- [ ] Real-time chat and messaging
- [ ] Augmented reality features
- [ ] Voice commands for AI assistant

## 🎨 Design System

The app uses a consistent design system with:
- **Primary Colors**: Purple gradient (#667eea to #764ba2)
- **Secondary Colors**: Various category-specific colors
- **Typography**: System fonts with consistent sizing
- **Spacing**: 8px grid system
- **Shadows**: Subtle elevation for cards and components

## 📊 Gamification Mechanics

### AI Coins Earning
- Activity completion: 5 coins
- Writing reviews: 8 coins
- Discovering new places: 12 coins
- Attending events: 15 coins

### Level Progression
- XP required increases exponentially
- Levels unlock new features and capabilities
- Ranks: Fresh Explorer → City Newcomer → Neighborhood Explorer → Local Expert → City Master → Urban Legend

### Weekly Challenges
- Explore 5 new places (100 coins)
- Share 3 reviews (75 coins)
- Attend 2 events (150 coins)
- Join 1 new group (50 coins)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by Instagram and Google Maps
- Built with modern React Native best practices
- Designed for urban exploration and social connection
