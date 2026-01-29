import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
  return (
    <div className="card overflow-hidden group">
      <div className="aspect-[16/10] bg-gradient-to-br from-white/10 to-white/0 p-0 overflow-hidden">
        <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105" />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm text-slate-400">{p.sku}</div>
            <div className="mt-1 text-base font-extrabold tracking-tight">{p.name}</div>
          </div>
          <div className={"badge " + (p.inStock ? "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/20" : "bg-rose-400/15 text-rose-200 ring-1 ring-rose-400/20")}>
            {p.inStock ? "In stock" : "Sourcing"}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-slate-400">Price: <span className="text-slate-200 font-semibold">{p.priceRange}</span></div>
          <Link to={`/product/${p.id}`} className="btn btn-ghost">Details</Link>
        </div>
      </div>
    </div>
  );
}
