import { useLocation, Link, useNavigate } from "react-router-dom";
import { useSearch } from "../SearchContext";
import { Search } from "lucide-react";
import { useEffect } from "react";

const CATEGORY_KEYWORDS = {
  "t-shirts": ["tshirt", "t-shirt", "t shirts", "tshirts"],
  "shirts": ["shirt", "shirts"],
  "jeans": ["jeans", "denim"],
  "dresses": ["dress", "dresses"],
  "hoodies": ["hoodie", "hoodies"],
  "shoes": ["shoes", "sneakers", "footwear"],
};

const SearchPage = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(search).get("q") || "";
  const { allProducts, loading } = useSearch();

  // 🔥 CATEGORY REDIRECT LOGIC
  useEffect(() => {
    const lowerQuery = query.toLowerCase().trim();

    for (const [slug, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
      if (keywords.some((word) => lowerQuery === word)) {
        navigate(`/category`, { replace: true });
        return;
      }
    }
  }, [query, navigate]);

  // 🔍 NORMAL PRODUCT SEARCH
  const filteredProducts = allProducts.filter(
    (product) =>
      product.name?.toLowerCase().includes(query.toLowerCase()) ||
      product.subcategoryId?.name
        ?.toLowerCase()
        .includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50 pt-28">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-2xl font-bold mb-6">
          Search results for “{query}”
        </h1>

        {loading && <p>Loading...</p>}

        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-10 h-10 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No products found</p>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={product.images?.[0] || "/placeholder.png"}
                className="h-48 w-full object-cover rounded-lg"
                alt={product.name}
              />
              <h3 className="mt-3 font-semibold line-clamp-2">
                {product.name}
              </h3>
              <p className="font-bold mt-1">₹{product.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default SearchPage;
