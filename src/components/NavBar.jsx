import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import Logo from "./Logo";
import { useAuth } from "../contexts/AuthContext";

const navItem = ({ isActive }) =>
  "rounded-xl px-2.5 py-1.5 text-xs sm:px-3 sm:py-2 sm:text-sm font-semibold transition " +
  (isActive
    ? "bg-zinc-500/20 text-zinc-100 ring-1 ring-zinc-400/30"
    : "text-zinc-400 hover:bg-zinc-500/15 hover:text-zinc-200");

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const { session, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/login", { replace: true });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-600/30 bg-zinc-900/60 backdrop-blur-xl shadow-[0_1px_0_0_rgba(255,255,255,0.05)_inset]">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link to="/" className="shrink-0 ">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navItem} end>Home</NavLink>
          <NavLink to="/catalog" className={navItem}>Catalog</NavLink>
          <NavLink to="/about" className={navItem}>About & contact</NavLink>
          {/* <NavLink to="/contact" className={navItem}>Contact</NavLink> */}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {session ? (
            <>
              <NavLink to="/admin/products" className={navItem}>Products</NavLink>
              <NavLink to="/admin/members" className={navItem}>Profile</NavLink>
              <button type="button" onClick={handleSignOut} className={navItem}>
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login" className={navItem} >Log in</NavLink>
          )}
          <Link to="/catalog" className="btn btn-primary flex">Browse Parts</Link>
        </div>

        <div className="flex md:hidden items-center">
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md p-1.5 sm:p-2 text-zinc-400 hover:bg-zinc-500/15 hover:text-zinc-200"
          >
            <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
      <div className={`${open ? "block" : "hidden"} md:hidden absolute left-0 right-0 top-full bg-zinc-900/95 backdrop-blur-xl z-40 border-t border-zinc-600/30 shadow-lg`}>
        <div className="container-x py-3">
          <nav className="flex flex-col gap-2">
            <NavLink to="/" className={navItem} end onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/catalog" className={navItem} onClick={() => setOpen(false)}>Catalog</NavLink>
            <NavLink to="/about" className={navItem} onClick={() => setOpen(false)}>About & contact</NavLink>
            {session ? (
              <>
                <NavLink to="/admin/products" className={navItem} onClick={() => setOpen(false)}>Products</NavLink>
                <NavLink to="/admin/members" className={navItem} onClick={() => setOpen(false)}>Profile</NavLink>
                <button type="button" onClick={() => { handleSignOut(); setOpen(false); }} className={navItem}>Log out</button>
              </>
            ) : (
              <NavLink to="/login" className={navItem} onClick={() => setOpen(false)}>Log in</NavLink>
            )}
            <Link
              to="/catalog"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-1 flex w-full justify-center"
            >
              Browse Parts
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
