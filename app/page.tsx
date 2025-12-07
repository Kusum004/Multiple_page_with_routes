// ./app/page.tsx (Replace the entire file content)

export default function HomePage() {
  return (
    // Mobile-first: default is 1 column. md:grid-cols-2 starts at 768px.
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* Card 1: Main Feature */}
      <div className="p-6 bg-white rounded-lg shadow-xl border-t-4 border-indigo-500">
        <h1 className="text-3xl font-bold text-indigo-700 mb-3">
          Mobile-First Home Page
        </h1>
        <p className="text-gray-600">
          This content is now responsive. It takes up the full width on mobile 
          and switches to a two-column grid on larger screens.
        </p>
      </div>
      
      {/* Card 2: Sidebar/Secondary Info */}
      <div className="p-6 bg-white rounded-lg shadow-md border-t-4 border-gray-300">
        <h2 className="text-xl font-bold mb-3">Responsive Grid Demo</h2>
        <p className="text-gray-600">
          Resize your browser window to see the grid transition from 1 column (mobile) to 2 columns (desktop).
        </p>
        <a href="/about" className="block mt-4 text-indigo-600 hover:text-indigo-800 font-medium">
          Go to About Page (MPA Test)
        </a>
      </div>
    </div>
  );
}