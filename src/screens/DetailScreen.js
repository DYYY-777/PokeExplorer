
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function DetailScreen({ pokemon, onClose }) {
  if (!pokemon) return null;

  const imageUrl =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onClose}
        >
          <Text style={styles.backText}>← Kembali</Text>
        </TouchableOpacity>

        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.number}>
          #{String(pokemon.id).padStart(3, '0')}
        </Text>

        <Text style={styles.name}>
          {pokemon.name.toUpperCase()}
        </Text>

        <Text style={styles.heading}>Tipe Pokémon</Text>

        <View style={styles.typeContainer}>
          {pokemon.types.map((item) => (
            <Text key={item.type.name} style={styles.type}>
              {item.type.name.toUpperCase()}
            </Text>
          ))}
        </View>

        <Text style={styles.heading}>Informasi</Text>

        <View style={styles.infoCard}>
          <Text style={styles.info}>
            Tinggi: {pokemon.height / 10} meter
          </Text>

          <Text style={styles.info}>
            Berat: {pokemon.weight / 10} kg
          </Text>

          <Text style={styles.info}>
            Pengalaman dasar: {pokemon.base_experience ?? '-'}
          </Text>
        </View>

        <Text style={styles.heading}>Statistik</Text>

        {pokemon.stats.map((item) => (
          <View key={item.stat.name} style={styles.statRow}>
            <Text style={styles.statName}>
              {item.stat.name.toUpperCase()}
            </Text>

            <Text style={styles.statValue}>
              {item.base_stat}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  content: {
    padding: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#EF5350',
    padding: 12,
    borderRadius: 10,
  },
  backText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  image: {
    width: 230,
    height: 230,
    marginTop: 15,
  },
  number: {
    color: '#888',
    fontSize: 16,
  },
  name: {
    fontSize: 27,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 12,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  type: {
    backgroundColor: '#EF5350',
    color: '#FFFFFF',
    padding: 10,
    borderRadius: 10,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    width: '100%',
    borderRadius: 14,
  },
  info: {
    fontSize: 15,
    marginVertical: 6,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 13,
    marginVertical: 4,
    width: '100%',
    borderRadius: 10,
  },
  statName: {
    fontWeight: 'bold',
    fontSize: 12,
  },
  statValue: {
    fontWeight: 'bold',
    color: '#EF5350',
  },
});
