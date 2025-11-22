import { Link } from "react-router-dom"
import { Heart } from "lucide-react"

function Footer() {
  return (
    <footer className="mt-auto py-8 border-t border-white/20 bg-white/10 backdrop-blur-sm">
      <div className="text-center text-sm text-gray-600">
        <p className="flex items-center justify-center gap-1">
          Made with <Heart size={16} className="text-red-500 fill-red-500" /> using{' '}
          <a 
            href="https://pokeapi.co/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 font-bold hover:underline"
          >
            PokéAPI
          </a>
        </p>
        <p className="mt-2 text-xs text-gray-400">
          Pokémon and Pokémon character names are trademarks of Nintendo.
        </p>
      </div>
    </footer>
  )
}

export default Footer
