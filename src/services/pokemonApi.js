
const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=30';

export const getPokemon = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Gagal mengambil data Pokémon');
  }

  const result = await response.json();

  const pokemonDetails = await Promise.all(
    result.results.map(async (pokemon) => {
      const detailResponse = await fetch(pokemon.url);

      if (!detailResponse.ok) {
        throw new Error('Gagal mengambil detail Pokémon');
      }

      return await detailResponse.json();
    })
  );

  return pokemonDetails;
};

export const getPokemonDetail = async (url) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Gagal mengambil detail Pokémon');
  }

  return await response.json();
};
