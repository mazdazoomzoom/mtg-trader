import Header from '@/components/ui/Header';
import RandomCard from '@/components/ui/RandomCard';

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Welcome to <span className="text-orange-400">MTG-Trader</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Your ultimate destination for Magic: The Gathering card trading,
          collection management, and discovering the vast multiverse of cards.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Random Card Feature */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            🎲 Discover Random Cards
          </h2>
          <p className="text-gray-600 mb-6 text-center">
            Explore the magical world of MTG with our random card feature.
            Discover new cards, learn about their abilities, and expand your
            knowledge!
          </p>
          <RandomCard />
        </div>

        {/* About MTG-Trader */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            ⚡ About MTG-Trader
          </h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-bold">1</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Card Discovery
                </h3>
                <p className="text-gray-600">
                  Browse and discover thousands of Magic cards with detailed
                  information and artwork.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-bold">2</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Trading Platform
                </h3>
                <p className="text-gray-600">
                  Connect with other players to trade cards and build your
                  perfect deck.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-bold">3</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Collection Management
                </h3>
                <p className="text-gray-600">
                  Keep track of your collection, wishlist, and trading history
                  all in one place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-orange-400/20 rounded-2xl"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4 text-white">
              Ready to Start Trading?
            </h2>
            <p className="text-xl text-gray-200 mb-6">
              Join thousands of Magic players in the ultimate trading
              experience.
            </p>
            <button className="bg-gradient-to-r from-orange-500 to-orange-400 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-500 transition-all duration-300 shadow-lg hover:shadow-orange-500/25 transform hover:scale-105">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
