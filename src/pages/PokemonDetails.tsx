import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import { ProgressSpinner } from "primereact/progressspinner";
import { Button } from "primereact/button";
import { getPokemonByName } from "../services/pokemonService";
import type {
  PokemonDetails as PokemonDetailsType,
  MoveInfo,
} from "../types/pokemon";
import "./PokemonDetails.scss";
import { ProgressBar } from "primereact/progressbar";
import { TabView, TabPanel } from "primereact/tabview";
// import { useMemo } from "react";
import { getEvolutionChain } from "../services/pokemonService";
import { Accordion, AccordionTab } from "primereact/accordion";

export default function PokemonDetails() {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const [movesByGame, setMovesByGame] = useState<Record<string, MoveInfo[]>>(
    {},
  );
  const [pokemon, setPokemon] = useState<PokemonDetailsType | null>(null);
  const [loading, setLoading] = useState(true);
  const primaryType = pokemon?.types[0].type.name || null;
  function extractEvolutionNames(chain: any): Evolution[] {
    const evolutions: Evolution[] = [];

    function traverse(node: any, minLevel: number | null = null) {
      evolutions.push({
        name: node.species.name,
        minLevel: minLevel,
      });

      node.evolves_to.forEach((e: any) => {
        const level = e.evolution_details?.[0]?.min_level ?? null;

        traverse(e, level);
      });
    }

    traverse(chain);

    return evolutions;
  }
  // function extractEvolutionNames(chain: any): string[] {
  //   const evolutions: string[] = [];

  //   function traverse(node: any) {
  //     evolutions.push(node.species.name);

  //     node.evolves_to.forEach((e: any) => {
  //       traverse(e);
  //     });
  //   }

  //   traverse(chain);

  //   return evolutions;
  // }

  type Evolution = {
    name: string;
    minLevel: number | null;
  };

  const [evolutions, setEvolutions] = useState<Evolution[]>([]);

  useEffect(() => {
    if (!name) return;

    async function load() {
      try {
        const data = await getPokemonByName(name!);
        setPokemon(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [name]);
  useEffect(() => {
    if (!name) return;

    async function loadEvolution() {
      try {
        const evoData = await getEvolutionChain(name!);
        const names = extractEvolutionNames(evoData.chain);
        setEvolutions(names);
      } catch (error) {
        console.error("Erro ao carregar evolução", error);
      }
    }

    loadEvolution();
  }, [name]);
  function buildMovesByGame(pokemon: PokemonDetailsType) {
    const map: Record<string, MoveInfo[]> = {};

    pokemon.moves.forEach((m) => {
      m.version_group_details.forEach((v) => {
        if (v.move_learn_method.name !== "level-up") return;

        const game = v.version_group.name;

        if (!map[game]) {
          map[game] = [];
        }

        map[game].push({
          level: v.level_learned_at,
          name: m.move.name,
        });
      });
    });

    Object.keys(map).forEach((game) => {
      map[game].sort((a, b) => a.level - b.level);
    });

    return map;
  }

  useEffect(() => {
    if (!pokemon) return;

    const map = buildMovesByGame(pokemon);

    setMovesByGame(map);
  }, [pokemon]);
  // const levelUpMoves = useMemo(() => {
  //   if (!pokemon) return [];

  //   return pokemon.moves
  //     .flatMap((m) =>
  //       m.version_group_details
  //         .filter(
  //           (v) =>
  //             v.move_learn_method.name === "level-up"
  //            &&
  //             v.version_group.name === "red-blue",
  //         )
  //         .map((v) => ({
  //           name: m.move.name,
  //           level: v.level_learned_at,
  //         })),
  //     )
  //     .sort((a, b) => a.level - b.level);
  // }, [pokemon]);

  function getSprite(name: string) {
    return `https://img.pokemondb.net/sprites/home/normal/${name}.png`;
  }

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
            <Accordion activeIndex={0}>
              {Object.entries(movesByGame).map(([game, moves]) => (
                <AccordionTab key={game} header={game.toUpperCase()}>
                  {moves.map((move) => (
                    <div key={move.name + move.level} className="move-row">
                      <span>Lv {move.level}</span>

                      <span>{move.name.replace(/-/g, " ")}</span>
                    </div>
                  ))}
                </AccordionTab>
              ))}
            </Accordion>
            {/* {Object.entries(movesByGame).map(([game, moves]) => (
              <div key={game} className="game-section">
                <h3>{game.toUpperCase()}</h3>

                {moves.map((move) => (
                  <div key={move.name + move.level} className="move-row">
                    <span>Lv {move.level}</span>

                    <span>{move.name.replace(/-/g, " ")}</span>
                  </div>
                ))}
              </div>
            ))} */}
          </TabPanel>

          <TabPanel header="Evolution">
            <div className="evolution-chain">
              {evolutions.map((evo, index) => (
                <div key={evo.name} className="evolution-item">
                  <img
                    src={`https://img.pokemondb.net/sprites/home/normal/${evo.name}.png`}
                    alt={evo.name}
                    className="evolution-image"
                  />

                  <span className="evolution-name">
                    {evo.name.toUpperCase()}
                  </span>

                  {evo.minLevel && (
                    <span className="evolution-level">Lv {evo.minLevel}</span>
                  )}

                  {index < evolutions.length - 1 && (
                    <span className="evolution-arrow">→</span>
                  )}
                </div>
              ))}
            </div>
          </TabPanel>
          {/* <TabPanel header="Evolution">

  <div className="evolution-chain">

    {evolutions.map((evo, index) => (

      <div key={evo} className="evolution-item">

        <img
          src={getSprite(evo)}
          alt={evo}
          className="evolution-image"
        />

        <span className="evolution-name">
          {evo.toUpperCase()}
        </span>

        {index < evolutions.length - 1 && (
          <span className="evolution-arrow">→</span>
        )}

      </div>

    ))}

  </div>

</TabPanel> */}
          {/* <TabPanel header="Evolution">
            <div className="evolution-chain">
              {evolutions.map((evo) => (
                <div key={evo} className="evolution-item">
                  {evo}
                </div>
              ))}
            </div>
          </TabPanel> */}
          {/* <TabPanel header="Moves">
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
          </TabPanel> */}
        </TabView>
      </Card>
    </div>
  );
}
