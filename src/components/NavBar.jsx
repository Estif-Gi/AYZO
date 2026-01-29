import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import Logo from "./Logo";

const navItem = ({ isActive }) =>
  "rounded-xl px-3 py-2 text-sm font-semibold transition " +
  (isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white");

export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navItem} end>Home</NavLink>
          <NavLink to="/catalog" className={navItem}>Catalog</NavLink>
          <NavLink to="/about" className={navItem}>About & contact</NavLink>
          {/* <NavLink to="/contact" className={navItem}>Contact</NavLink> */}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/catalog" className="btn btn-primary">Browse Parts</Link>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-300 hover:bg-white/5"
          >
            <svg className={`h-6 w-6`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {open ? (
                <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${open ? "block" : "hidden"} md:hidden absolute left-0 right-0 top-full bg-slate-950/90 backdrop-blur z-40 border-t border-white/5`}>
        <div className="container-x py-3">
          <nav className="flex flex-col gap-2">
            <NavLink to="/" className={navItem} end onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/catalog" className={navItem} onClick={() => setOpen(false)}>Catalog</NavLink>
            <NavLink to="/about" className={navItem} onClick={() => setOpen(false)}>About & contact</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
