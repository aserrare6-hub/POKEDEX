import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPokemonsWithDetails } from "../api/api";

export default function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        const data = await getPokemonsWithDetails(1025);
        setPokemons(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadPokemons();
  }, []);

  if (loading) return <p>Carregant...</p>;
  const getTypeClass = (types) => {
  const mainType = types[0].type.name;

  const colors = {
    grass: "grass",
    fire: "fire",
    water: "water",
    poison: "poison",
    electric: "electric",
    bug: "bug",
    normal: "normal",
  };

  return colors[mainType] || "normal";
  };
  
  return (
    <section>
      <h2>Llistat de Pokémon</h2>

      <div className="grid">
        {pokemons.map((pokemon) => (
          <Link
            key={pokemon.id}
            to={`/pokemon/${pokemon.name}`}
            className={`card ${getTypeClass(pokemon.types)}`}
          >
            <img
              src={pokemon.sprites.other["official-artwork"].front_default}
              alt={pokemon.name}
            />
            <p>{pokemon.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}