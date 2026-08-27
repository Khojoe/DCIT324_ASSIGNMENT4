import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, Linking, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function AboutScreen() {
  const { colors } = useTheme();

  const openLink = (url) => {
    Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* App Logo/Branding Banner */}
        <View style={styles.logoContainer}>
          <Image 
            source={{ uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png' }}
            style={styles.logo}
          />
          <Text style={[styles.appName, { color: colors.text }]}>Pokédex App</Text>
          <Text style={[styles.version, { color: colors.subtext }]}>Version 1.0.0 (Expo SDK 54)</Text>
        </View>

        {/* Description Section */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>About This App</Text>
          <Text style={[styles.paragraph, { color: colors.text }]}>
            This application is a digital encyclopedia containing detailed listings of the original 151 Gen-1 Pokémon. It fetches live data from the public PokéAPI and presents it in a user-friendly layout.
          </Text>
          <Text style={[styles.paragraph, { color: colors.text }]}>
            Users can browse the collection, search by name or ID, toggle favorites, and review individual stats such as type, weight, height, and combat attributes.
          </Text>
        </View>

        {/* Tech Stack / Resources Section */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Data & Resources</Text>
          
          <TouchableOpacity 
            style={styles.linkRow} 
            onPress={() => openLink('https://pokeapi.co/')}
            activeOpacity={0.7}
          >
            <Ionicons name="globe-outline" size={20} color={colors.primary} />
            <View style={styles.linkTextContainer}>
              <Text style={[styles.linkTitle, { color: colors.text }]}>PokeAPI Database</Text>
              <Text style={[styles.linkUrl, { color: colors.subtext }]}>https://pokeapi.co</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.subtext} />
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <TouchableOpacity 
            style={styles.linkRow} 
            onPress={() => openLink('https://reactnavigation.org/')}
            activeOpacity={0.7}
          >
            <Ionicons name="navigate-outline" size={20} color={colors.primary} />
            <View style={styles.linkTextContainer}>
              <Text style={[styles.linkTitle, { color: colors.text }]}>React Navigation</Text>
              <Text style={[styles.linkUrl, { color: colors.subtext }]}>reactnavigation.org</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.subtext} />
          </TouchableOpacity>
        </View>

        {/* Legal Disclaimer */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Disclaimer</Text>
          <Text style={[styles.disclaimerText, { color: colors.subtext }]}>
            This app is an unofficial fan project and is not affiliated, associated, authorized, endorsed by, or in any way officially connected with Nintendo, Game Freak, or The Pokémon Company. Pokémon images and names are registered trademarks of their respective owners.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 28,
    marginTop: 12,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 12,
  },
  appName: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  version: {
    fontSize: 14,
    marginTop: 4,
  },
  card: {
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  linkTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  linkTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  linkUrl: {
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginVertical: 4,
  },
  disclaimerText: {
    fontSize: 12,
    lineHeight: 16,
  },
});
