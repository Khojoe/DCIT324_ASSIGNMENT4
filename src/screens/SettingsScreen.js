import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity, ScrollView, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [hapticFeedback, setHapticFeedback] = useState(true);
  const [soundEffects, setSoundEffects] = useState(false);

  const clearCache = () => {
    Alert.alert(
      "Clear Cache",
      "Are you sure you want to clear the Pokémon image cache?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear", onPress: () => Alert.alert("Cache Cleared", "Successfully cleared 14.2 MB of cache."), style: "destructive" }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionHeader}>Preferences</Text>
        
        {/* Dark Mode Switch */}
        <View style={styles.settingRow}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="moon-outline" size={22} color="#3A3A3C" style={styles.settingIcon} />
            <Text style={styles.settingLabel}>Dark Theme</Text>
          </View>
          <Switch 
            value={darkMode} 
            onValueChange={setDarkMode}
            trackColor={{ false: "#D1D1D6", true: "#FB6C6C" }}
            thumbColor="#ffffff"
          />
        </View>

        {/* Haptics Switch */}
        <View style={styles.settingRow}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="finger-print-outline" size={22} color="#3A3A3C" style={styles.settingIcon} />
            <Text style={styles.settingLabel}>Haptic Feedback</Text>
          </View>
          <Switch 
            value={hapticFeedback} 
            onValueChange={setHapticFeedback}
            trackColor={{ false: "#D1D1D6", true: "#FB6C6C" }}
            thumbColor="#ffffff"
          />
        </View>

        {/* Sound Effects Switch */}
        <View style={styles.settingRow}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="volume-medium-outline" size={22} color="#3A3A3C" style={styles.settingIcon} />
            <Text style={styles.settingLabel}>Sound Effects</Text>
          </View>
          <Switch 
            value={soundEffects} 
            onValueChange={setSoundEffects}
            trackColor={{ false: "#D1D1D6", true: "#FB6C6C" }}
            thumbColor="#ffffff"
          />
        </View>

        <Text style={styles.sectionHeader}>Data Management</Text>

        {/* Clear Cache Button */}
        <TouchableOpacity style={styles.actionButton} onPress={clearCache}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="trash-outline" size={22} color="#E3350D" style={styles.settingIcon} />
            <Text style={[styles.settingLabel, { color: '#E3350D' }]}>Clear Cache</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#8A8A8F" />
        </TouchableOpacity>

        <Text style={styles.sectionHeader}>About</Text>
        <View style={styles.aboutRow}>
          <Text style={styles.aboutText}>App Version</Text>
          <Text style={styles.aboutVal}>1.0.0</Text>
        </View>
        <View style={styles.aboutRow}>
          <Text style={styles.aboutText}>Powered by</Text>
          <Text style={styles.aboutVal}>React Native & Expo</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  scrollContent: {
    padding: 20,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8A8A8F',
    textTransform: 'uppercase',
    marginTop: 24,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'between',
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 4,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  settingLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#3A3A3C',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  aboutText: {
    fontSize: 15,
    color: '#5C5C5E',
  },
  aboutVal: {
    fontSize: 15,
    color: '#8A8A8F',
  },
});
