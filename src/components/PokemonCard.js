
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function PokemonCard({ pokemon, onPress }) {
  const imageUrl =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.number}>
        #{String(pokemon.id).padStart(3, '0')}
      </Text>

      <Text style={styles.name}>
        {pokemon.name.charAt(0).toUpperCase() +
          pokemon.name.slice(1)}
      </Text>

      <Text style={styles.type}>
        {pokemon.types
          .map((item) => item.type.name)
          .join(' / ')}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 7,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
  },
  image: {
    width: 115,
    height: 115,
  },
  number: {
    color: '#999',
    fontSize: 12,
    marginTop: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
    color: '#222',
  },
  type: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    textTransform: 'capitalize',
  },
});
