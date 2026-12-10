import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";
import { getFoods } from "../services/foodService";
import FoodCard from "../components/FoodCard";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";

const categories = [
  "", "Fruits", "Vegetables", "Grains", "Protein", "Dairy",
  "Nuts & Seeds", "Beverages", "Healthy Snacks", "Foods to Limit",
];

const Foods = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categories.includes(initialCat) ? initialCat : "");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const urlCat = searchParams.get("category") || "";
    if (categories.includes(urlCat) && urlCat !== category) {
      setCategory(urlCat);
      setPage(1);
    }
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    getFoods({ search, category, page, limit: 12 })
      .then((res) => !cancelled && setData(res))
      .catch(() => !cancelled && setError("Unable to load food items. Please make sure the backend server is running."))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [search, category, page]);

  const selectCategory = (c) => {
    setPage(1);
    setCategory(c);
    if (c) setSearchParams({ category: c });
    else setSearchParams({});
  };

  const clearFilters = () => {
    setSearch("");
    selectCategory("");
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-primary-50 via-white to-primary-50 border-b border-primary-100">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-600">
                Food Awareness Library
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-1 mb-2">
                Food Information &amp; Nutrition Guide
              </h1>
              <p className="text-gray-600 max-w-2xl">
                Browse everyday foods, nutrients, health benefits, serving ideas, and foods to enjoy in moderation.
              </p>
            </div>
            {!loading && !error && (
              <div className="bg-white border border-primary-100 rounded-xl px-4 py-2.5 text-sm shadow-sm">
                <span className="font-bold text-primary-700">{data.total || 0}</span>{" "}
                <span className="text-gray-500">food items available</span>
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[240px]">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                value={search}
                onChange={(e) => { setPage(1); setSearch(e.target.value); }}
                placeholder="Search by food name (e.g. Apple, Oats, Salmon)..."
                className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-10 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => { setPage(1); setSearch(""); }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <select
              value={category}
              onChange={(e) => selectCategory(e.target.value)}
              aria-label="Filter by category"
              className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c || "All Categories"}</option>
              ))}
            </select>

            {(search || category) && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-3 text-sm font-medium text-primary-700 bg-white border border-primary-200 rounded-xl hover:bg-primary-50"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((c) => {
              const active = category === c;
              return (
                <button
                  key={c || "all"}
                  type="button"
                  onClick={() => selectCategory(c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                    active
                      ? "bg-primary-600 text-white shadow-sm"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-700"
                  }`}
                >
                  {c || "All"}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Food Grid */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {loading ? (
          <LoadingSpinner label="Loading foods..." />
        ) : error ? (
          <div className="text-sm bg-red-50 text-red-600 px-4 py-3 rounded-lg">{error}</div>
        ) : data.items.length === 0 ? (
          <EmptyState
            message={
              <span>
                No food items matched your search.{" "}
                <button type="button" onClick={clearFilters} className="text-primary-600 font-medium underline">
                  Show all foods
                </button>
              </span>
            }
          />
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {data.items.map((food) => <FoodCard key={food._id} food={food} />)}
            </div>
            <Pagination page={page} pages={data.pages} onChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
};

export default Foods;
