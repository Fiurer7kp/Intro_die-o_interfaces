export default function Home() {
  return (
    <main className="h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white w-80 rounded-2xl shadow-xl overflow-hidden flex flex-col">
        
        <img
          src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
          alt="Landscape"
          className="w-full h-48 object-cover"
        />

        <div className="p-5 flex flex-col gap-3">
          <h2 className="text-xl font-bold text-gray-800">
            Beautiful Landscape
          </h2>

          <p className="text-gray-600 text-sm">
            Pine forest with mesmerizing mountain views.
          </p>

          <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition">
            Learn More
          </button>
        </div>

      </div>

    </main>
  );
}