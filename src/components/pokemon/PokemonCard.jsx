import { useNavigate } from 'react-router-dom'
import { TypeColor } from '../../context/Types'
import { usePokemonDetails } from '../../hooks/usePokemon'
import Loader from '../ui/Loader'

const PokemonCard = ({ name }) => {
  const navigate = useNavigate()
  const { data: pokemon, isLoading, isError } = usePokemonDetails(name)

  if (isLoading) return <div className="p-4 rounded-lg shadow-md h-64 flex items-center justify-center bg-gray-100"><Loader /></div>
  if (isError || !pokemon) return <div className="p-4 rounded-lg shadow-md h-64 flex items-center justify-center bg-red-50">Error</div>

  const sprite = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default
  const types = pokemon.types.map((t) => t.type.name)

  return (
    <div
      className={`${
        TypeColor[types[0]] || 'bg-gray-200'
      } bg-opacity-50 p-4 rounded-lg flex flex-col items-center shadow-md transform transition duration-500 md:hover:scale-105`}
    >
      <img 
        src={sprite} 
        alt={pokemon.name} 
        className="h-32 cursor-pointer drop-shadow-md hover:drop-shadow-xl transition-all" 
        onClick={() => navigate(`/pokemon/${pokemon.id}`)} 
        loading="lazy"
      />
      <div className="text-md p-2 uppercase font-semibold tracking-wide text-gray-800">{pokemon.name}</div>
      <div className="flex flex-wrap capitalize gap-1">
        {types.map((type, index) => (
          <div
            key={index}
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/type/${type}`)
            }}
            className={`${TypeColor[type] || 'bg-gray-200'} px-3 py-1 rounded-full text-xs bg-opacity-60 text-gray-900 cursor-pointer font-medium hover:opacity-80`}
          >
            {type}
          </div>
        ))}
      </div>
    </div>
  )
}

export default PokemonCard
