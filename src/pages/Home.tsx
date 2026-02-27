import { useEffect, useState } from "react";
import { getPokemons } from "../services/pokemonService";
import PokemonCard from "../components/PokemonCard";
import { Paginator } from "primereact/paginator";

import type { PokemonListItem } from "../types/pokemon";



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
    <div>
      <h1 className="text-center">Pokédex</h1>

      <div className="grid">
        {pokemons.map((pokemon) => (
          <div key={pokemon.name} className="col-12 md:col-4 lg:col-3">
            <PokemonCard pokemon={pokemon} />
          </div>
        ))}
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