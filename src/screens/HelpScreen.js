import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HelpScreen() {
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
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Frequently Asked Questions</Text>
        
        {faqs.map((faq, idx) => {
          const isOpen = activeFaq === idx;
          return (
            <View key={idx} style={styles.faqCard}>
              <TouchableOpacity 
                style={styles.faqHeader} 
                onPress={() => toggleFaq(idx)}
                activeOpacity={0.7}
              >
                <Text style={styles.questionText}>{faq.q}</Text>
                <Ionicons 
                  name={isOpen ? "chevron-up" : "chevron-down"} 
                  size={18} 
                  color="#8A8A8F" 
                />
              </TouchableOpacity>
              
              {isOpen && (
                <View style={styles.faqBody}>
                  <Text style={styles.answerText}>{faq.a}</Text>
                </View>
              )}
            </View>
          );
        })}

        <Text style={styles.contactHeader}>Still Need Help?</Text>
        <View style={styles.contactCard}>
          <Ionicons name="mail-outline" size={24} color="#E3350D" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactTitle}>Email Support</Text>
            <Text style={styles.contactSub}>support@pokedexapp.local</Text>
          </View>
        </View>

        <View style={styles.contactCard}>
          <Ionicons name="chatbubbles-outline" size={24} color="#E3350D" />
          <View style={styles.contactInfo}>
            <Text style={styles.contactTitle}>Community Forums</Text>
            <Text style={styles.contactSub}>discord.gg/pokemondevs</Text>
          </View>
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
    paddingBottom: 40,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3A3A3C',
    marginBottom: 16,
    marginTop: 8,
  },
  faqCard: {
    backgroundColor: '#ffffff',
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
    color: '#3A3A3C',
    flex: 1,
    marginRight: 12,
  },
  faqBody: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#F5F6F8',
  },
  answerText: {
    fontSize: 14,
    color: '#5C5C5E',
    lineHeight: 20,
    paddingTop: 8,
  },
  contactHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3A3A3C',
    marginTop: 28,
    marginBottom: 16,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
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
    color: '#3A3A3C',
  },
  contactSub: {
    fontSize: 13,
    color: '#8A8A8F',
    marginTop: 2,
  },
});
