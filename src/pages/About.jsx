import {MapPin} from "lucide-react"           

export default function About() {
  return (
    <div className="container-x py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-8">
          <h1 className="text-3xl font-black tracking-tight">About SparePro Imports</h1>
          <p className="mt-4 text-slate-300">
            SparePro Imports is a sample website template for a company that imports spare parts for heavy machinery
            مثل excavator, tractor, grader. Replace this content with your client’s real company profile.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-black/30 p-5 ring-1 ring-white/10">
              <div className="text-sm font-bold text-slate-200">What we do</div>
              <p className="mt-2 text-sm text-slate-400">
                Source OEM and high-quality aftermarket parts and deliver with fitment support.
              </p>
            </div>
            <div className="rounded-2xl bg-black/30 p-5 ring-1 ring-white/10">
              <div className="text-sm font-bold text-slate-200">Industries</div>
              <p className="mt-2 text-sm text-slate-400">
                Construction, agriculture, road maintenance, mining and fleet operations.
              </p>
            </div>
            <div className="rounded-2xl bg-black/30 p-5 ring-1 ring-white/10">
              <div className="text-sm font-bold text-slate-200">Our promise</div>
              <p className="mt-2 text-sm text-slate-400">
                Quick quotations, transparent sourcing timelines, and consistent quality.
              </p>
            </div>
          </div>
        </div>

        <aside className="card p-8">
          <h2 className="text-xl font-extrabold tracking-tight">Contact & next steps</h2>
          <p className="mt-2 text-sm text-slate-400">
            Want a quote or fitment help? Send machine model, part number and photos and we’ll respond quickly.
          </p>

          <div className="mt-6 space-y-3 text-sm text-slate-300">
            <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">📞 +251 911 654 984<br /><span className="pl-6">+251 911 245 148</span></div>
            <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10"><svg className="inline mr-2 h-5 w-5 align-middle" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <defs>
                    <linearGradient id="igGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="100%" stopColor="#fb923c" />
                    </linearGradient>
                  </defs>
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#igGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" stroke="url(#igGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="17.5" cy="6.5" r="0.6" fill="url(#igGrad)" />
                </svg><a href="https://www.instagram.com/fishassa?igsh=dnl3anhjNWE4bDl1">Contact me on Instagram</a></div>
            <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10 flex"><MapPin color="blue"/> &nbsp;  Addis Ababa </div>
          </div>

          <div className="mt-6 rounded-2xl bg-black/30 p-6 ring-1 ring-white/10">
            <div className="text-sm font-bold text-slate-200">Suggested next step</div>
            <p className="mt-2 text-sm text-slate-400">
              Use the contact form to request a quotation, or browse the catalog to find similar parts.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
