import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import { ProgressSpinner } from "primereact/progressspinner";
import { Button } from "primereact/button";
import { getPokemonByName } from "../services/pokemonService";
import type { PokemonDetails as PokemonDetailsType } from "../types/pokemon";
import "./PokemonDetails.scss";
import { ProgressBar } from "primereact/progressbar";



export default function PokemonDetails() {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState<PokemonDetailsType | null>(null);
  const [loading, setLoading] = useState(true);
  const primaryType = pokemon?.types[0].type.name || null;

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
      <div className="details-loading">
        <ProgressSpinner />
      </div>
    );
  }

  if (!pokemon) {
    return <h2 className="details-error">Pokémon não encontrado</h2>;
  }

  return (
    <div className="details-container">
      <Button
        icon="pi pi-arrow-left"
        label="Voltar"
        className="p-button-text back-button"
        onClick={() => navigate(-1)}
      />

      <Card
        className={`pokemon-details-card type-${primaryType}`}
        title={`#${pokemon.id.toString().padStart(3, "0")} ${pokemon.name.toUpperCase()}`}
      >
        <img
          src={
            pokemon.sprites.other["official-artwork"].front_default
          }
          alt={pokemon.name}
          className="details-image"
        />

        <div className="details-info">
          <p><strong>Altura:</strong> {pokemon.height}</p>
          <p><strong>Peso:</strong> {pokemon.weight}</p>
        </div>

        <div className="details-types">
          {pokemon.types.map((t) => (
            <span
              key={t.type.name}
              className={`type-${t.type.name}`}
            >
              {t.type.name}
            </span>
          ))}
        </div>

<div className="details-stats">
  {pokemon.stats.map((stat) => (
    <div key={stat.stat.name} className="stat-row">
      <span className="stat-name">
        {stat.stat.name.toUpperCase()}
      </span>

      <ProgressBar
        value={stat.base_stat}
        showValue={false}
        style={{ height: "8px" }}
      />

      <span className="stat-value">
        {stat.base_stat}
      </span>
    </div>
  ))}
</div>
      </Card>
    </div>
  );
}