import apiClient from "./client";

export const getPokemonList = async (limit = 20, offset = 0) => {
  const response = await apiClient.get(
    `/pokemon?limit=${limit}&offset=${offset}`
  );
  return response.data;
};

export const getAllPokemons = async () => {
  const response = await apiClient.get(`/pokemon?limit=2000&offset=0`);
  return response.data.results;
};

export const getPokemonDetails = async (nameOrId) => {
  const response = await apiClient.get(`/pokemon/${nameOrId}`);
  return response.data;
};

export const getPokemonSpecies = async (nameOrId) => {
  const response = await apiClient.get(`/pokemon-species/${nameOrId}`);
  return response.data;
};

export const getTypeDetails = async (id) => {
  const response = await apiClient.get(`/type/${id}`);
  return response.data;
};
