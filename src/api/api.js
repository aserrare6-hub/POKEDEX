import axios from "axios";

const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

/**
 * Obté la llista bàsica (name + url)
 */
export const getPokemons = async (limit = 40, offset = 20) => {
  const response = await api.get("/pokemon", {
    params: { limit, offset },
  });

  return response.data.results;
};

/**
 * Obté la informació completa de cada Pokémon
 */
export const getPokemonsWithDetails = async (limit = 50, offset = 0) => {
  try {
    const basicList = await getPokemons(limit, offset);

    const requests = basicList.map((pokemon) =>
      axios.get(pokemon.url)
    );

    const responses = await Promise.all(requests);

    return responses.map((res) => res.data);
  } catch (error) {
    console.error("Error obtenint detalls dels Pokémon:", error);
    throw error;
  }
};

export const getPokemonByName = async (name) => {
  const response = await api.get(`/pokemon/${name}`);
  return response.data;
};

export const getPokemonSpecies = async (name) => {
  const response = await api.get(`/pokemon-species/${name}`);
  return response.data;
};