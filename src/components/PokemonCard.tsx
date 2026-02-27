import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';
import type { PokemonListItem, PokemonDetails } from "../types/pokemon";
// import { useEffect, useState } from 'react';
// import { getPokemonByName } from '../services/pokemonService';
// import { ProgressSpinner } from "primereact/progressspinner";


interface PokemonCardProps {
  pokemon: PokemonListItem;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  const navigate = useNavigate();
const getIdFromUrl = (url: string): string => {
  const parts = url.split("/");
  return parts[parts.length - 2];
};

const id = getIdFromUrl(pokemon.url);


//   const [pokemonImg, setPokemon] = useState<PokemonDetails | null>(null);
    // const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     async function load() {
//       if (!pokemon.name) return;

//       try {
//         const data = await getPokemonByName(pokemon.name);
//         // setPokemon(data);
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     load();
//   }, [pokemon.name]);
//  if (loading) {
//     return (
//       <div className="flex justify-content-center mt-5">
//         <ProgressSpinner />
//       </div>
//     );
//   }

  return (
    <Card title={pokemon.name} className="m-2">
        {/* <img src={pokemonImg?.sprites.front_default || pokemon.name} alt={pokemon.name} /> */}
        <img
  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
  alt={pokemon.name}
/>
      <Button 
        label="Detalhes" 
        icon="pi pi-search" 
        onClick={() => navigate(`/pokemon/${pokemon.name}`)}
      />
    </Card>
  );
}