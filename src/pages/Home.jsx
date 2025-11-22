import { useState, useEffect } from 'react'
import { useAllPokemons, useTypeDetails } from '../hooks/usePokemon'
import PokemonCard from '../components/pokemon/PokemonCard'
import Loader from '../components/ui/Loader'
import { Search, Filter } from 'lucide-react'

function Home() {
  const [selectedType, setSelectedType] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [displayedCount, setDisplayedCount] = useState(24)

  const { data: allPokemons, isLoading: isLoadingAll } = useAllPokemons()
  const { data: typeData, isLoading: isLoadingType } = useTypeDetails(selectedType !== 'all' ? selectedType : null)

  const types = [
    'All', 'Normal', 'Fighting', 'Flying', 'Poison', 'Ground', 'Rock', 'Bug', 'Ghost', 'Fire',
    'Water', 'Grass', 'Electric', 'Psychic', 'Ice', 'Dragon', 'Dark', 'Steel', 'Fairy',
  ]

  // Determine which list to use
  const sourceList = selectedType === 'all' 
    ? (allPokemons || []) 
    : (typeData?.pokemon?.map(p => p.pokemon) || [])

  // Filter by search query
  const filteredList = sourceList.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Pagination (Infinite Scroll simulated)
  const visibleList = filteredList.slice(0, displayedCount)

  const handleLoadMore = () => {
    setDisplayedCount(prev => prev + 24)
  }

  const isLoading = (selectedType === 'all' && isLoadingAll) || (selectedType !== 'all' && isLoadingType)

  // Reset display count on filter change
  useEffect(() => {
    setDisplayedCount(24)
  }, [selectedType, searchQuery])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold font-serif text-red-500 drop-shadow-sm">
          The Ultimate Pokédex
        </h1>
        <p className="text-gray-600">Discover and explore the world of Pokémon</p>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 max-w-2xl mx-auto">
          <div className="relative w-full md:w-2/3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search Pokémon..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white rounded-xl shadow-sm border border-gray-200 focus:ring-2 focus:ring-red-300 focus:border-transparent outline-none transition-all"
            />
          </div>
          
          <div className="relative w-full md:w-1/3">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              className="w-full pl-10 pr-4 py-3 bg-white rounded-xl shadow-sm border border-gray-200 focus:ring-2 focus:ring-red-300 focus:border-transparent outline-none appearance-none cursor-pointer transition-all"
              onChange={(e) => setSelectedType(e.target.value)}
              value={selectedType}
            >
              {types.map((type, index) => (
                <option
                  key={index}
                  value={type.toLowerCase()}
                >
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col justify-center items-center h-64">
          <Loader />
          <p className="mt-4 text-gray-500 animate-pulse">Catching them all...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {visibleList.map((pokemon) => (
              <PokemonCard key={pokemon.name} name={pokemon.name} />
            ))}
          </div>
          
          {visibleList.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">No Pokémon found matching your criteria.</p>
            </div>
          )}

          {visibleList.length < filteredList.length && (
            <div className="flex justify-center pt-8">
              <button 
                onClick={handleLoadMore}
                className="px-8 py-3 bg-red-500 text-white rounded-full font-semibold shadow-lg hover:bg-red-600 hover:scale-105 transition-all"
              >
                Load More Pokémon
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Home
