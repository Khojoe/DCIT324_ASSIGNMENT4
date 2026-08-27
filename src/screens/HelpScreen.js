import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function HelpScreen() {
  const { colors } = useTheme();
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      q: "Why are there only 151 Pokémon listed?",
      a: "This version of the application focuses on the first generation of Pokémon (the original 151 Kanto dex) to keep list loads responsive and align with Gen-1 designs."
    },
    {
      q: "Does this app work offline?",
      a: "No, a steady network connection is required because the app fetches live sprites and statistics directly from the PokeAPI servers. Favorited Pokémon are cached for the current session."
    },
    {
      q: "How are weight and height measured?",
      a: "Weight is listed in kilograms (kg) and pounds (lbs). Height is listed in meters (m) and feet/inches (ft/in). The metric data comes from official Pokédex entries."
    },
    {
      q: "What is the source of the PokeAPI data?",
      a: "PokeAPI is a collaborative community-driven API containing structured database tables for all Pokémon generations, statistics, berries, items, and moves."
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.header, { color: colors.text }]}>Frequently Asked Questions</Text>
        
        {faqs.map((faq, idx) => {
          const isOpen = activeFaq === idx;
          return (
            <View key={idx} style={[styles.faqCard, { backgroundColor: colors.card }]}>
              <TouchableOpacity 
                style={styles.faqHeader} 
                onPress={() => toggleFaq(idx)}
                activeOpacity={0.7}
              >
                <Text style={[styles.questionText, { color: colors.text }]}>{faq.q}</Text>
                <Ionicons 
                  name={isOpen ? "chevron-up" : "chevron-down"} 
                  size={18} 
                  color={colors.subtext} 
                />
              </TouchableOpacity>
              
              {isOpen && (
                <View style={[styles.faqBody, { borderTopColor: colors.background }]}>
                  <Text style={[styles.answerText, { color: colors.text, opacity: 0.8 }]}>{faq.a}</Text>
                </View>
              )}
            </View>
          );
        })}

        <Text style={[styles.contactHeader, { color: colors.text }]}>Still Need Help?</Text>
        
        <View style={[styles.contactCard, { backgroundColor: colors.card }]}>
          <Ionicons name="mail-outline" size={24} color={colors.primary} />
          <View style={styles.contactInfo}>
            <Text style={[styles.contactTitle, { color: colors.text }]}>Email Support</Text>
            <Text style={[styles.contactSub, { color: colors.subtext }]}>support@pokedexapp.local</Text>
          </View>
        </View>

        <View style={[styles.contactCard, { backgroundColor: colors.card }]}>
          <Ionicons name="chatbubbles-outline" size={24} color={colors.primary} />
          <View style={styles.contactInfo}>
            <Text style={[styles.contactTitle, { color: colors.text }]}>Community Forums</Text>
            <Text style={[styles.contactSub, { color: colors.subtext }]}>discord.gg/pokemondevs</Text>
          </View>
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
    paddingBottom: 40,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 8,
  },
  faqCard: {
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  questionText: {
    fontSize: 15,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 12,
  },
  faqBody: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
  },
  answerText: {
    fontSize: 14,
    lineHeight: 20,
    paddingTop: 8,
  },
  contactHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 28,
    marginBottom: 16,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  contactInfo: {
    marginLeft: 16,
  },
  contactTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  contactSub: {
    fontSize: 13,
    marginTop: 2,
  },
});
