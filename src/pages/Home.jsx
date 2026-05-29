import PokemonList from "../components/PokemonList";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [search, setSearch] = useState("");
const navigate = useNavigate();

const handleSearch = (e) => {
  e.preventDefault();

  if (!search.trim()) return;

  navigate(`/pokemon/${search.toLowerCase()}`);
};
  return (
    <section>
      <h2>Benvingut a la Pokédex</h2>
      <form className="search-box" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">🔍</button>
      </form>
      <PokemonList />
    </section>
  );
}