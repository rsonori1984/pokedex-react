import axios from "axios";
import type { PokemonListResponse, PokemonDetails } from "../types/pokemon";

const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

export const getPokemons = async (
  limit:number = 30,
  offset: number = 0,
): Promise<PokemonListResponse> => {
  const response = await api.get<PokemonListResponse>(
    `/pokemon?limit=${limit}&offset=${offset}`,
  );
  return response.data;
};

export const getPokemonByName = async (
  name: string,
): Promise<PokemonDetails> => {
  const response = await api.get<PokemonDetails>(`/pokemon/${name}`);
  return response.data;
};

export async function getEvolutionChain(pokemonName: string) {
  // 1 - pegar species
  const pokemon = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
  );
  const pokemonData = await pokemon.json();

  const speciesRes = await fetch(pokemonData.species.url);
  const speciesData = await speciesRes.json();

  // 2 - pegar evolution chain
  const evoRes = await fetch(speciesData.evolution_chain.url);
  const evoData = await evoRes.json();

  return evoData;
}

// import axios from "axios";

// const api = axios.create({
//   baseURL: "https://pokeapi.co/api/v2",
// });

// export const getPokemons = async (limit = 30, offset = 0) => {
//   const response = await api.get(`/pokemon?limit=${limit}&offset=${offset}`);
//   return response.data;
// };

// export const getPokemonByName = async (name:string) => {
//   const response = await api.get(`/pokemon/${name}`);
//   return response.data;
// };
