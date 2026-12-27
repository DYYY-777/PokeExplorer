
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';

import { getPokemon } from '../services/pokemonApi';
import PokemonCard from '../components/PokemonCard';
import SearchBar from '../components/SearchBar';
import DetailScreen from './DetailScreen';

export default function HomeScreen() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  // Mengambil data Pokémon dari REST API
  const fetchPokemon = async () => {
    setError(null);
    setLoading(true);

    try {
      const result = await getPokemon();
      setData(result);
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Fetch pertama kali ketika layar dibuka
  useEffect(() => {
    fetchPokemon();
  }, []);

  // Pull to refresh
  const handleRefresh = () => {
    setRefreshing(true);
    fetchPokemon();
  };

  // Filter pencarian Pokémon
  const filteredPokemon = data.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  // Menampilkan halaman detail
  if (selectedPokemon) {
    return (
      <DetailScreen
        pokemon={selectedPokemon}
        onClose={() => setSelectedPokemon(null)}
      />
    );
  }

  // Tampilan loading
  if (loading && data.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#EF5350" />

        <Text style={styles.loadingText}>
          Memuat data Pokémon...
        </Text>
      </View>
    );
  }

  // Tampilan error
  if (error && data.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorIcon}>!</Text>

        <Text style={styles.errorTitle}>
          Gagal Memuat Data
        </Text>

        <Text style={styles.errorText}>
          {error}
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={fetchPokemon}
        >
          <Text style={styles.retryText}>
            Coba Lagi
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Tampilan utama / success
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          PokeExplorer
        </Text>

        <Text style={styles.headerSubtitle}>
          Jelajahi Dunia Pokémon!
        </Text>
      </View>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {loading && data.length > 0 && (
        <ActivityIndicator
          size="small"
          color="#EF5350"
          style={styles.refreshLoading}
        />
      )}

      <FlatList
        data={filteredPokemon}
        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            onPress={() => setSelectedPokemon(item)}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#EF5350']}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🔍</Text>

            <Text style={styles.emptyTitle}>
              Pokémon Tidak Ditemukan
            </Text>

            <Text style={styles.emptyText}>
              Coba gunakan kata pencarian lain.
            </Text>
          </View>
        }
      />

      {error && data.length > 0 && (
        <Text style={styles.warning}>
          Gagal memperbarui data. Data sebelumnya tetap ditampilkan.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  header: {
    backgroundColor: '#EF5350',
    paddingTop: 55,
    paddingBottom: 25,
    paddingHorizontal: 20,
    marginBottom: 18,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 5,
  },
  list: {
    paddingHorizontal: 9,
    paddingBottom: 25,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    backgroundColor: '#F4F6FA',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#555',
  },
  errorIcon: {
    fontSize: 45,
    color: '#EF5350',
    fontWeight: 'bold',
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 12,
  },
  errorText: {
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
  },
  retryButton: {
    backgroundColor: '#EF5350',
    paddingHorizontal: 30,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 20,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  refreshLoading: {
    marginBottom: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 70,
    padding: 20,
  },
  emptyIcon: {
    fontSize: 45,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 12,
  },
  emptyText: {
    color: '#777',
    marginTop: 7,
    textAlign: 'center',
  },
  warning: {
    color: '#B45309',
    textAlign: 'center',
    padding: 10,
    backgroundColor: '#FEF3C7',
  },
});
