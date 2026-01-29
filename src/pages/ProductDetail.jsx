import { Link, useParams } from "react-router-dom";
import { getProduct, categories } from "../data/catalog";

export default function ProductDetail() {
  const { id } = useParams();
  const p = getProduct(id);

  if (!p) {
    return (
      <div className="container-x py-12">
        <div className="card p-10 text-center">
          <div className="text-xl font-extrabold">Product not found</div>
          <p className="mt-2 text-sm text-slate-400">The product ID does not exist in the demo catalog.</p>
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
            <img src={p.image} alt={p.name} className="h-full w-full object-contain" />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm text-slate-400">{p.sku}</div>
              <h1 className="mt-1 text-3xl font-black tracking-tight">{p.name}</h1>
              <div className="mt-2 text-sm text-slate-400">Brand: <span className="text-slate-200 font-semibold">{p.brand}</span></div>
            </div>
            <div className={"badge " + (p.inStock ? "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/20" : "bg-rose-400/15 text-rose-200 ring-1 ring-rose-400/20")}>
              {p.inStock ? "In stock" : "Sourcing"}
            </div>
          </div>

          <p className="mt-5 text-sm text-slate-300">{p.description}</p>

          <div className="mt-6">
            <div className="text-sm font-bold text-slate-200">Highlights</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-400">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>

          <div className="mt-6">
            <div className="text-sm font-bold text-slate-200">Specs</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {Object.entries(p.specs).map(([k, v]) => (
                <div key={k} className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">
                  <div className="text-xs text-slate-400">{k}</div>
                  <div className="mt-1 text-sm font-semibold text-slate-200">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-primary">Send Inquiry</Link>
            <Link to="/catalog" className="btn btn-ghost">Back to catalog</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
