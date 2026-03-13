import { useState, useEffect } from "react";
import { Mail, Phone, User, Send, CheckCircle2, Package } from "lucide-react";
import { supabase } from "../lib/supabase";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [members, setMembers] = useState([]);
  const [membersLoading, setMembersLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("members")
      .select("*")
      .order("name")
      .then(({ data }) => {
        setMembers(data || []);
      })
      .catch(() => setMembers([]))
      .finally(() => setMembersLoading(false));
  }, []);

  const TELEGRAM_KEY = import.meta.env.VITE_TELEGRAM_KEY;
  const TELEGRAM_EST_ID = import.meta.env.VITE_TELEGRAM_EST_ID;
  const TELEGRAM_DEM_ID = import.meta.env.VITE_TELEGRAM_DEM_ID;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    machine_type: "Excavator",
    quantity: 1,
    part_details: "",
  });

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload = {
      Full_name: formData.name.trim(),
      Phone: formData.phone.trim(),
      email: formData.email.trim() || null,
      machine_type: formData.machine_type,
      quantity: formData.quantity,
      Part_details: formData.part_details.trim(),
    };

    const { error: insertError } = await supabase.from("customer").insert(payload);

    if (insertError) {
      setLoading(false);
      setError(insertError.message);
      return;
    }

    const messageText = [
      "🆕 New quote request",
      "",
      `👤 Name: ${payload.Full_name}`,
      `📞 Phone: ${payload.Phone}`,
      `✉️ Email: ${payload.email || "—"}`,
      `🔧 Machine: ${payload.machine_type}`,
      `📦 Quantity: ${payload.quantity}`,
      "",
      `📝 Details: ${payload.Part_details}`,
    ].join("\n");

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_KEY}/sendMessage?chat_id=${TELEGRAM_EST_ID}&text=${encodeURIComponent(messageText)}`;

    try {
      await fetch(telegramUrl);
    } catch (err) {
      console.warn("Telegram notification failed:", err);
    }

    setLoading(false);
    setSent(true);
  }

  const labelClass = "block text-sm font-semibold text-slate-300 mb-1.5";
  const inputClass = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 placeholder-slate-500 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition";

  return (
    <div className="container-x py-12 md:py-16">
      <div className="mb-6 flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
          Request a Quote
        </h1>
        <p className="text-slate-400 max-w-2xl">
          Fill out the form below and we&apos;ll get back to you with availability and pricing for your spare parts.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5 lg:gap-8">
        <div className="lg:col-span-3">
          <div className="card p-6 md:p-8">
            {sent ? (
              <div className="flex flex-col items-center py-12 text-center">
                <div className="rounded-full bg-emerald-400/20 p-4">
                  <CheckCircle2 className="h-12 w-12 text-emerald-400" />
                </div>
                <h2 className="mt-6 text-xl font-bold text-white">Request submitted</h2>
                <p className="mt-2 text-slate-400 max-w-sm">
                  Thank you! We&apos;ll get back to you soon with availability and pricing.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                {error && (
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {error}
                  </div>
                )}
                <div>
                  <label className={labelClass}>Full name</label>
                  <input
                    className={inputClass}
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((d) => ({ ...d, name: e.target.value }))
                    }
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input
                      className={inputClass}
                      required
                      placeholder="+251 911 123 456"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((d) => ({ ...d, phone: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      type="email"
                      className={inputClass}
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((d) => ({ ...d, email: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Machine type</label>
                    <select
                      className={inputClass}
                      value={formData.machine_type}
                      onChange={(e) =>
                        setFormData((d) => ({
                          ...d,
                          machine_type: e.target.value,
                        }))
                      }
                    >
                      <option>Excavator</option>
                      <option>Tractor</option>
                      <option>Grader</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Quantity</label>
                    <input
                      className={inputClass}
                      type="number"
                      min="1"
                      value={formData.quantity}
                      onChange={(e) =>
                        setFormData((d) => ({
                          ...d,
                          quantity: parseInt(e.target.value, 10) || 1,
                        }))
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Part details</label>
                  <textarea
                    className={inputClass + " min-h-[140px] resize-y"}
                    required
                    placeholder="Part name, part number, model, notes..."
                    value={formData.part_details}
                    onChange={(e) =>
                      setFormData((d) => ({ ...d, part_details: e.target.value }))
                    }
                  />
                </div>

                <button
                  className="btn btn-primary w-full gap-2 py-3 text-base"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Request
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        <aside className="lg:col-span-2 space-y-6">
          <div className="card p-6 md:p-8">
            {/* <h2 className="text-lg font-bold text-white">Our team</h2> */}
            <h2 className="text-lg font-bold text-white">
              Reach out for inquiries and support.
            </h2>
            {membersLoading ? (
              <div className="mt-6 space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="flex gap-4">
                    <div className="h-14 w-14 shrink-0 rounded-xl bg-white/5 animate-pulse" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-24 rounded bg-white/5 animate-pulse" />
                      <div className="h-3 w-32 rounded bg-white/5 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            ) : members.length === 0 ? (
              <div className="mt-6 rounded-xl bg-white/5 p-6 text-center text-sm text-slate-400">
                No contact details available.
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {members.map((m) => (
                  <div
                    key={m.id}
                    className="flex gap-4 rounded-xl bg-black/50 p-4 ring-1 ring-white/10 transition hover:ring-white/20"
                  >
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white/5">
                      {m.image ? (
                        <img
                          src={m.image}
                          alt={m.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <User className="h-7 w-7 text-slate-500" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold mt-0.5 text- text-amber-400/90">{m.name}</div>
                      {/* {m.role && (
                        <div className="mt-0.5 text-xs text-amber-400/90">{m.role}</div>
                      )} */}
                      <div className="mt-2 space-y-1 text-sm text-slate-400">
                        {(m.Phone || m.phone) && (
                          <a
                            href={`tel:${m.Phone || m.phone}`}
                            className="flex items-center gap-2 hover:text-slate-200 transition"
                          >
                            <Phone className="h-3.5 w-3.5 shrink-0" />
                            {m.Phone || m.phone}
                          </a>
                        )}
                        {(m.Email || m.email) && (
                          <a
                            href={`mailto:${m.Email || m.email}`}
                            className="flex items-center gap-2 hover:text-slate-200 transition"
                          >
                            <Mail className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{m.Email || m.email}</span>
                          </a>
                        )}
                      </div>
                      {/* {(m.bio || m.about) && (
                        <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                          {m.bio || m.about}
                        </p>
                      )} */}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-amber-400/10 to-transparent p-6 ring-1 ring-amber-400/20">
            <div className="flex items-center gap-2 text-amber-400">
              <Package className="h-5 w-5" />
              <span className="text-sm font-bold">Quick response</span>
            </div>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              We typically respond within 24–72 hours. Include part numbers and photos when possible for faster quotes.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
