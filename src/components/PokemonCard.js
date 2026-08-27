import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function PokemonCard({ name, image, number, isFavorite, onToggleFavorite, onPress }) {
  const { colors } = useTheme();

  // Format the number to be 3 digits (e.g. 1 -> #001)
  const formatNumber = (num) => {
    if (!num) return '#000';
    const strNum = String(num);
    return `#${strNum.padStart(3, '0')}`;
  };

  // Capitalize name
  const capitalizedName = name ? name.charAt(0).toUpperCase() + name.slice(1) : '';

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.card }]} 
      onPress={onPress} 
      activeOpacity={0.8}
    >
      {/* Header of the card containing number and favorite button */}
      <View style={styles.header}>
        <Text style={[styles.number, { color: colors.subtext }]}>{formatNumber(number)}</Text>
        <TouchableOpacity 
          onPress={(e) => {
            e.stopPropagation(); // Prevent card press when clicking favorite
            onToggleFavorite();
          }}
          style={styles.favoriteButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons 
            name={isFavorite ? 'heart' : 'heart-outline'} 
            size={22} 
            color={isFavorite ? '#FF5C5C' : colors.subtext} 
          />
        </TouchableOpacity>
      </View>

      {/* Image container with subtle circular background */}
      <View style={styles.imageContainer}>
        <View style={[styles.imageBackground, { backgroundColor: colors.background }]} />
        <Image 
          source={{ uri: image }} 
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Bottom section with capitalised name */}
      <View style={styles.footer}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1} adjustsFontSizeToFit>
          {capitalizedName}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 12,
    margin: 8,
    flex: 1,
    minWidth: '44%',
    alignItems: 'center',
    // Card shadow styling
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginBottom: 4,
  },
  number: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  favoriteButton: {
    padding: 4,
  },
  imageContainer: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  imageBackground: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  image: {
    width: 90,
    height: 90,
    zIndex: 1,
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
