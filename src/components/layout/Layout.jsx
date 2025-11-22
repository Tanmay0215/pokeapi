import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children, title = 'Pokémon Gallery', description = 'Explore the world of Pokémon' }) => {
  return (
    <div className="min-h-screen font-manrope bg-linear-to-r from-blue-100 to-purple-100 flex flex-col">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navbar />
      <main className="grow container mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;

