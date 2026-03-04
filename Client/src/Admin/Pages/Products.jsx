import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Package, 
  Image as ImageIcon, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Trash2,
  Edit3,
  Loader2,
  MonitorPause
} from "lucide-react";

const API_BASE = "https://fashion-spot.onrender.com/api";
const API_URL = `${API_BASE}/products`;

export default function ProductsPage() {
  // ================= STATE =================
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [subcategoryId, setSubcategoryId] = useState("");
  const [subcategories, setSubcategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    mrp: "",
    price: "",
    stock: "",
    colors: "",
    sizes: "",
  });

  const [images, setImages] = useState([]); // File[]

  // ================= FETCH PRODUCTS =================
 const fetchProducts = async () => {
  try {
    setLoading(true);
    const res = await fetch(`${API_BASE}/products`);
    if (!res.ok) throw new Error("Failed to fetch products");

    const result = await res.json();

    // ✅ Fix here
    setProducts(Array.isArray(result.data) ? result.data : []);

  } catch (err) {
    console.error("Fetch products failed:", err);
    toast.error("Could not load products");
  } finally {
    setLoading(false);
  }
};


  // ================= FETCH SUBCATEGORIES =================
  const fetchSubcategories = async () => {
    try {
      const res = await fetch(`${API_BASE}/subcategories`);
      if (!res.ok) throw new Error("Failed to fetch subcategories");
      const data = await res.json();
      setSubcategories(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Fetch subcategories failed:", e);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchSubcategories();
  }, []);

  // ================= DELETE =================
// ================= DELETE =================
const handleDelete = (id) => {
  setDeleteId(id); // open confirm popup
};

const confirmDelete = async () => {
  try {
    const res = await fetch(`${API_URL}/${deleteId}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Delete failed");

    toast.success("Product deleted successfully");
    fetchProducts();
  } catch (error) {
    toast.error("Failed to delete product");
  } finally {
    setDeleteId(null); // close popup
  }
};

const cancelDelete = () => {
  setDeleteId(null);
};



  // ================= OPEN MODALS =================
  const openAddModal = () => {
    setEditProduct(null);
    setForm({ name: "", price: "", mrp: "", stock: "", colors: "", sizes: "" });
    setSubcategoryId("");
    setImages([]);
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditProduct(product);
    setForm({
      name: product.name,
      mrp: product.mrp,
      price: product.price,
      stock: product.stock || "",
colors: Array.isArray(product.colors) ? product.colors.join(", ") : "",
sizes: Array.isArray(product.sizes) ? product.sizes.join(", ") : "",

    });
    setSubcategoryId(product.subcategoryId?._id || "");
    setImages([]); // new images only
    setShowModal(true);
  };

  // ================= SAVE (CREATE / UPDATE) =================
 const handleSubmit = async (e) => {
  e.preventDefault();

  const mrp = Number(form.mrp);
  const price = Number(form.price);
  const stock = Number(form.stock);

  if (
    !form.name ||
    mrp == null ||
    price == null ||
    stock == null ||
    !subcategoryId
  ) {
    toast.error("Please fill in all required fields");
    return;
  }

  if (price > mrp) {
    toast.error("Selling price cannot be greater than MRP");
    return;
  }

  setIsSubmitting(true);

  const formData = new FormData();
  formData.append("name", form.name);
  formData.append("mrp", mrp);
  formData.append("price", price);
  formData.append("stock", stock);
  formData.append("subcategoryId", subcategoryId);

  form.colors
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean)
    .forEach((color) => formData.append("colors[]", color));

  form.sizes
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean)
    .forEach((size) => formData.append("sizes[]", size));

  images.forEach((file) => formData.append("images", file));

  try {
    const res = await fetch(
      editProduct ? `${API_URL}/${editProduct._id}` : API_URL,
      { method: editProduct ? "PUT" : "POST", body: formData }
    );

    const data = await res.json();
    if (!res.ok) {
      toast.error(data.message || "Save failed");
      return;
    }

    toast.success(editProduct ? "Product updated successfully" : "Product created successfully");
    setShowModal(false);
    fetchProducts();

    // ✅ RESET
    setForm({
      name: "",
      mrp: "",
      price: "",
      stock: "",
      colors: "",
      sizes: "",
    });
    setSubcategoryId("");
    setImages([]);
  } catch {
    toast.error("Network error. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};


  // ================= FILTER =================
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // ================= HELPERS =================
  const getStockStatus = (stock) => {
    if (stock === 0) return { label: "Out of Stock", color: "bg-red-100 text-red-700 border-red-200" };
    if (stock < 10) return { label: "Low Stock", color: "bg-amber-100 text-amber-700 border-amber-200" };
    return { label: "In Stock", color: "bg-emerald-100 text-emerald-700 border-emerald-200" };
  };

  const handleRemoveImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Toaster position="top-right" toastOptions={{ style: { background: '#fff', color: '#333', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' } }} />
      
      {/* --- HEADER --- */}
    <div className="mt-10 ml-10 mr-10">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
      <p className="text-sm text-gray-500 mt-1">
        Organize and manage your products •{" "}
        <span className="font-medium text-gray-700">
          {products.length} items
        </span>
      </p>
    </div>

    <button
      onClick={openAddModal}
      className="inline-flex items-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-teal-700 transition-all duration-200 hover:shadow-lg hover:shadow-teal-500/25 active:scale-95"
    >
      <Plus className="w-5 h-5" />
      Add Product
    </button>
  </div>
</div>


      <main className="max-w-8xl mx-auto px-6 py-8">
        
        {/* --- SEARCH & FILTERS --- */}
        <div className="mb-6 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
            placeholder="Search by product name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* --- TABLE CARD --- */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                  <th className="px-6 py-4">Product Details</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Price</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center text-slate-400">
                        <Loader2 className="h-8 w-8 animate-spin mb-2" />
                        <span>Loading products...</span>
                      </div>
                    </td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center">
                        <Package className="h-12 w-12 text-slate-300 mb-3" />
                        <p className="text-lg font-medium text-slate-900">No products found</p>
                        <p className="text-sm">Try adjusting your search or add a new product.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                 filteredProducts.map((p) => {
  const safeStock = typeof p.stock === "number" ? p.stock : (p.totalStock || 0);
  const status = getStockStatus(safeStock);
                    return (
                      <tr key={p._id} className="group hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                              {p.images && p.images.length > 0 ? (
                                <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                              ) : (
                                <ImageIcon className="h-5 w-5 text-slate-400" />
                              )}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-900">{p.name}</p>
                              <p className="text-xs text-slate-500 mt-0.5">ID: {p._id?.slice(-6).toUpperCase()}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                            {p.subcategoryId?.name || "Uncategorized"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1">
                            <span className={`inline-flex items-center w-fit px-2.5 py-0.5 rounded-full text-xs font-medium border ${status.color}`}>
                              {status.label}
                            </span>
                            <span className="text-xs text-slate-500 pl-1">{safeStock} units</span>
                          </div>
                        </td>
                      <td className="px-6 py-4 text-right">
  {p.mrp > p.price && (
    <div className="text-xs text-gray-400 line-through">
      ₹{p.mrp}
    </div>
  )}

  <div className="font-semibold text-slate-900">
    ₹{p.price}
  </div>

  {p.discountPercent > 0 && (
    <div className="text-xs text-green-600 font-medium">
      {p.discountPercent}% OFF
    </div>
  )}
</td>


                        <td className="px-6 py-4 text-center">
                          <div className="relative inline-block text-left">
                            <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => openEditModal(p)}
                                className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Edit3 size={16} />
                              </button>
                             <button
  onClick={() => handleDelete(p._id)}
  className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
  title="Delete"
>
  <Trash2 size={16} />
</button>

                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          
          {/* --- PAGINATION --- */}
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/50 flex items-center justify-between">
            <span className="text-sm text-slate-500">
              Showing <span className="font-medium text-slate-900">1</span> to <span className="font-medium text-slate-900">{Math.min(filteredProducts.length, 10)}</span> of <span className="font-medium text-slate-900">{filteredProducts.length}</span> results
            </span>
            <div className="flex gap-2">
              <button className="p-2 border border-slate-200 rounded-lg bg-white text-slate-400 hover:text-slate-600 disabled:opacity-50" disabled>
                <ChevronLeft size={16} />
              </button>
              <button className="p-2 border border-slate-200 rounded-lg bg-white text-slate-400 hover:text-slate-600 disabled:opacity-50" disabled>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* --- MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity opacity-100" 
            onClick={() => !isSubmitting && setShowModal(false)}
          />

          {/* Modal Panel */}
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-2xl border border-slate-100">
              
              {/* Header */}
              <div className="bg-slate-50/50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-900">
                  {editProduct ? "Edit Product" : "Add New Product"}
                </h3>
                <button 
                  onClick={() => setShowModal(false)} 
                  disabled={isSubmitting}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Left Column */}
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Product Name <span className="text-red-500">*</span></label>
                      <input
                        required
                        type="text"
                        className="w-full rounded-lg border-slate-200 border px-3 py-2.5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                        placeholder="e.g. Premium Cotton T-Shirt"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>

                   <div className="grid grid-cols-2 gap-4">
  {/* MRP */}
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-1">
      MRP (₹) <span className="text-red-500">*</span>
    </label>
    <input
      required
      type="number"
      min="0"
      className="w-full rounded-lg border-slate-200 border px-3 py-2.5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
      placeholder="0.00"
      value={form.mrp}
      onChange={(e) => setForm({ ...form, mrp: e.target.value })}
    />
  </div>

  {/* Selling Price */}
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-1">
      Selling Price (₹) <span className="text-red-500">*</span>
    </label>
    <input
      required
      type="number"
      min="0"
      className="w-full rounded-lg border-slate-200 border px-3 py-2.5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
      placeholder="0.00"
      value={form.price}
      onChange={(e) => setForm({ ...form, price: e.target.value })}
    />
  </div>

  {/* Stock */}
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-1">
      Stock <span className="text-red-500">*</span>
    </label>
    <input
      required
      type="number"
      min="0"
      className="w-full rounded-lg border-slate-200 border px-3 py-2.5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
      placeholder="0"
      value={form.stock}
      onChange={(e) => setForm({ ...form, stock: e.target.value })}
    />
  </div>
</div>


                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Subcategory <span className="text-red-500">*</span></label>
                      <select 
                        required 
                        className="w-full rounded-lg border-slate-200 border px-3 py-2.5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white"
                        value={subcategoryId}
                        onChange={(e) => setSubcategoryId(e.target.value)}
                      >
                        <option value="">Select a subcategory</option>
                        {subcategories.map((sub) => (
                          <option key={sub._id} value={sub._id}>{sub.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Colors</label>
                      <div className="relative">
                        <input
                          type="text"
                          className="w-full rounded-lg border-slate-200 border px-3 py-2.5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm"
                          placeholder="Red, Blue, Green (comma separated)"
                          value={form.colors}
                          onChange={(e) => setForm({ ...form, colors: e.target.value })}
                        />
                        <div className="absolute right-2 top-2.5 flex gap-1">
                           {/* Visual chips could be rendered here based on split */}
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Separate multiple colors with commas</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Sizes</label>
                      <input
                        type="text"
                        className="w-full rounded-lg border-slate-200 border px-3 py-2.5 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm"
                        placeholder="S, M, L, XL (comma separated)"
                        value={form.sizes}
                        onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                      />
                      <p className="text-xs text-slate-400 mt-1">Separate multiple sizes with commas</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Images</label>
                      <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 hover:bg-slate-50 transition-colors relative">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          onChange={(e) => setImages(Array.from(e.target.files))}
                        />
                        <div className="text-center">
                          <div className="mx-auto h-10 w-10 text-slate-400 mb-2">
                            <ImageIcon className="mx-auto h-8 w-8" />
                          </div>
                          <p className="text-sm text-slate-600 font-medium">Click to upload images</p>
                          <p className="text-xs text-slate-400 mt-1">PNG, JPG, GIF up to 5MB</p>
                        </div>
                      </div>

                      {/* Image Previews */}
                      {images.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {images.map((file, idx) => (
                            <div key={idx} className="relative group">
                              <div className="h-16 w-16 rounded-lg border border-slate-200 bg-slate-100 flex items-center justify-center overflow-hidden">
                                <img 
                                  src={URL.createObjectURL(file)} 
                                  alt="preview" 
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(idx)}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-slate-100 transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Saving...
                      </>
                    ) : (
                      editProduct ? "Update Product" : "Create Product"
                    )}
                  </button>
                </div>

                
              </form>
            </div>
          </div>
        </div>
      )}
      {/* --- DELETE CONFIRM MODAL --- */}
{deleteId && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
    <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
      <h3 className="text-lg font-bold text-slate-900 mb-2">
        Delete Product?
      </h3>
      <p className="text-sm text-slate-600 mb-6">
        This action cannot be undone. Are you sure you want to delete this product?
      </p>

      <div className="flex justify-end gap-3">
        <button
          onClick={cancelDelete}
          className="px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
        >
          Cancel
        </button>
        <button
          onClick={confirmDelete}
          className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}