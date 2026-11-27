
import React, { useState } from "react";


const categories = [
  ["Fashion", 215],
  ["Electronics", 142],
  ["Games", 25],
  ["Books", 81],
  ["Mobile", 354],
  ["Bags", 41],
  ["Beauty products", 35],
  ["Grocery", 41],
];

const products = [
  {
    id: 1,
    name: "Classic round neck t-shirt",
    category: "Fashion",
    price: 103,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    label: "Featured",
  },
  {
    id: 2,
    name: "Man's training shoes",
    category: "Fashion",
    price: 180,
    oldPrice: 130,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    label: "20% off",
  },
  {
    id: 3,
    name: "Premium stainless steel water bottle",
    category: "Grocery",
    price: 40,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
  },
  {
    id: 4,
    name: "Modern wireless headphones",
    category: "Electronics",
    price: 75,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 5,
    name: "Smart watch",
    category: "Electronics",
    price: 120,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 6,
    name: "Stylish travel bag",
    category: "Bags",
    price: 95,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
  {
    id: 7,
    name: "High performance headphones with Noise cancellation",
    category: "Electronics",
    price: 150,
    oldPrice: 180,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    label: "30% off",
  },
  {
    id: 8,
    name: "The ultimate smartphone for modern lifestyles",
    category: "Mobile",
    price: 215,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  },
  {
    id: 9,
    name: "Vintage inspired bluetooth radio speaker",
    category: "Electronics",
    price: 142,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
  },
  {
    id: 10,
    name: "Woman's training shoes",
    category: "Fashion",
    price: 95,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
  },
  {
    id: 11,
    name: "Premium cotton baseball cap",
    category: "Fashion",
    price: 35,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600",
  },
  {
    id: 12,
    name: "Air Max Pulse Roam",
    category: "Fashion",
    price: 110,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState([]);
  const [cart, setCart] = useState(2);
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [sort, setSort] = useState("default");
  const [availability, setAvailability] = useState(false);

  const toggleCategory = (name) => {
    setCategory((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category.length === 0 || category.includes(product.category);

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode
        ? "bg-gray-900 text-white"
        : "bg-white text-gray-900"
    }`}>

     
      <nav className="flex items-center justify-between px-2 md:px-8 py-2 border-b">

        
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white text-2xl font-bold">
            S
          </div>

          <h1 className="text-2xl font-bold">SAMZ & Francine</h1>
        </div>

        
        <div className="hidden md:flex items-center gap-8">
         
          <a href="#" className="hover:text-green-500">Pages⌄</a>
          <a href="#" className="hover:text-green-500">Portfolio⌄</a>
          <a href="#" className="hover:text-green-500">Contact </a>
        </div>

      
        <div className="flex items-center gap-3 md:gap-5">

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-2xl"
          >
            ◐
          </button>

          <div className="hidden sm:flex items-center border border-gray-300 rounded-md px-3 h-11 w-44">
            <input
              placeholder="Search"
              className="w-full outline-none bg-transparent"
            />
            🔍
          </div>

          <button className="relative border border-gray-300 rounded-full w-11 h-11">
            🛒
            <span className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
              {cart}
            </span>
          </button>

        </div>
      </nav>

      <main className="px-4 md:px-8 pt-12">

        <div className="flex gap-3 text-sm text-gray-500">
          <span>Home</span>
          <span>•</span>
          <span>Shop</span>
          <span>•</span>
          <span className="text-green-500">All product</span>
        </div>

        <h1 className="text-4xl font-bold mt-5 mb-10">
          Search items
        </h1>

        
        <div className="grid grid-cols-1 lg:grid-cols-[295px_minmax(0,1fr)] gap-8">

          <aside className="space-y-4">

            
            <details className="border border-gray-300 rounded-md p-4">
              <summary className="font-semibold text-xl cursor-pointer">
                Availability
              </summary>

              <label className="flex gap-2 items-center mt-4">
                <input
                  type="checkbox"
                  checked={availability}
                  onChange={(e) => setAvailability(e.target.checked)}
                  className="accent-green-500"
                />
                In stock
              </label>
            </details>

            <details open className="border border-gray-300 rounded-md p-4">
              <summary className="font-semibold text-xl cursor-pointer">
                Categories
              </summary>

              <div className="space-y-3 mt-5">
                {categories.map(([name, number]) => (
                  <label
                    key={name}
                    className="flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={category.includes(name)}
                        onChange={() => toggleCategory(name)}
                        className="w-4 h-4 accent-green-500"
                      />
                      {name}
                    </span>

                    <span className="text-gray-500 text-sm">
                      ({number})
                    </span>
                  </label>
                ))}
              </div>
            </details>

            
            <details className="border border-gray-300 rounded-md p-4">
              <summary className="font-semibold text-xl cursor-pointer">
                Price
              </summary>

              <div className="mt-4">
                <p className="text-sm text-gray-500">
                  Price range: $0 - $500
                </p>

                <input
                  type="range"
                  min="0"
                  max="500"
                  className="w-full accent-green-500 mt-3"
                />
              </div>
            </details>

            <details className="border border-gray-300 rounded-md p-4">
              <summary className="font-semibold text-xl cursor-pointer">
                Color
              </summary>

              <div className="flex gap-3 mt-4">
                {["bg-black", "bg-red-500", "bg-blue-500", "bg-green-500"].map(
                  (color) => (
                    <button
                      key={color}
                      className={`w-7 h-7 rounded-full ${color} border`}
                    />
                  )
                )}
              </div>
            </details>

            <details className="border border-gray-300 rounded-md p-4">
              <summary className="font-semibold text-xl cursor-pointer">
                Rating star
              </summary>

              <div className="mt-4 text-yellow-400">
                ★★★★★
              </div>
            </details>

            
            <div className="flex items-center justify-between pt-5">

              <button
                onClick={() => {
                  setCategory([]);
                  setSearch("");
                  setAvailability(false);
                  setSort("default");
                }}
                className="text-gray-600 hover:text-green-500"
              >
                Clear all
              </button>

              <button className="bg-green-500 text-white px-5 py-3 rounded-md hover:bg-green-600">
                Filter Result
              </button>

            </div>
          </aside>

         
          <section className="min-w-0">

           
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

              <div className="flex items-center border border-gray-300 rounded-md px-4 h-11 md:w-[440px]">
                <input
                  type="text"
                  placeholder="Search products by name or keyword..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full outline-none bg-transparent"
                />
                <span>🔍</span>
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-gray-300 rounded-md px-4 h-11 bg-transparent"
              >
                <option value="default">Sort by</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="border border-gray-300 rounded-md p-2 hover:shadow-lg transition"
                >

                  
                  <div className="relative bg-gray-100 rounded-md h-60 overflow-hidden">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />

                    {product.label && (
                      <span className={`absolute top-2 left-2 text-white text-xs px-2 py-1 rounded ${
                        product.label === "Featured"
                          ? "bg-gray-800"
                          : "bg-red-500"
                      }`}>
                        {product.label}
                      </span>
                    )}

                    
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-2 right-2 bg-white rounded-full w-10 h-10 shadow"
                    >
                      <span className={
                        favorites.includes(product.id)
                          ? "text-red-500"
                          : "text-gray-600"
                      }>
                        ♥
                      </span>
                    </button>

                  </div>

                  
                  <div className="p-3">

                    <h2 className="font-bold text-lg leading-6 min-h-12">
                      {product.name}
                    </h2>

                    <div className="text-yellow-400 text-xl mt-2">
                      ★ ★ ★ ★ ☆
                    </div>

                    
                    <div className="flex justify-between items-center mt-5">

                      <div className="flex gap-2 items-center">
                        <span className="text-green-500 font-medium">
                          ${product.price.toFixed(2)}
                        </span>

                        {product.oldPrice && (
                          <del className="text-gray-500 text-sm">
                            ${product.oldPrice.toFixed(2)}
                          </del>
                        )}
                      </div>

                      <button
                        onClick={() => setCart(cart + 1)}
                        className="bg-gray-900 text-white px-4 py-3 rounded-md hover:bg-green-500"
                      >
                        🛒
                      </button>

                    </div>
                  </div>
                </div>
              ))}

            </div>

            {filteredProducts.length === 0 && (
              <p className="text-gray-500 text-center py-10">
                No products found.
              </p>
            )}

           
            <div
              className="mt-10 rounded-lg min-h-48 bg-cover bg-center flex items-center px-6 md:px-14 text-white"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(20,15,30,.95), rgba(20,15,30,.35)), url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200')"
              }}
            >

              <div>
                <h2 className="text-2xl md:text-3xl font-bold max-w-md">
                  Checkout the newest smart watch product
                </h2>

                <button className="bg-white text-gray-900 px-5 py-3 rounded-md mt-5 hover:bg-green-500 hover:text-white">
                  Shop now
                </button>
              </div>

            </div>

          </section>
        </div>
      </main>
    </div>
  

  
  );
}

export default App;
