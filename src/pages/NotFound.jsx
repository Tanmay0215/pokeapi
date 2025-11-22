import { Link } from 'react-router-dom';
import notfound from '../assets/404.png';

function NotFound() {
  return (
    <div className="flex flex-col justify-center items-center text-center py-20">
      <img src={notfound} alt="404 Not Found" className="w-64 h-64 mb-8 object-contain drop-shadow-md" />
      <h1 className="text-6xl font-bold mb-4 text-gray-800">404</h1>
      <p className="text-2xl mb-8 text-gray-600">Oops! Looks like a wild Snorlax blocked the path.</p>
      <Link 
        to="/" 
        className="px-8 py-3 bg-red-500 text-white rounded-full font-bold shadow-lg hover:bg-red-600 transition-all"
      >
        Return to Base
      </Link>
    </div>
  );
}

export default NotFound;
