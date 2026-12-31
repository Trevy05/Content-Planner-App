export default function Loading() {
  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((number) => (
          <div key={number}>
            {
              <div className="space-y-5 min-h-28 p-4 border border-gray-600 rounded-lg">
                <div className="bg-gray-600 rounded-lg h-3 animate-pulse w-2/3"></div>
                <div className="bg-gray-600 rounded-lg h-8 animate-pulse w-1/3"></div>
              </div>
            }
          </div>
        ))}
      </div>
      <div className="space-y-6 rounded-lg p-4 border border-gray-600 mt-6">
        {[1, 2, 3, 4, 5, 6,7,8,9,10].map((number) => (
          <div key={number} className="flex gap-4">
            <div className="h-4 animate-pulse bg-gray-600 rounded-lg w-1/3"></div>
            <div className="h-4 animate-pulse bg-gray-600 rounded-lg flex-1"></div>
            <div className="h-4 animate-pulse bg-gray-600 rounded-lg flex-1"></div>
            <div className="h-4 animate-pulse bg-gray-600 rounded-lg flex-1"></div>
            <div className="h-4 animate-pulse bg-gray-600 rounded-lg flex-1"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
