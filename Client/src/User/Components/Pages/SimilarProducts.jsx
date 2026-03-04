import { useEffect, useState } from "react";
import ProductCard from "../ProductCard";
import { Sparkles } from "lucide-react";


const API_BASE_URL = "http://127.0.0.1:3000/api/products";
const MAX_DISPLAY = 4;

const SimilarProducts = ({ productId, subcategoryId }) => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        /**
         * Fetches data and updates state. 
         * Defined inside useEffect to keep the component scope clean.
         */
        const loadSimilarItems = async () => {
            // Guard: if no category, we can't find similar items
            if (!subcategoryId) return;

            setIsLoading(true);
            try {
                const response = await fetch(API_BASE_URL);
                const result = await response.json();

                // Handle different API response structures (e.g., { data: [] } vs [])
                const allItems = result.data || result;

                if (Array.isArray(allItems)) {
                    // Extract IDs for safe comparison (handles both string and object formats)
                    const targetCategoryId = subcategoryId?._id || subcategoryId;

                    const filtered = allItems
                        .filter((item) => {
                            const itemCategoryId = item.subcategoryId?._id || item.subcategoryId;
                            const isSameCategory = itemCategoryId === targetCategoryId;
                            const isNotCurrentProduct = item._id !== productId;

                            return isSameCategory && isNotCurrentProduct;
                        })
                        .slice(0, MAX_DISPLAY);

                    setProducts(filtered);
                }
            } catch (error) {
                console.error("Error loading similar products:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadSimilarItems();
    }, [productId, subcategoryId]);

    // Don't show anything if loading is done and no products were found
    if (!isLoading && products.length === 0) return null;

    return (
        <div className="py-10 border-t border-gray-100 mt-5">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4 px-4 sm:px-6 lg:px-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse" />
                        <span className="text-sm font-bold text-yellow-600 tracking-[0.2em] uppercase">
                            Recommended
                        </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-wider ">
                        Similar Products
                    </h2>
                </div>
                <div className="hidden md:block">
                    <div className="h-px w-32 bg-gray-200 mb-6" />
                </div>
            </div>

            {/* Content Area (Skeletons or Cards) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {isLoading ? (
                        <LoadingSkeletons count={MAX_DISPLAY} />
                    ) : (
                        products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

/**
 * HELPER COMPONENT: LoadingSkeletons
 * Renders placeholder boxes while data is fetching.
 */
const LoadingSkeletons = ({ count }) => {
    return [...Array(count)].map((_, i) => (
        <div key={i} className="animate-pulse space-y-4">
            <div className="aspect-[3/4] bg-gray-50 rounded-3xl border border-gray-100 shadow-sm" />
            <div className="h-4 bg-gray-50 rounded-full w-3/4" />
            <div className="h-4 bg-gray-50 rounded-full w-1/2" />
        </div>
    ));
};

export default SimilarProducts;