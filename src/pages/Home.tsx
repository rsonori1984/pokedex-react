import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import { Paginator } from "primereact/paginator";
import { useSearchParams } from "react-router-dom";
import type { PokemonListItem } from "../types/pokemon";
import SkeletonCard from "../components/SkeletonCard";
import { InputText } from "primereact/inputtext";
import { getPokemons, getPokemonByName } from "../services/pokemonService";
import "./Home.scss";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchParam = searchParams.get("search") || "";
  const page = Number(searchParams.get("page")) || 1;

  const [search, setSearch] = useState(searchParam);
  const [loading, setLoading] = useState(true);
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [total, setTotal] = useState(0);

  const rows = 30;

  // Mantém input sincronizado com URL
  useEffect(() => {
    setSearch(searchParam);
  }, [searchParam]);

  useEffect(() => {
    setLoading(true);

    // 🔎 MODO BUSCA
    if (searchParam) {
      getPokemonByName(searchParam.toLowerCase())
        .then((result) => {
          const adapted: PokemonListItem = {
            name: result.name,
            url: `https://pokeapi.co/api/v2/pokemon/${result.id}/`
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

    // 📄 MODO LISTAGEM NORMAL
    const offset = (page - 1) * rows;

    getPokemons(rows, offset)
      .then((data) => {
        setPokemons(data.results);
        setTotal(data.count);
      })
      .finally(() => setLoading(false));

  }, [page, searchParam]);

  const handleSearch = () => {
    if (!search.trim()) {
      setSearchParams({ page: "1" });
      return;
    }

    setSearchParams({
      search: search.toLowerCase(),
      page: "1"
    });
  };

  const onPageChange = (event: any) => {
    const newPage = event.page + 1;

    setSearchParams({
      page: newPage.toString()
    });
  };

  return (
    <div className="pokedex-page">
      <h1 className="pokedex-title">Pokédex</h1>

      {/* <div className="search-bar">
        <InputText
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar Pokémon..."
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div> */}
<div className="search-bar">
  <span className="p-input-icon-left p-input-icon-right">
    <i
      className="pi pi-search search-icon"
      onClick={handleSearch}
    />
    
    <InputText
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Buscar Pokémon..."
      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
    />

    {search && (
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
          first={(page - 1) * rows}
          rows={rows}
          totalRecords={total}
          onPageChange={onPageChange}
        />
      )}

      <div className="pokedex-container">
        <div className={`pokemon-grid ${!loading ? "loaded" : ""}`}>
          {loading
            ? Array.from({ length: rows }).map((_, i) => (
                <SkeletonCard key={i} />
              ))
            : pokemons.map((pokemon) => (
                <PokemonCard key={pokemon.name} pokemon={pokemon} />
              ))}
        </div>
      </div>

      {!searchParam && (
        <Paginator
          first={(page - 1) * rows}
          rows={rows}
          totalRecords={total}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}