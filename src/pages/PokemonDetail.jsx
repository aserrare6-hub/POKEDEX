import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPokemonByName, getPokemonSpecies } from "../api/api";

export default function PokemonDetail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [evolutions, setEvolutions] = useState([]);

  useEffect(() => {
    const loadPokemon = async () => {
      const data = await getPokemonByName(name);
      setPokemon(data);
      const species = await getPokemonSpecies(name);

      const evoUrl = species.evolution_chain.url;
      const evoResponse = await fetch(evoUrl);
      const evoData = await evoResponse.json();

      const evoList = [];
      let current = evoData.chain;

      while (current) {
        const urlParts = current.species.url.split("/");
        const pokemonId = urlParts[urlParts.length - 2];

        evoList.push({
          name: current.species.name,
          id: pokemonId
        });

        current = current.evolves_to[0];
      }
      
      console.log(evoList);
      setEvolutions(evoList);
    };

    loadPokemon();
  }, [name]);

  if (!pokemon) return <p>Carregant...</p>;

  return (
    <section className="pokemon-detail-page">
      <h1>
        {pokemon.name} N.º {String(pokemon.id).padStart(4, "0")}
      </h1>

      <div className="detail-layout">
        <div className="detail-left">
          <div className="pokemon-images">
            <div className="pokemon-image-card">
              <img
                src={pokemon.sprites.other["official-artwork"].front_default}
                alt={pokemon.name}
              />
              <p>Normal</p>
            </div>

            <div className="pokemon-image-card">
              <img
                src={pokemon.sprites.other["official-artwork"].front_shiny}
                alt={`${pokemon.name} shiny`}
              />
              <p>Shiny </p>
            </div>
          </div>

          <div className="stats-box">
            <h3>Punts de base</h3>

            {pokemon.stats.map((stat) => (
              <div key={stat.stat.name} className="stat-row">
                <span>{stat.stat.name}</span>

                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{ width: `${stat.base_stat / 2}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-right">
          <p className="description">
            Informació del Pokémon.
          </p>

          <div className="info-panel">
            <div>
              <span>Altura</span>
              <strong>{pokemon.height / 10} m</strong>
            </div>

            <div>
              <span>Pes</span>
              <strong>{pokemon.weight / 10} kg</strong>
            </div>

            <div>
              <span>ID</span>
              <strong>#{pokemon.id}</strong>
            </div>

            <div>
              <span>Habilitats</span>
              <strong>
                {pokemon.abilities
                  .map((a) => a.ability.name)
                  .join(", ")}
              </strong>
            </div>
          </div>

          <h3>Tipo</h3>

          <div className="type-list">
            {pokemon.types.map((type) => (
              <span
                key={type.type.name}
                className={`type ${type.type.name}`}
              >
                {type.type.name}
              </span>
            ))}
          </div>

          <h3>Debilitats</h3>

          <div className="weakness-list">
            {pokemon.types.map((type) => {
              const weaknesses = {
                grass: ["fire", "ice", "flying", "bug"],
                fire: ["water", "ground", "rock"],
                water: ["electric", "grass"],
                electric: ["ground"],
                poison: ["ground", "psychic"],
                bug: ["fire", "flying", "rock"],
                normal: ["fighting"],
              };

              return weaknesses[type.type.name]?.map((weak) => (
                <span
                  key={weak}
                  className={`type ${weak}`}
                >
                  {weak}
                </span>
              ));
            })}
          </div>
        </div>
      </div>

      <h3>Evolucions</h3>

          <div className="evolution-box">
            {evolutions.map((evo, index) => (
              <div key={evo.id} className="evolution-step">
                <div className="evo-card">
                  <img
                    src={`https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(evo.id).padStart(3, "0")}.png`}
                    alt={evo.name}
                  />
                  <p>{evo.name}</p>
                </div>

                {index < evolutions.length - 1 && (
                  <div className="arrow">{">"}</div>
                )}
              </div>
            ))}
          </div>
    </section>
  );
}