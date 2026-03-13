import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
  const available = p.available ?? p.inStock ?? false;

  return (
    <div className="card overflow-hidden group">
      <div className="aspect-[16/10] bg-gradient-to-br from-white/10 to-white/0 p-0 overflow-hidden">
        {p.image ? (
          <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-500 text-sm">No image</div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            {p.source && <div className="text-sm text-slate-400">{p.source}</div>}
            <div className="mt-1 text-base font-extrabold tracking-tight">{p.name}</div>
          </div>
          <div className={"badge " + (available ? "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/20" : "bg-rose-400/15 text-rose-200 ring-1 ring-rose-400/20")}>
            {available ? "In stock" : "Sourcing"}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-slate-400">
            {p.price ? <>Price: <span className="text-slate-200 font-semibold">{p.price}</span></> : "—"}
          </div>
          <Link to={`/product/${p.id}`} className="btn btn-ghost">Details</Link>
        </div>
      </div>
    </div>
  );
}
