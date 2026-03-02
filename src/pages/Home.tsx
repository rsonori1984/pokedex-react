import { useEffect, useState } from "react";
import { getPokemons } from "../services/pokemonService";
import PokemonCard from "../components/PokemonCard";
import { Paginator } from "primereact/paginator";

import type { PokemonListItem } from "../types/pokemon";
import "./Home.scss";



export default function Home() {
const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [first, setFirst] = useState(0);

  const rows = 30;

  useEffect(() => {
    loadPokemons();
  }, [first]);

  const loadPokemons = async () => {
    const data = await getPokemons(rows, first);
    setPokemons(data.results);
    setTotal(data.count);
  };

  return (
    <div className="pokedex-page">

      <h1 className="pokedex-title">Pokédex</h1>
      <Paginator
        first={first}
        rows={rows}
        totalRecords={total}
        onPageChange={(e) => setFirst(e.first)}
      />
      <div className="pokedex-container">
        <div className="pokemon-grid">
          {pokemons.map((pokemon) => (
            <PokemonCard key={pokemon.name} pokemon={pokemon} />
          ))}
        </div>
      </div>

      <Paginator
        first={first}
        rows={rows}
        totalRecords={total}
        onPageChange={(e) => setFirst(e.first)}
      />
    </div>
  );
}