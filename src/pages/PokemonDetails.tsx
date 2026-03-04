import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import { ProgressSpinner } from "primereact/progressspinner";
import { Button } from "primereact/button";
import { getPokemonByName } from "../services/pokemonService";
import type { PokemonDetails as PokemonDetailsType } from "../types/pokemon";
import "./PokemonDetails.scss";
import { ProgressBar } from "primereact/progressbar";
import { TabView, TabPanel } from "primereact/tabview";
import { useMemo } from "react";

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

  const levelUpMoves = useMemo(() => {
    if (!pokemon) return [];

    return pokemon.moves
      .flatMap((m) =>
        m.version_group_details
          .filter(
            (v) =>
              v.move_learn_method.name === "level-up"
             &&
              v.version_group.name === "red-blue",
          )
          .map((v) => ({
            name: m.move.name,
            level: v.level_learned_at,
          })),
      )
      .sort((a, b) => a.level - b.level);
  }, [pokemon]);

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
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
          className="details-image"
        />

        <TabView>
          <TabPanel header="Info">
            <div className="details-types">
              {pokemon.types.map((t) => (
                <span key={t.type.name} className={`type-${t.type.name}`}>
                  {t.type.name}
                </span>
              ))}
            </div>
            <div className="info-section">
              <p>
                <strong>Altura:</strong> {pokemon.height}
              </p>
              <p>
                <strong>Peso:</strong> {pokemon.weight}
              </p>
            </div>
          </TabPanel>

          <TabPanel header="Stats">
            <div className="stats-section">
              {pokemon.stats.map((stat) => (
                <div key={stat.stat.name} className="stat-row">
                  <span>{stat.stat.name.toUpperCase()}</span>
                  <div className="stat-bar">
                    <div
                      className="stat-fill"
                      style={{ width: `${stat.base_stat}%` }}
                    />
                  </div>
                  <span>{stat.base_stat}</span>
                </div>
              ))}
            </div>
          </TabPanel>
          <TabPanel header="Moves">
            <div className="moves-list">
              {levelUpMoves.length === 0 && <p>Nenhum golpe por level-up.</p>}

              {levelUpMoves.map((move) => (
                <div key={move.name + move.level} className="move-row">
                  <span className="move-level">Lv {move.level}</span>
                  <span className="move-name">{move.name}</span>
                  <span className="move-game">{pokemon.moves[0]?.version_group_details[0]?.version_group.name}</span>
                </div>
              ))}
            </div>
          </TabPanel>
        </TabView>
      </Card>
    </div>
  );
}
