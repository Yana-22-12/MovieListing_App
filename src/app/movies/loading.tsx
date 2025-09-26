export const metadata ={
  title:"Loading...",
  description:"Loading your content ..."
}

export default function MoviesSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 p-6 animate-pulse">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="bg-gray-800 rounded-lg shadow-md overflow-hidden"
        >
          <div className="w-full h-60 bg-gray-700"></div>

         
          <div className="p-3">
            <div className="h-5 w-3/4 bg-gray-600 rounded mb-2"></div>
            <div className="h-4 w-1/2 bg-gray-700 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
