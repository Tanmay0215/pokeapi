import PokemonCard from "../components/pokemon/PokemonCard";
import { getWishlist } from "../lib/wishlist";
import { Heart } from "lucide-react";

const MyPokemons = () => {
  const myPokemons = getWishlist();

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-red-500 font-serif flex items-center justify-center gap-3">
          <Heart className="fill-red-500" /> My Collection
        </h1>
        <p className="text-gray-500">
          Your favorite Pokémon, all in one place.
        </p>
      </div>

      {myPokemons.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-xl text-gray-400">
            You haven't caught any Pokémon yet!
          </p>
          <p className="text-gray-400 mt-2">
            Go explore and add some to your wishlist.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {myPokemons.map((pokemon, index) => (
            <PokemonCard key={`${pokemon.name}-${index}`} name={pokemon.name} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPokemons;
