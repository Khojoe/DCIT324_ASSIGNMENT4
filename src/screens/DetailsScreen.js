import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  ScrollView, 
  ActivityIndicator, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { getTypeColor } from '../utils/typeColors';
import TypeBadge from '../components/TypeBadge';

const { width } = Dimensions.get('window');

export default function DetailsScreen({ route, navigation }) {
  const { colors } = useTheme();
  const { pokemonId, pokemonName } = route.params;
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchDetails();
  }, [pokemonId]);

  const fetchDetails = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch details');
      }
      const data = await response.json();
      setDetails(data);
    } catch (err) {
      console.error('Error fetching details:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Capitalize strings helper
  const capitalize = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

  // Format ID helper
  const formatId = (id) => {
    const strId = String(id);
    return `#${strId.padStart(3, '0')}`;
  };

  if (loading) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.subtext }]}>Fetching database entries for {capitalize(pokemonName)}...</Text>
      </View>
    );
  }

  if (error || !details) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: colors.background }]}>
        <Ionicons name="alert-circle-outline" size={60} color={colors.primary} />
        <Text style={[styles.errorText, { color: colors.text }]}>Oops! Failed to retrieve details.</Text>
        <Text style={[styles.errorSubtext, { color: colors.subtext }]}>Something went wrong while retrieving data from the Pokédex.</Text>
        <TouchableOpacity style={[styles.retryButton, { backgroundColor: colors.primary }]} onPress={fetchDetails}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Extract variables
  const primaryType = details.types[0]?.type?.name || 'normal';
  const headerBgColor = getTypeColor(primaryType);

  // Height and weight calculation:
  // PokéAPI height is in decimeters (1 dm = 0.1 m)
  // PokéAPI weight is in hectograms (1 hg = 0.1 kg)
  const heightMeters = details.height / 10;
  const weightKg = details.weight / 10;

  // Convert to imperial units
  const totalInches = heightMeters * 39.3701;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  const weightLbs = (weightKg * 2.20462).toFixed(1);

  // Parse stats
  const statMapping = {
    'hp': 'HP',
    'attack': 'Attack',
    'defense': 'Defense',
    'special-attack': 'Sp. Atk',
    'special-defense': 'Sp. Def',
    'speed': 'Speed',
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: headerBgColor }]}>
      <StatusBar barStyle="light-content" backgroundColor={headerBgColor} />
      
      {/* Custom Header Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerId}>{formatId(details.id)}</Text>
      </View>

      {/* Main Info Header Area */}
      <View style={styles.infoSummary}>
        <Text style={styles.pokemonName}>{capitalize(details.name)}</Text>
        <View style={styles.typeBadgeRow}>
          {details.types.map((t, idx) => (
            <TypeBadge key={idx} type={t.type.name} />
          ))}
        </View>
      </View>

      {/* Image Container that overlaps the bottom sheet */}
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: details.sprites.other['official-artwork'].front_default }} 
          style={styles.artwork}
          resizeMode="contain"
        />
      </View>

      {/* Bottom Sheet containing details */}
      <ScrollView 
        style={[styles.detailsSheet, { backgroundColor: colors.card }]} 
        contentContainerStyle={styles.sheetContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Vital Info Row */}
        <View style={[styles.vitalsRow, { backgroundColor: colors.background }]}>
          <View style={styles.vitalItem}>
            <View style={styles.vitalHeader}>
              <Ionicons name="resize-outline" size={20} color={colors.subtext} style={styles.vitalIcon} />
              <Text style={[styles.vitalVal, { color: colors.text }]}>{heightMeters} m</Text>
            </View>
            <Text style={[styles.vitalLabel, { color: colors.subtext }]}>Height ({feet}' {inches}")</Text>
          </View>
          
          <View style={[styles.vitalDivider, { backgroundColor: colors.border }]} />

          <View style={styles.vitalItem}>
            <View style={styles.vitalHeader}>
              <Ionicons name="scale-outline" size={20} color={colors.subtext} style={styles.vitalIcon} />
              <Text style={[styles.vitalVal, { color: colors.text }]}>{weightKg} kg</Text>
            </View>
            <Text style={[styles.vitalLabel, { color: colors.subtext }]}>Weight ({weightLbs} lbs)</Text>
          </View>
        </View>

        {/* Stats Title */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Base Stats</Text>

        {/* Stats List */}
        <View style={[styles.statsSection, { backgroundColor: colors.background }]}>
          {details.stats.map((s, idx) => {
            const statName = statMapping[s.stat.name] || capitalize(s.stat.name);
            const baseValue = s.base_stat;
            // Max typical stat value is 160 for progress calculations
            const progress = Math.min(baseValue / 160, 1);
            
            return (
              <View key={idx} style={styles.statRow}>
                <Text style={[styles.statLabel, { color: colors.subtext }]}>{statName}</Text>
                <Text style={[styles.statVal, { color: colors.text }]}>{baseValue}</Text>
                <View style={[styles.progressBarBg, { backgroundColor: colors.border }]}>
                  <View 
                    style={[
                      styles.progressBarFill, 
                      { width: `${progress * 100}%`, backgroundColor: headerBgColor }
                    ]} 
                  />
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  errorText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorSubtext: {
    marginTop: 6,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerId: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    opacity: 0.85,
  },
  infoSummary: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  pokemonName: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
  },
  typeBadgeRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 180,
    zIndex: 10,
    marginBottom: -40, // Overlap sheet
  },
  artwork: {
    width: 200,
    height: 200,
  },
  detailsSheet: {
    flex: 1,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 24,
    zIndex: 1,
  },
  sheetContent: {
    paddingTop: 60, // Clear the overlapping image
    paddingBottom: 40,
  },
  vitalsRow: {
    flexDirection: 'row',
    borderRadius: 16,
    paddingVertical: 16,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: 28,
  },
  vitalItem: {
    alignItems: 'center',
    flex: 1,
  },
  vitalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  vitalIcon: {
    marginRight: 6,
  },
  vitalVal: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  vitalLabel: {
    fontSize: 12,
  },
  vitalDivider: {
    width: 1,
    height: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsSection: {
    borderRadius: 16,
    padding: 16,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  statLabel: {
    width: 70,
    fontSize: 14,
    fontWeight: '500',
  },
  statVal: {
    width: 40,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'right',
    marginRight: 16,
  },
  progressBarBg: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
});
