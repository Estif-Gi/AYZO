import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct, categories } from "../data/catalog";

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProduct(id)
      .then(setP)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container-x py-12">
        <div className="card p-10 text-center text-slate-400">Loading…</div>
      </div>
    );
  }

  if (error || !p) {
    return (
      <div className="container-x py-12">
        <div className="card p-10 text-center">
          <div className="text-xl font-extrabold">Product not found</div>
          <p className="mt-2 text-sm text-slate-400">The product could not be loaded.</p>
          <div className="mt-6">
            <Link className="btn btn-primary" to="/catalog">Back to catalog</Link>
          </div>
        </div>
      </div>
    );
  }

  const categoryName = categories.find((c) => c.id === p.category)?.name ?? p.category;

  return (
    <div className="container-x py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-400">
          <Link to="/catalog" className="hover:text-slate-200">Catalog</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-200">{categoryName}</span>
        </div>
        <Link to="/contact" className="btn btn-primary">Request Quote</Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card overflow-hidden">
          <div className="bg-gradient-to-br from-white/10 to-white/0 p-8">
            {p.image ? (
              <img src={p.image} alt={p.name} className="h-full w-full object-contain" />
            ) : (
              <div className="flex h-48 items-center justify-center text-slate-500">No image</div>
            )}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              {p.source && <div className="text-sm text-slate-400">Source: {p.source}</div>}
              <h1 className="mt-1 text-3xl font-black tracking-tight">{p.name}</h1>
            </div>
            <div className={"badge " + (p.available ? "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/20" : "bg-rose-400/15 text-rose-200 ring-1 ring-rose-400/20")}>
              {p.available ? "In stock" : "Sourcing"}
            </div>
          </div>

          {p.price && (
            <div className="mt-2 text-sm text-slate-400">
              Price: <span className="text-slate-200 font-semibold">{p.price}</span>
            </div>
          )}

          {p.description && (
            <p className="mt-5 text-sm text-slate-300">{p.description}</p>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-primary">Send Inquiry</Link>
            <Link to="/catalog" className="btn btn-ghost">Back to catalog</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
