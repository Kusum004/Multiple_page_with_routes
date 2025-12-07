// ./app/about/page.tsx

export default function AboutPage() {
  return (
    <div className="p-10 bg-white rounded-lg shadow-2xl text-center">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
        The About Page
      </h1>
      <p className="text-lg text-gray-600">
        This route successfully uses the consistent Header and Footer from your CustomLayout.
      </p>
    </div>
  );
}