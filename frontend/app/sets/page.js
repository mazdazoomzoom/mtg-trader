import Link from 'next/link';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default async function Page() {
  const data = await fetch(`${API_BASE_URL}/api/v1/sets`);
  const sets = await data.json();

  //   console.log(sets);

  return (
    <main className="container mx-auto px-6 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Magic: The Gathering Sets
        </h1>
        <p className="text-lg text-gray-600">
          Explore all available MTG sets and expansions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sets.map((set) => (
          <div
            key={set.Code}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden border border-gray-200"
          >
            <div className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="flex-shrink-0 w-12 h-12 flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: set.IconSvg }}
                />
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-bold text-gray-800 leading-tight mb-2 h-12 flex items-start">
                    {set.Name}
                  </h2>
                  <span className="bg-indigo-100 text-indigo-800 text-sm font-semibold px-3 py-1 rounded-full">
                    {set.Code}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center text-gray-600">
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
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-sm">
                    Released: {new Date(set.release_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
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
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                  <span className="text-sm">{set.card_count} cards</span>
                </div>
                <div className="flex items-center text-gray-600">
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
                      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                    />
                  </svg>
                  <span className="text-sm capitalize">{set.set_type}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <Link href={`/sets/${set.Code}`}>
                  <button className="w-full bg-black hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                    View Cards
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
