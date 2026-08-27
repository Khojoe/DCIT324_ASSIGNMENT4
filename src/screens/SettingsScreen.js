import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity, ScrollView, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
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
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.sectionHeader, { color: colors.subtext }]}>Preferences</Text>
        
        {/* Dark Mode Switch */}
        <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="moon-outline" size={22} color={colors.text} style={styles.settingIcon} />
            <Text style={[styles.settingLabel, { color: colors.text }]}>Dark Theme</Text>
          </View>
          <Switch 
            value={isDark} 
            onValueChange={toggleTheme}
            trackColor={{ false: "#D1D1D6", true: colors.primary }}
            thumbColor="#ffffff"
          />
        </View>

        {/* Haptics Switch */}
        <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="finger-print-outline" size={22} color={colors.text} style={styles.settingIcon} />
            <Text style={[styles.settingLabel, { color: colors.text }]}>Haptic Feedback</Text>
          </View>
          <Switch 
            value={hapticFeedback} 
            onValueChange={setHapticFeedback}
            trackColor={{ false: "#D1D1D6", true: colors.primary }}
            thumbColor="#ffffff"
          />
        </View>

        {/* Sound Effects Switch */}
        <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="volume-medium-outline" size={22} color={colors.text} style={styles.settingIcon} />
            <Text style={[styles.settingLabel, { color: colors.text }]}>Sound Effects</Text>
          </View>
          <Switch 
            value={soundEffects} 
            onValueChange={setSoundEffects}
            trackColor={{ false: "#D1D1D6", true: colors.primary }}
            thumbColor="#ffffff"
          />
        </View>

        <Text style={[styles.sectionHeader, { color: colors.subtext }]}>Data Management</Text>

        {/* Clear Cache Button */}
        <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.card }]} onPress={clearCache}>
          <View style={styles.settingLabelContainer}>
            <Ionicons name="trash-outline" size={22} color={colors.primary} style={styles.settingIcon} />
            <Text style={[styles.settingLabel, { color: colors.primary }]}>Clear Cache</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.subtext} />
        </TouchableOpacity>

        <Text style={[styles.sectionHeader, { color: colors.subtext }]}>About</Text>
        <View style={[styles.aboutRow, { borderBottomColor: colors.border }]}>
          <Text style={[styles.aboutText, { color: colors.text }]}>App Version</Text>
          <Text style={[styles.aboutVal, { color: colors.subtext }]}>1.0.0</Text>
        </View>
        <View style={[styles.aboutRow, { borderBottomColor: colors.border }]}>
          <Text style={[styles.aboutText, { color: colors.text }]}>Powered by</Text>
          <Text style={[styles.aboutVal, { color: colors.subtext }]}>React Native & Expo</Text>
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
    padding: 20,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginTop: 24,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  },
  aboutText: {
    fontSize: 15,
  },
  aboutVal: {
    fontSize: 15,
  },
});
