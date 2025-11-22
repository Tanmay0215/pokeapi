import { useNavigate, useParams } from 'react-router-dom'
import { TypeColor } from '../context/Types'
import { useEffect, useState } from 'react'
import Loader from '../components/ui/Loader'
import { usePokemonDetails } from '../hooks/usePokemon'
import {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
} from '../lib/wishlist'
import { Heart, ArrowLeft, Ruler, Weight } from 'lucide-react'
import clsx from 'clsx'

const Pokemon = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [inWishlist, setInWishlist] = useState(false)

  const { data: pokemonData, isLoading, isError } = usePokemonDetails(id)

  // Check wishlist status when id changes
  useEffect(() => {
    // Need to convert id to number if stored as number, or string if stored as string
    // Pokemon API returns id as number.
    if (id) {
      setInWishlist(isInWishlist(Number(id)) || isInWishlist(String(id)))
    }
  }, [id])

  const handleWishlistClick = () => {
    if (!pokemonData) return

    const pokemonForWishlist = {
      id: pokemonData.id,
      name: pokemonData.name,
      sprite: pokemonData.sprites.other['official-artwork'].front_default,
      types: pokemonData.types.map((t) => t.type.name),
    }

    if (inWishlist) {
      removeFromWishlist(pokemonData.id)
      setInWishlist(false)
    } else {
      addToWishlist(pokemonForWishlist)
      setInWishlist(true)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader />
      </div>
    )
  }

  if (isError || !pokemonData) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-500">Pokémon not found!</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-blue-500 hover:underline">
          Go back home
        </button>
      </div>
    )
  }

  const sprite = pokemonData.sprites.other['official-artwork'].front_default || pokemonData.sprites.front_default
  const types = pokemonData.types.map((type) => type.type.name)

  return (
    <div className="max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className={clsx(
          "h-32 md:h-48 w-full relative", 
          TypeColor[types[0]] || "bg-gray-200"
        )}>
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 md:left-12 md:translate-x-0">
            <div className="bg-white p-2 rounded-full shadow-lg">
               <img
                src={sprite}
                alt={pokemonData.name}
                className="h-32 w-32 md:h-48 md:w-48 object-contain bg-gray-50 rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="pt-20 px-6 pb-8 md:pl-64">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="capitalize text-4xl font-bold text-gray-800">
                {pokemonData.name}
              </h1>
              <div className="flex gap-2 mt-2">
                {types.map((type) => (
                  <span
                    key={type}
                    onClick={() => navigate(`/type/${type}`)}
                    className={clsx(
                      "px-3 py-1 rounded-full text-sm font-medium cursor-pointer hover:opacity-80 transition-opacity text-gray-900",
                      TypeColor[type] || "bg-gray-200"
                    )}
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={handleWishlistClick}
              className={clsx(
                "mt-4 md:mt-0 flex items-center gap-2 px-6 py-2 rounded-full font-semibold transition-all shadow-sm",
                inWishlist 
                  ? "bg-red-100 text-red-600 hover:bg-red-200" 
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              <Heart size={20} fill={inWishlist ? "currentColor" : "none"} />
              {inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Stats */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Base Stats</h3>
              <div className="space-y-3">
                {pokemonData.stats.map((stat) => (
                  <div key={stat.stat.name}>
                    <div className="flex justify-between text-sm mb-1 capitalize text-gray-600">
                      <span>{stat.stat.name.replace('-', ' ')}</span>
                      <span className="font-semibold">{stat.base_stat}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div 
                        className="bg-blue-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${Math.min(stat.base_stat, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-3">Physical Traits</h3>
                <div className="flex gap-6">
                   <div className="flex items-center gap-2">
                     <Weight size={20} className="text-gray-400" />
                     <div>
                       <p className="text-xs text-gray-500">Weight</p>
                       <p className="font-semibold">{pokemonData.weight / 10} kg</p>
                     </div>
                   </div>
                   <div className="flex items-center gap-2">
                     <Ruler size={20} className="text-gray-400" />
                     <div>
                       <p className="text-xs text-gray-500">Height</p>
                       <p className="font-semibold">{pokemonData.height / 10} m</p>
                     </div>
                   </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Abilities</h3>
                <div className="flex flex-wrap gap-2">
                  {pokemonData.abilities.map((ability) => (
                    <span 
                      key={ability.ability.name} 
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg capitalize text-sm font-medium border border-blue-100"
                    >
                      {ability.ability.name.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pokemon
