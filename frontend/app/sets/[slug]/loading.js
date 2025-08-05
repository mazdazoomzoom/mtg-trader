export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="container mx-auto px-6 py-8">
        {/* Header Section Skeleton */}
        <div className="mb-8 animate-pulse">
          <div className="h-4 bg-gray-300 rounded w-24 mb-4"></div>

          <div className="flex items-center gap-6 mb-6">
            <div className="flex-shrink-0 w-16 h-16 bg-gray-300 rounded"></div>
            <div>
              <div className="h-10 bg-gray-300 rounded w-80 mb-2"></div>
              <div className="flex items-center gap-4">
                <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                <div className="h-4 bg-gray-200 rounded w-20"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(24)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse"
            >
              <div className="aspect-[5/7] bg-gray-300"></div>
              <div className="p-3">
                <div className="h-4 bg-gray-300 rounded w-full mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4 mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
