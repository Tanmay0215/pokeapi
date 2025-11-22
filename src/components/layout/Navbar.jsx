import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu as MenuIcon } from 'lucide-react'
import Sidebar from './Sidebar'

function Navbar() {
  const [openSidebar, setOpenSidebar] = useState(false)
  return (
    <div className="p-4 flex justify-between items-center bg-white/50 backdrop-blur-md shadow-sm rounded-xl mb-6">
      <span className="tracking-tighter text-red-400 text-3xl font-bold hover:scale-105 transition-transform">
        <Link to="/">Pokémon Gallery</Link>
      </span>
      <div className="hidden md:block">
        <div className="flex gap-5 text-md font-semibold flex-wrap capitalize text-gray-700">
          <Link to="/" className="hover:text-red-400 transition-colors">Home</Link>
          <Link to="/my-pokemons" className="hover:text-red-400 transition-colors">My Pokemons</Link>
          <Link to="/random" className="hover:text-red-400 transition-colors">Random</Link>
          <Link to="/scan" className="hover:text-red-400 transition-colors">Search</Link>
          <Link to="/shadow" className="hover:text-red-400 transition-colors">Guess the Pokemon</Link>
        </div>
      </div>
      <div className="flex md:hidden">
        <button onClick={() => setOpenSidebar(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <MenuIcon className="h-6 w-6 text-gray-700" />
        </button>
        <Sidebar open={openSidebar} setOpen={setOpenSidebar} />
      </div>
    </div>
  )
}

export default Navbar
