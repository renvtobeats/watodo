import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Location } from '../types';

interface PinCardProps {
  location: Location;
  onPress: () => void;
}

const PinCard: React.FC<PinCardProps> = ({ location, onPress }) => {
  const getTypeIcon = (type: string) => {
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

  const getPriceIcon = (price?: string) => {
    switch (price) {
      case 'low':
        return '💰';
      case 'medium':
        return '💰💰';
      case 'high':
        return '💰💰💰';
      default:
        return '💰';
    }
  };

  const getCrowdLevelColor = (level?: string) => {
    switch (level) {
      case 'low':
        return '#4CAF50';
      case 'medium':
        return '#FF9800';
      case 'high':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.imageContainer}>
        {location.images && location.images.length > 0 ? (
          <Image source={{ uri: location.images[0] }} style={styles.image} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>{getTypeIcon(location.type)}</Text>
          </View>
        )}
        
        {location.specialOffers && location.specialOffers.length > 0 && (
          <View style={styles.offerBadge}>
            <Text style={styles.offerText}>🔥</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {location.name}
          </Text>
          <Text style={styles.typeIcon}>{getTypeIcon(location.type)}</Text>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {location.description}
        </Text>

        <View style={styles.details}>
          {location.rating && (
            <View style={styles.ratingContainer}>
              <Text style={styles.rating}>⭐ {location.rating}</Text>
            </View>
          )}
          
          {location.price && (
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{getPriceIcon(location.price)}</Text>
            </View>
          )}
          
          {location.crowdLevel && (
            <View style={styles.crowdContainer}>
              <View style={[styles.crowdIndicator, { backgroundColor: getCrowdLevelColor(location.crowdLevel) }]} />
              <Text style={styles.crowdText}>{location.crowdLevel}</Text>
            </View>
          )}
        </View>

        {location.specialOffers && location.specialOffers.length > 0 && (
          <View style={styles.offersContainer}>
            {location.specialOffers.slice(0, 2).map((offer, index) => (
              <Text key={index} style={styles.offerItem}>
                ✨ {offer}
              </Text>
            ))}
          </View>
        )}

        <View style={styles.tagsContainer}>
          {location.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginRight: 15,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 32,
  },
  offerBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ff6b6b',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  offerText: {
    fontSize: 12,
    color: '#000000',
  },
  content: {
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  typeIcon: {
    fontSize: 16,
  },
  description: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    marginBottom: 8,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 11,
    color: '#333',
    fontWeight: '500',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 11,
    color: '#333',
  },
  crowdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  crowdIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  crowdText: {
    fontSize: 10,
    color: '#666',
    textTransform: 'capitalize',
  },
  offersContainer: {
    marginBottom: 8,
  },
  offerItem: {
    fontSize: 10,
    color: '#ff6b6b',
    marginBottom: 2,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 4,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 9,
    color: '#666',
  },
});

export default PinCard;
