import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { categories, fetchProducts } from "../data/catalog";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import SectionHeader from "../components/SectionHeader";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const featured = products.slice(0, 3);

  return (
    <div>
      <section className="border-b min-h-[60vh] md:h-screen border-white/10 bg-[url('/images/image%203.webp')] bg-cover bg-center md:bg-fixed flex items-center">
        <div className="container-x mx-auto px-4 py-8 sm:py-12 md:py-7 bg-black/30 backdrop-blur-sm md:bg-white/15 md:backdrop-blur-sm rounded-lg md:-translate-y-10">
          <div className="grid items-center gap-8 md:grid-cols-2 p-4 md:p-6 rounded-lg">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300 ring-1 ring-white/10">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Spare parts import & sourcing
              </div>
              <h1 className="mt-5 text-3xl sm:text-4xl font-black tracking-tight md:text-5xl">
                Parts for excavators, tractors, graders<span className="text-amber-300"> you name it</span> 
              </h1>
              <p className="mt-2 text-md sm:text-base text-white font-medium ">
                <span className="text-amber-300 font-bold text-lg">AYZO</span> is a modern and heavy-duty brand dedicated to powering the construction industry through reliable machinery imports and premium spare parts supply. We specialize in sourcing, importing, and distributing high-performance construction equipment and durable components designed to keep projects running efficiently and safely.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center sm:items-start gap-3">
                <Link to="/catalog" className="btn btn-primary">Browse Catalog</Link>
                <Link to="/contact" className="btn btn-ghost">Request a Quote</Link>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="card p-4">
                  <div className="text-xl font-black text-amber-300">24–72h</div>
                  <div className="text-xs text-slate-400">Typical response</div>
                </div>
                <div className="card p-4">
                  <div className="text-xl font-black text-amber-300">OEM</div>
                  <div className="text-xs text-slate-400">and aftermarket</div>
                </div>
                <div className="card p-4">
                  <div className="text-xl font-black text-amber-300">Support</div>
                  <div className="text-xs text-slate-400">fitment help</div>
                </div>
                <div className="card p-4">
                  <div className="text-xl font-black text-amber-300">Import</div>
                  <div className="text-xs text-slate-400">reliable sourcing</div>
                </div>
              </div>
            </div>

            <div className="card overflow-hidden mt-6 md:mt-0">
              <div className="bg-gradient-to-br from-amber-400/15 via-white/0 to-white/0 p-6 flex items-center justify-center">
                <img src="/images/image 8.webp" alt="Excavator" className="h-40 sm:h-56 md:h-64 w-full object-contain" />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="badge">Hydraulics</span>
                  <span className="badge">Engine</span>
                  <span className="badge">Undercarriage</span>
                  <span className="badge">Wear parts</span>
                </div>
                <p className="mt-3 text-sm text-slate-400">
                  The machine images are custom SVG placeholders in <span className="text-slate-200 font-semibold">/public/images</span>.
                  Replace them with real photos anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="container-x py-12">
        <SectionHeader
          title="Machine categories"
          subtitle="Start with strong categories and extend the catalog as your inventory grows."
          right={<Link to="/catalog" className="btn btn-ghost">See all</Link>}
        />
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {categories.map((c) => <CategoryCard key={c.id} c={c} />)}
        </div>
      </section> */}

      <section className="container-x pb-14">
        <SectionHeader
          title="Featured parts"
          subtitle="Products from our catalog."
        />
        {loading ? (
          <div className="mt-6 card p-10 text-center text-slate-400">Loading products…</div>
        ) : featured.length === 0 ? (
          <div className="mt-6 card p-10 text-center text-slate-400">No products yet. Add products in the admin panel.</div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {featured.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
      </section>

      <section className=" border-t border-white/10 bg-black/15 bg-[url('/images/image%206.webp')]  bg-cover bg-center md:bg-fixed flex items-center">
        <div className="container-x my-12 p-3 backdrop-blur-lg bg-white/10 rounded-lg">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight">Need a quotation?</h3>
              <p className="mt-2 text-sm text-slate-200">
                Send the machine model, part number (if available), and photos. We'll confirm compatibility and availability.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link to="/contact" className="btn btn-primary">Contact Sales</Link>
              <Link to="/catalog" className="btn btn-ghost">Browse Catalog</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
