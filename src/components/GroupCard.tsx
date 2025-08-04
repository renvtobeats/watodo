import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Group } from '../types';

interface GroupCardProps {
  group: Group;
  onPress: () => void;
}

const GroupCard: React.FC<GroupCardProps> = ({ group, onPress }) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Foodie':
        return '🍽️';
      case 'Explorer':
        return '🏃‍♂️';
      case 'Nightlife':
        return '🌙';
      case 'Creative':
        return '🎨';
      case 'Fitness':
        return '💪';
      case 'Family':
        return '👨‍👩‍👧‍👦';
      default:
        return '👥';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Foodie':
        return '#FF6B6B';
      case 'Explorer':
        return '#4ECDC4';
      case 'Nightlife':
        return '#45B7D1';
      case 'Creative':
        return '#96CEB4';
      case 'Fitness':
        return '#FFE66D';
      case 'Family':
        return '#DDA0DD';
      default:
        return '#FFD600';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <Image source={{ uri: group.avatar }} style={styles.avatar} />
        <View style={styles.headerContent}>
          <Text style={styles.name}>{group.name}</Text>
          <View style={styles.categoryContainer}>
            <Text style={styles.categoryIcon}>{getCategoryIcon(group.category)}</Text>
            <Text style={styles.categoryText}>{group.category}</Text>
          </View>
        </View>
        <View style={[styles.memberCount, { backgroundColor: getCategoryColor(group.category) }]}>
          <Text style={styles.memberCountText}>{group.members}</Text>
        </View>
      </View>

      <Text style={styles.description}>{group.description}</Text>

      {group.tags && group.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {group.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  headerContent: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  memberCount: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 30,
    alignItems: 'center',
  },
  memberCountText: {
    fontSize: 12,
    color: '#000000',
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 11,
    color: '#FFD600',
    fontWeight: '500',
  },
});

export default GroupCard;
