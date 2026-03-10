import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import type { PokemonListItem, PokemonDetails } from "../types/pokemon";
// import { useEffect, useState } from 'react';
// import { getPokemonByName } from '../services/pokemonService';
// import { ProgressSpinner } from "primereact/progressspinner";
import "./PokemonCard.scss";

interface PokemonCardProps {
  pokemon: PokemonListItem;
}
interface DetailedPokemonCardProps {
  pokemontype: PokemonDetails;
}

export default function PokemonCard(
  { pokemon }: PokemonCardProps,
  pokemontype?: DetailedPokemonCardProps,
) {
  const navigate = useNavigate();
  const getIdFromUrl = (url: string): string => {
    const parts = url.split("/");
    return parts[parts.length - 2];
  };

  const id = getIdFromUrl(pokemon.url);
  return (
    <Card title={pokemon.name} className={`m-2 pokemon-card`}>
      <p>#{id}</p>
      {/* <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={pokemon.name}
        className="pokemon-image"
      /> */}

      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
        alt={pokemon.name}
        className="pokemon-image"
      />
      <Button
        label="Detalhes"
        icon="pi pi-search"
        onClick={() => navigate(`/pokemon/${pokemon.name}`)}
      />
    </Card>
  );
}
