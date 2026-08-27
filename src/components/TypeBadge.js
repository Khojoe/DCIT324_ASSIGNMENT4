import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getTypeColor } from '../utils/typeColors';

export default function TypeBadge({ type }) {
  if (!type) return null;

  // Capitalize the type name
  const capitalizedType = type.charAt(0).toUpperCase() + type.slice(1);
  const backgroundColor = getTypeColor(type);

  return (
    <View style={[styles.badgeContainer, { backgroundColor }]}>
      <Text style={styles.badgeText}>{capitalizedType}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badgeContainer: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 6,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
});
