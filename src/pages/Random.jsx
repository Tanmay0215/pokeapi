import { useState, useEffect } from 'react'
import { useAllPokemons } from '../hooks/usePokemon'
import PokemonCard from '../components/pokemon/PokemonCard'
import Loader from '../components/ui/Loader'
import { Shuffle } from 'lucide-react'

function RandomPokemon() {
  const { data: allPokemons, isLoading } = useAllPokemons()
  const [randomPokemonName, setRandomPokemonName] = useState(null)

  const generateRandom = () => {
    if (allPokemons && allPokemons.length > 0) {
      const randomIndex = Math.floor(Math.random() * allPokemons.length)
      setRandomPokemonName(allPokemons[randomIndex].name)
    }
  }

  useEffect(() => {
    if (allPokemons && !randomPokemonName) {
      generateRandom()
    }
  }, [allPokemons])

  if (isLoading || !randomPokemonName) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader />
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-10">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 font-serif mb-2">Random Encounter!</h1>
        <p className="text-gray-500">A wild Pokémon appeared!</p>
      </div>

      <div className="scale-125 transform transition-transform hover:scale-150 duration-300">
        <PokemonCard name={randomPokemonName} />
      </div>

      <button
        onClick={generateRandom}
        className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all hover:-translate-y-1"
      >
        <Shuffle size={20} />
        Find Another
      </button>
    </div>
  )
}

export default RandomPokemon
