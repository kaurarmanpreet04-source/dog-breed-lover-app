import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBreeds,
  fetchBreedImages,
} from "./features/dogs/dogSlice";

function App() {
  const dispatch = useDispatch();
  const { breeds, images, loading, error } = useSelector(
    (state) => state.dogs
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    dispatch(fetchBreeds());
  }, [dispatch]);

  const filteredBreeds = breeds.filter((breed) =>
    breed.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (breed) => {
    setSearchTerm(breed);
    dispatch(fetchBreedImages(breed));
    setShowDropdown(false);
  };

  const handleSearch = () => {
    if (searchTerm.trim() !== "") {
      dispatch(fetchBreedImages(searchTerm));
      setShowDropdown(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-gray-200">

      <header className="bg-[#1e293b] py-8 shadow-xl">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold text-cyan-400">
            DogScape
          </h1>
          <p className="mt-3 text-lg text-gray-400">
            Discover Beautiful Dog Breeds – Immersive Gallery Experience
          </p>
        </div>
      </header>

      <section className="py-12 flex justify-center">
        <div className="relative flex items-center gap-4 w-[520px]">

          <div className="relative w-full">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowDropdown(true);
              }}
              onClick={() => setShowDropdown(true)}
              onKeyDown={handleKeyDown}
              placeholder="Search Dog Breed..."
              className="w-full px-4 py-3 bg-[#1e293b] border border-cyan-500 rounded-xl focus:outline-none"
            />

            {showDropdown && filteredBreeds.length > 0 && (
              <ul className="absolute w-full max-h-60 overflow-y-auto bg-[#111827] border border-cyan-500 rounded-xl mt-2 z-10 shadow-xl">
                {filteredBreeds.slice(0, 10).map((breed) => (
                  <li
                    key={breed}
                    onClick={() => handleSelect(breed)}
                    className="px-4 py-2 hover:bg-cyan-600 cursor-pointer transition"
                  >
                    {breed}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            onClick={handleSearch}
            className="px-8 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-xl font-semibold shadow-lg transition whitespace-nowrap"
          >
            Search
          </button>

        </div>
      </section>

      <main className="flex-1 px-8 pb-16">

        {loading && (
          <p className="text-center text-xl text-cyan-400">
            Loading Images...
          </p>
        )}

        {error && (
          <p className="text-center text-red-500 mb-6">
            {error}
          </p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl shadow-lg transform hover:scale-105 transition duration-500"
            >
              <img
                src={img}
                alt="dog"
                className="w-full h-72 object-cover"
              />
            </div>
          ))}
        </div>

      </main>

      <footer className="bg-[#1e293b] py-6 text-center text-gray-400">
        © 2026 DogScape. All Rights Reserved.
      </footer>

    </div>
  );
}

export default App;