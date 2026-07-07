import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import { Paginator } from "primereact/paginator";
import { useSearchParams } from "react-router-dom";
import type { PokemonListItem } from "../types/pokemon";
import SkeletonCard from "../components/SkeletonCard";
// import { InputText } from "primereact/inputtext";
import "./Home.scss";
import { AutoComplete } from "primereact/autocomplete";
import {
  getPokemons,
  getPokemonByName,
  getPokemonNames,
} from "../services/pokemonService";
// import Weather from "../components/Weather";

export default function Home() {
  const [pokemonNames, setPokemonNames] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const searchParam = searchParams.get("search") || "";
  const page = Number(searchParams.get("page")) || 1;

  const [search, setSearch] = useState(searchParam);
  const [loading, setLoading] = useState(true);
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [total, setTotal] = useState(0);

  const limit = 30;

  // Mantém input sincronizado com URL
  useEffect(() => {
    setSearch(searchParam);
  }, [searchParam]);

  useEffect(() => {
    getPokemonNames().then((result) => {
      setPokemonNames(result.map((pokemon) => pokemon.name));
    });
  }, []);

  useEffect(() => {
    setLoading(true);

    // 📄 MODO LISTAGEM NORMAL
    const offset = (page - 1) * limit;

    getPokemons(limit, offset)
      .then((data) => {
        setPokemons(data.results);
        setTotal(data.count);
      })
      .finally(() => setLoading(false));
    // 🔎 MODO BUSCA
    if (searchParam) {
      getPokemonByName(searchParam.toLowerCase())
        .then((result) => {
          const adapted: PokemonListItem = {
            name: result.name,
            url: `https://pokeapi.co/api/v2/pokemon/${result.id}/`,
          };

          setPokemons([adapted]);
          setTotal(1);
        })
        .catch(() => {
          setPokemons([]);
          setTotal(0);
        })
        .finally(() => setLoading(false));

      return;
    }
  }, [page, searchParam]);

  // const handleSearch = () => {
  //   if (!search.trim()) {
  //     setSearchParams({ page: "1" });
  //     return;
  //   }

  //   setSearchParams({
  //     search: search.toLowerCase(),
  //     page: "1",
  //   });
  // };

  const onPageChange = (event: any) => {
    const newPage = event.page + 1;

    setSearchParams({
      page: newPage.toString(),
    });
  };

  const searchPokemon = (event: { query: string }) => {
    const query = event.query.toLowerCase();

    const filtered = pokemonNames
      // .filter((name) => name.startsWith(query))
      .filter((name) => name.includes(query))
      .slice(0, 10);

    setSuggestions(filtered);
  };

  const handleSearch = (value?: string) => {
    const term = (value ?? search).trim().toLowerCase();

    if (!term) {
      setSearchParams({ page: "1" });
      return;
    }

    setSearchParams({
      search: term,
      page: "1",
    });
  };

  return (
    <div className="pokedex-page">
      <h1 className="pokedex-title">Pokédex</h1>
      <div className="search-bar">
        <span className="p-input-icon-left p-input-icon-right">
          {/*<i className="pi pi-search search-icon" onClick={handleSearch} />*/}

          {/* <InputText
            value={search}
            onChange={(search) => setSearch(search.target.value)}
            placeholder="Buscar Pokémon..."
            onKeyDown={(search) => search.key === "Enter" && handleSearch()}
          /> */}
          <AutoComplete
            value={search}
            suggestions={suggestions}
            completeMethod={searchPokemon}
            onChange={(e) => setSearch(e.value)}
            onSelect={(e) => handleSearch(e.value)}
            placeholder="Buscar Pokémon..."
            dropdown
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          {search.length >= 3 && (
            <i
              className="pi pi-times clear-icon"
              onClick={() => {
                setSearch("");
                setSearchParams({ page: "1" });
              }}
            />
          )}
        </span>
      </div>

      {!searchParam && (
        <Paginator
          first={(page - 1) * limit}
          rows={limit}
          totalRecords={total}
          onPageChange={onPageChange}
        />
      )}

      <div className="pokedex-container">
        <div className={`pokemon-grid ${!loading ? "loaded" : ""}`}>
          {loading
            ? Array.from({ length: limit }).map((_, i) => (
                <SkeletonCard key={i} />
              ))
            : pokemons.map((pokemon) => (
                <PokemonCard key={pokemon.name} pokemon={pokemon} />
              ))}
        </div>
      </div>

      {!searchParam && (
        <Paginator
          first={(page - 1) * limit}
          rows={limit}
          totalRecords={total}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}
