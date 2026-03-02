import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card } from "primereact/card";
import { ProgressSpinner } from "primereact/progressspinner";
import { Tag } from "primereact/tag";
import { getPokemonByName } from "../services/pokemonService";

import type { PokemonDetails as PokemonDetailsType } from "../types/pokemon";



// interface Pokemon {
//   name: string;
//   height: number;
//   weight: number;
//   sprites: {
//     front_default: string;
//     other: {
//       "official-artwork": {
//         front_default: string;
//       };
//     };
//   };
//   types: {
//     type: {
//       name: string;
//     };
//   }[];
// }

export default function PokemonDetails() {
  const { name } = useParams<{ name: string }>();
const [pokemon, setPokemon] = useState<PokemonDetailsType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!name) return;

      try {
        const data = await getPokemonByName(name);
        setPokemon(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [name]);

  if (loading) {
    return (
      <div className="flex justify-content-center mt-5">
        <ProgressSpinner />
      </div>
    );
  }

  if (!pokemon) {
    return <h2>Pokémon não encontrado</h2>;
  }

  return (
    <div className="flex justify-content-center mt-5">
      <Card title={pokemon.name.toUpperCase()} className="w-25rem text-center pokemon-name">
        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
          style={{ width: "150px" }}
        />

        <p><strong>Altura:</strong> {pokemon.height}</p>
        <p><strong>Peso:</strong> {pokemon.weight}</p>
        <div>
        {pokemon.types.map((t) => (
            <span key={t.type.name} className={`type-${t.type.name}`}>
              <span key={t.type.name} >{t.type.name}</span>
            </span>
          ))
        }
        </div>
     </Card>
    </div>
  );
}