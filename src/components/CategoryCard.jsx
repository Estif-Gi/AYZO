import { Link } from "react-router-dom";

export default function CategoryCard({ c }) {
  return (
    <Link to={`/catalog?category=${c.id}`} className="group card overflow-hidden">
      <div className="aspect-[16/9] bg-gradient-to-br from-white/10 to-white/0 p-0 overflow-hidden">
        <img src={c.image} alt={c.name} className="h-full w-full object-cover opacity-95 transition-transform duration-300 ease-out group-hover:scale-105" />
      </div>
      <div className="p-5">
        <div className="text-base font-extrabold tracking-tight">{c.name}</div>
        <p className="mt-1 text-sm text-slate-400">{c.blurb}</p>
        <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-amber-300">
          View items <span aria-hidden>→</span>
        </div>
      </div>
    </Link>
  );
}
