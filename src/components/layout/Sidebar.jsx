import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Home, Shuffle, Heart, Search, HelpCircle, X, ChevronRight, Zap } from 'lucide-react'

function Menu({ open, setOpen }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [open])

  const menuItems = [
    { path: '/', label: 'Home', icon: <Home size={24} /> },
    { path: '/random', label: 'Random', icon: <Shuffle size={24} /> },
    { path: '/my-pokemons', label: 'My Pokémons', icon: <Heart size={24} /> },
    { path: '/scan', label: 'Search', icon: <Search size={24} /> },
    { path: '/shadow', label: 'Guess the Pokémon', icon: <HelpCircle size={24} /> },
  ]

  const handleLinkClick = () => {
    setOpen(false)
  }

  if (open)
    return (
      <>
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in"
          onClick={() => setOpen(false)}
        />
        
        {/* Sidebar */}
        <div className="fixed right-0 top-0 h-screen w-80 bg-white/95 backdrop-blur-xl shadow-2xl z-50 animate-slide-in border-l border-gray-100">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h1 className="text-2xl font-bold text-gray-800">Menu</h1>
              <button 
                onClick={() => setOpen(false)}
                className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 transition-colors focus:outline-none"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 p-6 overflow-y-auto">
              <div className="space-y-2">
                {menuItems.map((item, index) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={handleLinkClick}
                    className="flex items-center gap-4 p-4 rounded-2xl text-gray-600 hover:bg-red-50 hover:text-red-500 transition-all duration-300 group"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <span className="text-gray-400 group-hover:text-red-500 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </span>
                    <span className="text-lg font-semibold group-hover:translate-x-1 transition-transform duration-300">
                      {item.label}
                    </span>
                    <ChevronRight 
                      className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                    />
                  </Link>
                ))}
              </div>
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/50">
              <div className="text-center">
                <div className="flex justify-center mb-2 text-yellow-400">
                    <Zap className="fill-current" size={32} />
                </div>
                <p className="text-sm text-gray-600 font-bold">
                  Pokémon Gallery
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Gotta catch 'em all!
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    )
}

export default Menu
