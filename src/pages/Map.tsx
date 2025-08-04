import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
  Animated
} from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../contexts/userContext';
import { LocationService, EventService } from '../services/api';
import { Location, Event } from '../types';
import PinCard from '../components/PinCard';
import FloatingButton from '../components/FloatingButton';
import { colors, typography, spacing, borderRadius, shadows } from '../theme/colors';

const { width, height } = Dimensions.get('window');

const Map: React.FC = () => {
  const { user } = useUser();
  const mapRef = useRef<MapView>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  
  const [locations, setLocations] = useState<Location[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showCardList, setShowCardList] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [mapReady, setMapReady] = useState(false);
  
  // Heatmap data for crowd density
  const heatmapData = [
    { latitude: 44.4268, longitude: 26.1025, weight: 0.8 }, // Old Town center
    { latitude: 44.4280, longitude: 26.1040, weight: 0.6 }, // Gradina Eden area
    { latitude: 44.4250, longitude: 26.1000, weight: 0.9 }, // Control Club area
    { latitude: 44.4300, longitude: 26.1060, weight: 0.4 }, // Museum area
    { latitude: 44.4500, longitude: 26.0800, weight: 0.3 }, // Herastrau Park
  ];

  const categories = [
    { id: 'all', name: 'All', icon: '📍' },
    { id: 'restaurant', name: 'Food', icon: '🍽️' },
    { id: 'cafe', name: 'Coffee', icon: '☕' },
    { id: 'bar', name: 'Drinks', icon: '🍺' },
    { id: 'event', name: 'Events', icon: '🎉' },
    { id: 'attraction', name: 'Attractions', icon: '🏛️' },
    { id: 'safety_alert', name: 'Alerts', icon: '⚠️' }
  ];

  useEffect(() => {
    if (user) {
      loadMapData();
    }
  }, [user]);

  useEffect(() => {
    if (mapReady) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [mapReady]);

  useEffect(() => {
    if (mapReady) {
      // Animate map entrance
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [mapReady]);

  const handleMapReady = () => {
    setMapReady(true);
  };

  const loadMapData = async () => {
    if (!user) return;

    try {
      const userLocation = user.preferences.location;
      const nearbyLocations = await LocationService.getNearbyLocations(
        userLocation.latitude,
        userLocation.longitude,
        5000
      );
      const upcomingEvents = await EventService.getUpcomingEvents(
        userLocation.latitude,
        userLocation.longitude,
        10000
      );

      setLocations(nearbyLocations);
      setEvents(upcomingEvents);
    } catch (error) {
      console.error('Failed to load map data:', error);
    }
  };

  const handleZoomIn = () => {
    mapRef.current?.animateCamera({
      zoom: 16,
      duration: 1000,
    });
  };

  const handleZoomOut = () => {
    mapRef.current?.animateCamera({
      zoom: 12,
      duration: 1000,
    });
  };

  const getFilteredLocations = () => {
    if (selectedCategory === 'all') {
      // Combine locations and events, ensuring unique IDs
      const eventLocations = events.map(event => ({
        ...event.location,
        id: `event-${event.id}` // Prefix event locations to avoid ID conflicts
      }));
      return [...locations, ...eventLocations];
    }
    return locations.filter(location => location.type === selectedCategory);
  };

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case 'restaurant':
        return '🍽️';
      case 'cafe':
        return '☕';
      case 'bar':
        return '🍺';
      case 'event':
        return '🎉';
      case 'attraction':
        return '🏛️';
      case 'safety_alert':
        return '⚠️';
      default:
        return '📍';
    }
  };

  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'restaurant':
        return '#FF6B6B';
      case 'cafe':
        return '#4ECDC4';
      case 'bar':
        return '#45B7D1';
      case 'event':
        return '#96CEB4';
      case 'attraction':
        return '#FFEAA7';
      case 'safety_alert':
        return '#DDA0DD';
      default:
        return '#FFD600';
    }
  };

  const handleMarkerPress = (location: Location) => {
    setSelectedLocation(location);
    setShowCardList(true);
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

  const renderCategoryFilter = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.categoryContainer}
      contentContainerStyle={styles.categoryContent}
    >
      {categories.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={[
            styles.categoryButton,
            selectedCategory === category.id && styles.categoryButtonActive
          ]}
          onPress={() => setSelectedCategory(category.id)}
        >
          <Text style={styles.categoryIcon}>{category.icon}</Text>
          <Text style={[
            styles.categoryText,
            selectedCategory === category.id && styles.categoryTextActive
          ]}>
            {category.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderCardList = () => {
    if (!showCardList) return null;

    const filteredLocations = getFilteredLocations();

    return (
      <View style={styles.cardListContainer}>
        <View style={styles.cardListHeader}>
          <Text style={styles.cardListTitle}>
            {selectedCategory === 'all' ? 'All Places' : categories.find(c => c.id === selectedCategory)?.name}
          </Text>
          <TouchableOpacity onPress={() => setShowCardList(false)}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.cardList}
        >
          {filteredLocations.map((location) => (
            <PinCard
              key={location.id}
              location={location}
              onPress={() => handleLocationPress(location)}
            />
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderHeatmapLegend = () => (
    <View style={styles.heatmapLegend}>
      <Text style={styles.legendTitle}>🔥 Crowd Density</Text>
      <View style={styles.legendItems}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: 'rgba(255, 107, 107, 0.8)' }]} />
          <Text style={styles.legendText}>Very High</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: 'rgba(255, 107, 107, 0.6)' }]} />
          <Text style={styles.legendText}>High</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: 'rgba(255, 107, 107, 0.4)' }]} />
          <Text style={styles.legendText}>Medium</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: 'rgba(255, 107, 107, 0.2)' }]} />
          <Text style={styles.legendText}>Low</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FFD600', '#FFB300']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Map</Text>
        <Text style={styles.headerSubtitle}>Discover places around you</Text>
      </LinearGradient>

      {renderCategoryFilter()}

      <Animated.View 
        style={[
          styles.mapContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          }
        ]}
      >
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={{
            latitude: user?.preferences.location.latitude || 44.4268,
            longitude: user?.preferences.location.longitude || 26.1025,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          }}
          showsUserLocation={true}
          zoomEnabled={true}
          scrollEnabled={true}
          rotateEnabled={true}
          pitchEnabled={true}
          showsMyLocationButton={true}
          showsCompass={true}
          showsScale={true}
          showsTraffic={false}
          showsBuildings={true}
          shows3DBuildings={true}
          showsTraffic={false}
          showsIndoors={true}
          showsPointsOfInterest={true}
          showsCompass={true}
          showsScale={true}
          showsMyLocationButton={true}
          showsUserLocation={true}
          zoomEnabled={true}
          scrollEnabled={true}
          rotateEnabled={true}
          pitchEnabled={true}
          rotateEnabled={true}
          pitchEnabled={true}
          showsIndoors={true}
          mapType="standard"
          onMapReady={handleMapReady}
          customMapStyle={[
            {
              "elementType": "geometry",
              "stylers": [
                {
                  "color": "#ffffff",
                  "lightness": 0.1
                }
              ]
            },
            {
              "elementType": "labels.icon",
              "stylers": [
                {
                  "visibility": "off"
                }
              ]
            },
            {
              "elementType": "labels.text.fill",
              "stylers": [
                {
                  "color": "#616161"
                }
              ]
            },
            {
              "elementType": "labels.text.stroke",
              "stylers": [
                {
                  "color": "#ffffff",
                  "lightness": 0.1
                }
              ]
            },
            {
              "featureType": "administrative.land_parcel",
              "elementType": "labels.text.fill",
              "stylers": [
                {
                  "color": "#bdbdbd"
                }
              ]
            },
            {
              "featureType": "poi",
              "elementType": "geometry",
              "stylers": [
                {
                  "color": "#eeeeee"
                }
              ]
            },
            {
              "featureType": "poi",
              "elementType": "labels.text.fill",
              "stylers": [
                {
                  "color": "#757575"
                }
              ]
            },
            {
              "featureType": "poi.park",
              "elementType": "geometry",
              "stylers": [
                {
                  "color": "#e5e5e5"
                }
              ]
            },
            {
              "featureType": "poi.park",
              "elementType": "labels.text.fill",
              "stylers": [
                {
                  "color": "#9e9e9e"
                }
              ]
            },
            {
              "featureType": "road",
              "elementType": "geometry",
              "stylers": [
                {
                  "color": "#ffffff",
                  "lightness": 0.1
                }
              ]
            },
            {
              "featureType": "road.arterial",
              "elementType": "labels.text.fill",
              "stylers": [
                {
                  "color": "#757575"
                }
              ]
            },
            {
              "featureType": "road.highway",
              "elementType": "geometry",
              "stylers": [
                {
                  "color": "#dadada"
                }
              ]
            },
            {
              "featureType": "road.highway",
              "elementType": "labels.text.fill",
              "stylers": [
                {
                  "color": "#616161"
                }
              ]
            },
            {
              "featureType": "road.local",
              "elementType": "labels.text.fill",
              "stylers": [
                {
                  "color": "#9e9e9e"
                }
              ]
            },
            {
              "featureType": "transit.line",
              "elementType": "geometry",
              "stylers": [
                {
                  "color": "#e5e5e5"
                }
              ]
            },
            {
              "featureType": "transit.station",
              "elementType": "geometry",
              "stylers": [
                {
                  "color": "#eeeeee"
                }
              ]
            },
            {
              "featureType": "water",
              "elementType": "geometry",
              "stylers": [
                {
                  "color": "#c9c9c9"
                }
              ]
            },
            {
              "featureType": "water",
              "elementType": "labels.text.fill",
              "stylers": [
                {
                  "color": "#9e9e9e"
                }
              ]
            }
          ]}
        >
          {/* Heatmap circles for crowd density */}
          {heatmapData.map((point, index) => (
            <Circle
              key={`heatmap-${index}`}
              center={point}
              radius={200}
              fillColor={`rgba(255, 107, 107, ${point.weight * 0.3})`}
              strokeColor={`rgba(255, 107, 107, ${point.weight * 0.5})`}
              strokeWidth={2}
            />
          ))}
          {getFilteredLocations().map((location) => (
            <Marker
              key={location.id}
              coordinate={location.coordinates}
              title={location.name}
              description={location.description}
              onPress={() => handleMarkerPress(location)}
            >
              <View style={[
                styles.markerContainer,
                { backgroundColor: getMarkerColor(location.type) }
              ]}>
                <Text style={styles.markerIcon}>{getMarkerIcon(location.type)}</Text>
              </View>
            </Marker>
          ))}
        </MapView>

        {renderHeatmapLegend()}
        
        {/* Zoom Controls */}
        <View style={styles.zoomControls}>
          <TouchableOpacity style={styles.zoomButton} onPress={handleZoomIn}>
            <Text style={styles.zoomButtonText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.zoomButton} onPress={handleZoomOut}>
            <Text style={styles.zoomButtonText}>-</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {renderCardList()}

      <FloatingButton
        onPress={() => setShowCardList(!showCardList)}
        icon={showCardList ? "🗺️" : "📋"}
        label={showCardList ? "Map" : "List"}
        position="bottom-left"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1.5,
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
    fontSize: 12,
    color: '#000000',
    textAlign: 'center',
    opacity: 0.9,
    marginTop: 5,
  },
  categoryContainer: {
    backgroundColor: 'white',
    paddingVertical: 2,
  },
  categoryContent: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginRight: 4,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  categoryButtonActive: {
    backgroundColor: '#FFD600',
  },
  categoryIcon: {
    fontSize: 12,
    marginBottom: 1,
  },
  categoryText: {
    fontSize: 8,
    color: '#666',
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#000000',
  },
  mapContainer: {
    flex: 1.5,
    position: 'relative',
  },
  map: {
    flex: 1.5,
  },
  zoomControls: {
    position: 'absolute',
    right: 20,
    top: 80,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    ...shadows.medium,
  },
  zoomButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  zoomButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  markerContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  markerIcon: {
    fontSize: 18,
  },
  heatmapLegend: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  legendTitle: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  legendItems: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 4,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 4,
  },
  legendText: {
    fontSize: 8,
    color: '#666',
  },
  cardListContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: height * 0.4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  cardListHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardListTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    fontSize: 20,
    color: '#666',
  },
  cardList: {
    flex: 1.5,
  },
});

export default Map;
