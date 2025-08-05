import Link from 'next/link';

function Header() {
  return (
    <header className="bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white border-b border-orange-500/20 shadow-lg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-orange-400/10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
              MTG-Trader
            </h1>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a
              href="/"
              className="text-gray-200 hover:text-orange-400 transition-all duration-300 hover:scale-105 font-medium"
            >
              Home
            </a>
            <Link
              href="/sets"
              className="text-gray-200 hover:text-orange-400 transition-all duration-300 hover:scale-105 font-medium"
            >
              Browse Cards
            </Link>
            <a
              href="/search-cards"
              className="text-gray-200 hover:text-orange-400 transition-all duration-300 hover:scale-105 font-medium"
            >
              Search Cards
            </a>
            <a
              href="#"
              className="text-gray-200 hover:text-orange-400 transition-all duration-300 hover:scale-105 font-medium"
            >
              My Decks
            </a>
            <a
              href="#"
              className="text-gray-200 hover:text-orange-400 transition-all duration-300 hover:scale-105 font-medium"
            >
              Collection
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
