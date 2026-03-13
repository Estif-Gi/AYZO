import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, fetchProducts } from "../data/catalog";
import ProductCard from "../components/ProductCard";
import SectionHeader from "../components/SectionHeader";

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const initialCategory = params.get("category") || "all";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState(initialCategory);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const byCategory = category === "all" ? products : products.filter((p) => p.category === category);
    const searchStr = (p) => [p.name, p.category, p.source].filter(Boolean).join(" ").toLowerCase();
    const byQuery = q.trim()
      ? byCategory.filter((p) => searchStr(p).includes(q.toLowerCase()))
      : byCategory;
    return byQuery;
  }, [products, category, q]);

  function onCategoryChange(v) {
    setCategory(v);
    const next = new URLSearchParams(params);
    if (v === "all") next.delete("category");
    else next.set("category", v);
    setParams(next);
  }

  return (
    <div className="container-x py-12">
      <SectionHeader
        title="Catalog"
        subtitle="Filter by machine type and search by name or category."
      />

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-1 card p-5">
          <div className="text-sm font-bold text-slate-200">Search</div>
          <input
            className="input mt-2"
            placeholder="e.g., filter, hydraulic, excavator..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />

          <div className="mt-6 text-sm font-bold text-slate-200">Category</div>
          <div className="mt-3 grid gap-2">
            <button onClick={() => onCategoryChange("all")} className={"btn " + (category === "all" ? "btn-primary" : "btn-ghost")}>
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => onCategoryChange(c.id)}
                className={"btn " + (category === c.id ? "btn-primary" : "btn-ghost")}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="text-sm text-slate-400">
              Showing <span className="font-semibold text-slate-200">{filtered.length}</span> items
            </div>
          </div>

          {loading ? (
            <div className="card p-10 text-center text-slate-400">Loading products…</div>
          ) : error ? (
            <div className="card p-10 text-center text-rose-400">{error}</div>
          ) : filtered.length === 0 ? (
            <div className="card p-10 text-center text-slate-400">
              No products match your filters. Try a different keyword or category.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
