import Link from 'next/link';
import CardImage from '@/components/ui/CardImage';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default async function SetPage({ params }) {
  const { slug } = await params;
  const response = await fetch(`${API_BASE_URL}/api/v1/sets/${slug}`);
  if (!response.ok) {
    throw new Error('Failed to fetch set data');
  }
  const data = await response.json();
  const { set, cards } = data;

  return (
    <main className="container mx-auto px-6 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <Link
          href="/sets"
          className="inline-flex items-center text-gray-600 hover:text-gray-800 mb-4"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Sets
        </Link>

        <div className="flex items-center gap-6 mb-6">
          <div
            className="flex-shrink-0 w-16 h-16 flex items-center justify-center"
            dangerouslySetInnerHTML={{ __html: set.IconSvg }}
          />
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              {set.Name}
            </h1>
            <div className="flex items-center gap-4 text-gray-600">
              <span className="bg-indigo-100 text-indigo-800 text-sm font-semibold px-3 py-1 rounded-full">
                {set.Code}
              </span>
              <span className="text-sm capitalize">{set.set_type}</span>
              <span className="text-sm">
                Released: {new Date(set.release_at).toLocaleDateString()}
              </span>
              <span className="text-sm">{cards.length} cards</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
          >
            <CardImage card={card} />
            <div className="p-3">
              <h3
                className="font-semibold text-sm text-gray-800 truncate"
                title={card.name}
              >
                {card.name}
              </h3>
              <p className="text-xs text-gray-600 capitalize">
                {card.type_line}
              </p>
              {card.mana_cost && (
                <div className="mt-1 text-xs text-gray-500">
                  {card.mana_cost}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {cards.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No cards found for this set.</p>
        </div>
      )}
    </main>
  );
}
