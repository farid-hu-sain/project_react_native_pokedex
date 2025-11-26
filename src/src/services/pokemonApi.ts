import axios from 'axios';
import { Pokemon, PokemonListResponse } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const pokemonApi = {
  async getPokemonList(limit: number = 20, offset: number = 0): Promise<PokemonListResponse> {
    try {
      const response = await axios.get(
        `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
      );
      return response.data;
    } catch (error) {
      throw new Error('Gagal mengambil daftar Pokémon');
    }
  },

  async getPokemonDetail(idOrName: string | number): Promise<Pokemon> {
    try {
      const response = await axios.get(`${BASE_URL}/pokemon/${idOrName}`);
      return response.data;
    } catch (error) {
      throw new Error('Gagal mengambil detail Pokémon');
    }
  },
};