import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="container-x py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-8">
          <h1 className="text-3xl font-black tracking-tight">Request a Quote</h1>
          <p className="mt-2 text-sm text-slate-400">
            Provide machine model, part number (if any), and quantity. This is a demo form (no backend).
          </p>

          {sent ? (
            <div className="mt-6 rounded-2xl bg-emerald-400/10 p-5 text-emerald-200 ring-1 ring-emerald-400/20">
              Request submitted (demo). Connect this form to email / WhatsApp / API later.
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-200">Full name</label>
                <input className="input mt-2" required placeholder="Your name" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-200">Phone</label>
                  <input className="input mt-2" required placeholder="+251..." />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-200">Email</label>
                  <input type="email" className="input mt-2" placeholder="name@company.com" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-200">Machine type</label>
                  <select className="input mt-2">
                    <option>Excavator</option>
                    <option>Tractor</option>
                    <option>Grader</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-200">Quantity</label>
                  <input className="input mt-2" type="number" min="1" defaultValue="1" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-200">Part details</label>
                <textarea className="input mt-2 min-h-[140px]" required placeholder="Part name, part number, model, notes..." />
              </div>

              <button className="btn btn-primary w-full" type="submit">Submit Request</button>
            </form>
          )}
        </div>

        <div className="card p-8">
          <h2 className="text-xl font-extrabold tracking-tight">Contact details</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">📞 +251 900 000 000</div>
            <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">✉️ sales@sparepro.example</div>
            <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">📍 Addis Ababa (sample address)</div>
          </div>

          <div className="mt-6 rounded-2xl bg-black/30 p-6 ring-1 ring-white/10">
            <div className="text-sm font-bold text-slate-200">Suggested next step</div>
            <p className="mt-2 text-sm text-slate-400">
              If your client wants WhatsApp inquiries, you can replace the form submit with a WhatsApp deep-link
              that pre-fills the message.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
