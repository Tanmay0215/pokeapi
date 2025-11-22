import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { getPokemonList, getPokemonDetails, getPokemonSpecies, getTypeDetails, getAllPokemons } from '../api/pokemon';

export const usePokemonList = (limit = 20) => {
  return useInfiniteQuery({
    queryKey: ['pokemonList', limit],
    queryFn: ({ pageParam = 0 }) => getPokemonList(limit, pageParam),
    getNextPageParam: (lastPage) => {
      if (lastPage.next) {
        const url = new URL(lastPage.next);
        return Number(url.searchParams.get('offset'));
      }
      return undefined;
    },
  });
};

export const useAllPokemons = () => {
    return useQuery({
        queryKey: ['allPokemons'],
        queryFn: getAllPokemons,
        staleTime: Infinity, // Data doesn't change often
    });
}

export const usePokemonDetails = (nameOrId) => {
  return useQuery({
    queryKey: ['pokemon', nameOrId],
    queryFn: () => getPokemonDetails(nameOrId),
    enabled: !!nameOrId,
  });
};

export const usePokemonSpecies = (nameOrId) => {
  return useQuery({
    queryKey: ['pokemonSpecies', nameOrId],
    queryFn: () => getPokemonSpecies(nameOrId),
    enabled: !!nameOrId,
  });
};

export const useTypeDetails = (id) => {
  return useQuery({
    queryKey: ['type', id],
    queryFn: () => getTypeDetails(id),
    enabled: !!id,
  });
};
