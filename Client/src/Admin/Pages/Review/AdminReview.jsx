import React, { useEffect, useState, useMemo } from "react";
import { getAllReviews, deleteReview } from "../../../Services/reviewsService";
import {
  Search,
  Star,
  Trash2,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  TrendingUp,
  Calendar,
  User,
  X,
  Eye,
  AlertTriangle,
  Package,
} from "lucide-react";

// ─── Star Rating Component ─────────────────────────────────────
function StarRating({ rating, size = 16 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= rating
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200"
          }
        />
      ))}
    </div>
  );
}

// ─── Stat Card Component ───────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, color }) {
  const colorMap = {
    indigo: "from-indigo-500 to-indigo-600 shadow-indigo-200",
    amber: "from-amber-500 to-amber-600 shadow-amber-200",
    emerald: "from-emerald-500 to-emerald-600 shadow-emerald-200",
    rose: "from-rose-500 to-rose-600 shadow-rose-200",
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[color]} shadow-lg flex items-center justify-center flex-shrink-0`}
      >
        <Icon size={22} className="text-white" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────
const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("ALL");
  const [deleteId, setDeleteId] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);

  const token = localStorage.getItem("token");

  // ─── Fetch ─────────────────────────────────────────────
  const fetchReviews = async () => {
    try {
      setLoading(true);
      const data = await getAllReviews(page, token);
      setReviews(data.reviews || []);
      setPages(data.pages || 1);
      setTotal(data.total || 0);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [page]);

  // ─── Computed Stats ────────────────────────────────────
  const stats = useMemo(() => {
    if (reviews.length === 0)
      return { avgRating: 0, totalReviews: 0, recentCount: 0 };
    const sum = reviews.reduce((a, r) => a + r.rating, 0);
    const now = Date.now();
    const recent = reviews.filter(
      (r) => now - new Date(r.createdAt).getTime() < 7 * 24 * 60 * 60 * 1000
    ).length;
    return {
      avgRating: (sum / reviews.length).toFixed(1),
      totalReviews: total,
      recentCount: recent,
    };
  }, [reviews, total]);

  const ratingDistribution = useMemo(() => {
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
      if (dist[r.rating] !== undefined) dist[r.rating]++;
    });
    return dist;
  }, [reviews]);

  // ─── Filter ────────────────────────────────────────────
  const filteredReviews = useMemo(() => {
    let result = reviews;
    if (ratingFilter !== "ALL") {
      result = result.filter((r) => r.rating === Number(ratingFilter));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          (r.user?.username || "").toLowerCase().includes(q) ||
          (r.product?.name || "").toLowerCase().includes(q) ||
          (r.comment || "").toLowerCase().includes(q)
      );
    }
    return result;
  }, [reviews, ratingFilter, search]);

  // ─── Delete ────────────────────────────────────────────
  const handleDelete = (id) => setDeleteId(id);

  const confirmDelete = async () => {
    try {
      await deleteReview(deleteId, token);
      fetchReviews();
    } catch (err) {
      console.error("Delete error:", err);
    } finally {
      setDeleteId(null);
    }
  };

  // ─── Helpers ───────────────────────────────────────────
  const getRatingColor = (rating) => {
    if (rating >= 4) return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    if (rating >= 3) return "bg-amber-50 text-amber-700 ring-amber-200";
    return "bg-rose-50 text-rose-700 ring-rose-200";
  };

  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const avatarColors = [
    "from-indigo-400 to-purple-500",
    "from-pink-400 to-rose-500",
    "from-cyan-400 to-blue-500",
    "from-emerald-400 to-teal-500",
    "from-amber-400 to-orange-500",
    "from-violet-400 to-indigo-500",
  ];

  const getAvatarColor = (name) => {
    if (!name) return avatarColors[0];
    const idx = name.charCodeAt(0) % avatarColors.length;
    return avatarColors[idx];
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 30) return `${days}d ago`;
    return formatDate(dateStr);
  };

  // ─── Render ────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8 font-sans text-slate-900">
      <div className="max-w-9xl mx-auto space-y-6">
        {/* ── Header ───────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              Reviews
            </h1>
            <p className="text-slate-500 mt-1">
              Monitor and manage customer feedback
            </p>
          </div>
        </div>

        {/* ── Stat Cards ───────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={MessageSquare}
            label="Total Reviews"
            value={stats.totalReviews}
            sub="All time"
            color="indigo"
          />
          <StatCard
            icon={Star}
            label="Average Rating"
            value={stats.avgRating}
            sub="Out of 5.0"
            color="amber"
          />
          <StatCard
            icon={TrendingUp}
            label="This Week"
            value={stats.recentCount}
            sub="New reviews"
            color="emerald"
          />
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500 mb-3">
              Rating Distribution
            </p>
            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = ratingDistribution[star];
                const pct =
                  reviews.length > 0
                    ? Math.round((count / reviews.length) * 100)
                    : 0;
                return (
                  <div key={star} className="flex items-center gap-2 text-xs">
                    <span className="w-3 text-slate-500 font-medium">
                      {star}
                    </span>
                    <Star size={10} className="text-amber-400 fill-amber-400" />
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-slate-400 font-medium">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Filters & Search ─────────────────────── */}
        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 gap-1 no-scrollbar">
            {["ALL", "5", "4", "3", "2", "1"].map((tab) => {
              const label =
                tab === "ALL"
                  ? "All Reviews"
                  : `${tab} Star${tab === "1" ? "" : "s"}`;
              const count =
                tab === "ALL"
                  ? reviews.length
                  : reviews.filter((r) => r.rating === Number(tab)).length;
              return (
                <button
                  key={tab}
                  onClick={() => setRatingFilter(tab)}
                  className={`
                    relative px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap flex items-center gap-2
                    ${ratingFilter === tab
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }
                  `}
                >
                  {tab !== "ALL" && (
                    <Star
                      size={14}
                      className={
                        ratingFilter === tab
                          ? "fill-white text-white"
                          : "fill-amber-400 text-amber-400"
                      }
                    />
                  )}
                  {label}
                  <span
                    className={`
                      py-0.5 px-2 rounded-full text-xs font-bold
                      ${ratingFilter === tab
                        ? "bg-white/20 text-white"
                        : "bg-slate-200 text-slate-600"
                      }
                    `}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 px-2">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-2.5 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm"
              placeholder="Search by user, product, or comment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* ── Table ─────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600 mb-4"></div>
              <p className="text-slate-500 font-medium">Loading reviews...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Rating
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Comment
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredReviews.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-6 py-20 text-center">
                        <div className="flex flex-col items-center justify-center text-slate-400">
                          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <MessageSquare className="h-10 w-10 text-slate-300" />
                          </div>
                          <p className="text-lg font-semibold text-slate-900 mb-1">
                            No reviews found
                          </p>
                          <p className="text-sm text-slate-500">
                            Try adjusting your filters or search query
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredReviews.map((review) => (
                      <tr
                        key={review._id}
                        className="group hover:bg-slate-50/60 transition-all duration-200"
                      >
                        {/* Customer */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div
                              className={`h-10 w-10 rounded-full bg-gradient-to-br ${getAvatarColor(
                                review.user?.username
                              )} flex items-center justify-center text-white text-xs font-bold mr-3 ring-2 ring-white shadow-sm`}
                            >
                              {getInitials(review.user?.username)}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-900">
                                {review.user?.username || "Unknown User"}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {review.user?.email || "—"}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Product */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                              <Package size={14} className="text-slate-400" />
                            </div>
                            <span className="text-sm font-medium text-slate-700 max-w-[160px] truncate">
                              {review.product?.name || "Unknown Product"}
                            </span>
                          </div>
                        </td>

                        {/* Rating */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ring-1 ${getRatingColor(
                                review.rating
                              )}`}
                            >
                              {review.rating}.0
                            </span>
                            <StarRating rating={review.rating} size={14} />
                          </div>
                        </td>

                        {/* Comment */}
                        <td className="px-6 py-4">
                          <p className="text-sm text-slate-600 max-w-[250px] truncate">
                            {review.comment}
                          </p>
                        </td>

                        {/* Date */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center text-sm text-slate-600">
                            <Calendar
                              size={14}
                              className="mr-2 text-slate-400"
                            />
                            {formatDate(review.createdAt)}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5 pl-6">
                            {timeAgo(review.createdAt)}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <button
                              onClick={() => setSelectedReview(review)}
                              className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(review._id)}
                              className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                              title="Delete Review"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* ── Pagination ───────────────────────────── */}
          {!loading && filteredReviews.length > 0 && (
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Page{" "}
                <span className="font-semibold text-slate-900">{page}</span> of{" "}
                <span className="font-semibold text-slate-900">{pages}</span>
                {" · "}
                <span className="font-semibold text-slate-900">{total}</span>{" "}
                total reviews
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="p-2.5 border border-slate-200 rounded-xl bg-white text-slate-400 hover:text-slate-700 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft size={18} />
                </button>

                {/* Page numbers */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: pages }, (_, i) => i + 1)
                    .filter((p) => {
                      if (pages <= 5) return true;
                      if (p === 1 || p === pages) return true;
                      return Math.abs(p - page) <= 1;
                    })
                    .reduce((acc, p, idx, arr) => {
                      if (idx > 0 && p - arr[idx - 1] > 1) {
                        acc.push("...");
                      }
                      acc.push(p);
                      return acc;
                    }, [])
                    .map((item, idx) =>
                      item === "..." ? (
                        <span
                          key={`dots-${idx}`}
                          className="px-2 text-slate-400 text-sm"
                        >
                          …
                        </span>
                      ) : (
                        <button
                          key={item}
                          onClick={() => setPage(item)}
                          className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all duration-200 ${page === item
                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                            : "text-slate-600 hover:bg-slate-100 border border-transparent hover:border-slate-200"
                            }`}
                        >
                          {item}
                        </button>
                      )
                    )}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(pages, p + 1))}
                  disabled={page >= pages}
                  className="p-2.5 border border-slate-200 rounded-xl bg-white text-slate-400 hover:text-slate-700 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Review Detail Modal ──────────────────────── */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedReview(null)}
          />

          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col">
            {/* Modal header */}
            <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getAvatarColor(
                    selectedReview.user?.username
                  )} flex items-center justify-center text-white text-lg font-bold shadow-lg`}
                >
                  {getInitials(selectedReview.user?.username)}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {selectedReview.user?.username || "Unknown User"}
                  </h2>
                  <p className="text-slate-500 text-sm mt-0.5 flex items-center gap-2">
                    <Calendar size={14} />
                    {formatDate(selectedReview.createdAt)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedReview(null)}
                className="p-2 hover:bg-slate-200 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-8 space-y-6">
              {/* Product info */}
              <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4 border border-slate-100">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Package size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    Product
                  </p>
                  <p className="font-semibold text-slate-900">
                    {selectedReview.product?.name || "Unknown Product"}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center justify-between bg-slate-50 rounded-xl p-4 border border-slate-100">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
                    Rating
                  </p>
                  <StarRating rating={selectedReview.rating} size={22} />
                </div>
                <span
                  className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-bold ring-1 ${getRatingColor(
                    selectedReview.rating
                  )}`}
                >
                  {selectedReview.rating}.0
                </span>
              </div>

              {/* Comment */}
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
                  Comment
                </p>
                <div className="bg-white rounded-xl border border-slate-200 p-5">
                  <p className="text-slate-700 leading-relaxed text-sm">
                    "{selectedReview.comment}"
                  </p>
                </div>
              </div>
            </div>

            {/* Modal footer */}
            <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 flex justify-between">
              <button
                onClick={() => {
                  handleDelete(selectedReview._id);
                  setSelectedReview(null);
                }}
                className="px-5 py-2.5 text-rose-600 hover:bg-rose-50 rounded-xl font-semibold transition-colors flex items-center gap-2"
              >
                <Trash2 size={16} />
                Delete Review
              </button>
              <button
                onClick={() => setSelectedReview(null)}
                className="px-8 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-slate-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirmation Modal ────────────────── */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={24} className="text-rose-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Delete Review?
                </h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setDeleteId(null)}
                className="px-5 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-5 py-2.5 rounded-xl bg-rose-600 text-white font-medium hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminReviews;