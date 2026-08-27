import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  ActivityIndicator, 
  TextInput, 
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PokemonCard from '../components/PokemonCard';

export default function HomeScreen({ navigation }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]); // Array of favorited IDs

  // Fetch list of Pokemon when screen mounts
  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    setLoading(true);
    setError(false);
    try {
      // Fetching 151 Pokemon to represent Gen 1 Pokedex
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      
      // Parse results to include ID and high-quality image URL
      const formattedList = data.results.map((pokemon) => {
        // Extract ID from URL (e.g., https://pokeapi.co/api/v2/pokemon/1/ -> 1)
        const parts = pokemon.url.split('/').filter(Boolean);
        const id = parts[parts.length - 1];
        
        return {
          id: id,
          name: pokemon.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
          number: id,
        };
      });
      
      setPokemonList(formattedList);
    } catch (err) {
      console.error('Error fetching pokemon:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Toggle favorite status of a Pokémon
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Filter Pokemon based on search query
  const filteredList = pokemonList.filter((pokemon) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    
    // Check if name contains search query or ID matches
    return (
      pokemon.name.toLowerCase().includes(query) ||
      pokemon.id === query ||
      pokemon.number.padStart(3, '0').includes(query)
    );
  });

  // Render loading state
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#E3350D" />
        <Text style={styles.loadingText}>Loading Pokédex...</Text>
      </View>
    );
  }

  // Render error/failed request state
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="wifi-outline" size={60} color="#E3350D" />
        <Text style={styles.errorText}>Unable to load Pokédex data.</Text>
        <Text style={styles.errorSubtext}>Please check your internet connection.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchPokemon}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F6F8" />
      
      {/* Title Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pokédex</Text>
        <Text style={styles.headerSubtitle}>
          Search for Pokémon by name or National Pokédex number.
        </Text>
      </View>

      {/* Search Bar Section */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#A0A0A0" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="What Pokémon are you looking for?"
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#A0A0A0"
          clearButtonMode="while-editing"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
            <Ionicons name="close-circle" size={18} color="#A0A0A0" />
          </TouchableOpacity>
        )}
      </View>

      {/* Grid List Section */}
      {filteredList.length === 0 ? (
        <View style={styles.noResultsContainer}>
          <Ionicons name="search-outline" size={48} color="#D1D1D6" />
          <Text style={styles.noResultsText}>No Pokémon found matching "{searchQuery}"</Text>
        </View>
      ) : (
        <FlatList
          data={filteredList}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <PokemonCard
              name={item.name}
              image={item.image}
              number={item.number}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={() => toggleFavorite(item.id)}
              onPress={() => navigation.navigate('Details', { pokemonId: item.id, pokemonName: item.name })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F6F8',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#8A8A8F',
    fontWeight: '500',
  },
  errorText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3A3A3C',
  },
  errorSubtext: {
    marginTop: 6,
    fontSize: 14,
    color: '#8A8A8F',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#E3350D',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    shadowColor: '#E3350D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3A3A3C',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8A8A8F',
    marginTop: 6,
    lineHeight: 18,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBEBF0',
    borderRadius: 12,
    marginHorizontal: 20,
    marginVertical: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: '#3A3A3C',
    fontSize: 15,
  },
  clearButton: {
    padding: 4,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 80,
  },
  noResultsText: {
    marginTop: 12,
    fontSize: 15,
    color: '#8A8A8F',
    textAlign: 'center',
    lineHeight: 20,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 24,
  },
});
