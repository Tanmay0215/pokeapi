import { useParams, useNavigate } from 'react-router-dom'
import { TypeColor } from '../context/Types'
import Loader from '../components/ui/Loader'
import PokemonCard from '../components/pokemon/PokemonCard'
import { useTypeDetails } from '../hooks/usePokemon'
import { ArrowLeft, Swords, Zap } from 'lucide-react'
import clsx from 'clsx'

function Type() {
  const { id: typeName } = useParams()
  const navigate = useNavigate()
  const { data: typeData, isLoading } = useTypeDetails(typeName)

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader />
      </div>
    )
  }

  if (!typeData) {
      return <div>Type not found</div>
  }

  const moves = typeData.moves.slice(0, 20)
  const pokemons = typeData.pokemon.slice(0, 20) // Limit to 20 for performance or implement load more

  return (
    <div className="space-y-8">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <div className={clsx(
          "rounded-3xl p-8 text-white shadow-lg relative overflow-hidden",
          TypeColor[typeName] || "bg-gray-500"
      )}>
         <div className="relative z-10 text-center">
            <h1 className="text-6xl font-bold uppercase tracking-widest drop-shadow-md">{typeName}</h1>
            <p className="mt-2 text-white/90 font-medium">Type Analysis</p>
         </div>
         <div className="absolute top-0 left-0 w-full h-full bg-white/10 backdrop-blur-[2px]"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Moves Section */}
         <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Swords className="text-red-500" /> Top Moves
                </h2>
                <div className="flex flex-wrap gap-2">
                    {moves.map((m) => (
                        <span 
                            key={m.name}
                            className={clsx(
                                "px-3 py-1 text-xs font-bold uppercase rounded-full text-white shadow-sm",
                                TypeColor[typeName] || "bg-gray-500"
                            )}
                        >
                            {m.name.replace('-', ' ')}
                        </span>
                    ))}
                </div>
            </div>
         </div>

         {/* Pokemons Section */}
         <div className="lg:col-span-2">
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <Zap className="text-yellow-500" /> Key Pokémon
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {pokemons.map((p) => (
                        <PokemonCard key={p.pokemon.name} name={p.pokemon.name} />
                    ))}
                </div>
             </div>
         </div>
      </div>
    </div>
  )
}

export default Type
