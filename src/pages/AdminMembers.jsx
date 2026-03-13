import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Users, FileText, LogOut, Plus, RefreshCw, Mail, Phone, Trash2, User, MapPin, Link2, Instagram } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import ProtectedRoute from "../components/ProtectedRoute";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20";
const labelClass = "block text-sm font-semibold text-slate-300";

export default function AdminMembers() {
  const navigate = useNavigate();
  const { session, signOut } = useAuth();
  const [members, setMembers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [customersLoading, setCustomersLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    phone: "",
    second_phone: "",
    address: "",
    instagram: "",
    image: "",
    bio: "",
    about: "",
  });
  const [activeTab, setActiveTab] = useState("members");

  useEffect(() => {
    fetchMembers();
    fetchCustomers();
  }, []);

  async function fetchMembers() {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from("members")
      .select("*")
      .order("name");

    setLoading(false);
    if (fetchError) {
      setError(fetchError.message);
      return;
    }
    setMembers(data || []);
  }

  async function handleDeleteCustomer(customerId) {
    if (!confirm("Are you sure you want to delete this quote request? This cannot be undone.")) return;
    setError(null);
    const { error: deleteError } = await supabase
      .from("customer")
      .delete()
      .eq("id", customerId);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    fetchCustomers();
  }

  async function fetchCustomers() {
    setCustomersLoading(true);
    const { data, error: fetchError } = await supabase
      .from("customer")
      .select("*")
      .order("created_at", { ascending: false });

    setCustomersLoading(false);
    if (fetchError) {
      console.error("Fetch customers error:", fetchError);
      return;
    }
    setCustomers(data || []);
  }

  function startEdit(member) {
    setEditing(member.id);
    setFormData({
      name: member.name ?? "",
      email: member.Email ?? "",
      role: member.role ?? "",
      phone: member.phone ?? "",
      second_phone: member.second_phone ?? "",
      address: member.address ?? "",
      instagram: member.instagram ?? "",
      image: member.image ?? "",
      bio: member.bio ?? "",
      about: member.about ?? "",
    });
  }

  function cancelEdit() {
    setEditing(null);
    setFormData({
      name: "",
      email: "",
      role: "",
      phone: "",
      second_phone: "",
      address: "",
      instagram: "",
      image: "",
      bio: "",
      about: "",
    });
  }

  function startCreate() {
    setEditing("new");
    setFormData({
      name: "",
      email: "",
      role: "",
      phone: "",
      second_phone: "",
      address: "",
      instagram: "",
      image: "",
      bio: "",
      about: "",
    });
  }

  async function uploadImage(file) {
    if (!file) return null;
    setImageUploading(true);
    setError(null);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const fileName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
      const path = `members/${fileName}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("AYZO-images")
        .upload(path, file, { cacheControl: "3600", upsert: false });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("AYZO-images")
        .getPublicUrl(uploadData.path);

      return urlData?.publicUrl ?? null;
    } catch (err) {
      setError(`Image upload failed: ${err.message}`);
      return null;
    } finally {
      setImageUploading(false);
    }
  }

  async function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const url = await uploadImage(file);
    if (url) setFormData((prev) => ({ ...prev, image: url }));
    e.target.value = "";
  }

  async function handleDelete(memberId) {
    if (!confirm("Are you sure you want to delete this member?")) return;
    setError(null);
    const { error: deleteError } = await supabase
      .from("members")
      .delete()
      .eq("id", memberId);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    fetchMembers();
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!editing) return;

    setSaving(true);
    setError(null);

    const payload = {
      name: formData.name.trim(),
      Email: formData.email.trim() || null,
      role: formData.role.trim() || null,
      phone: formData.phone.trim() || null,
      second_phone: formData.second_phone.trim() || null,
      address: formData.address.trim() || null,
      instagram: formData.instagram.trim() || null,
      image: formData.image.trim() || null,
      bio: formData.bio.trim() || null,
      about: formData.about.trim() || null,
    };

    let saveError = null;

    if (editing === "new") {
      const { error: insertError } = await supabase
        .from("members")
        .insert(payload);
      saveError = insertError;
    } else {
      const { error: updateError } = await supabase
        .from("members")
        .update(payload)
        .eq("id", editing);
      saveError = updateError;
    }

    setSaving(false);

    if (saveError) {
      setError(saveError.message);
      return;
    }

    setEditing(null);
    cancelEdit();
    fetchMembers();
  }

  async function handleSignOut() {
    await signOut();
    navigate("/login", { replace: true });
  }

  function renderForm(isNew) {
    return (
      <form onSubmit={handleSave} className="p-6 md:p-8 space-y-6">
        <h2 className="text-xl font-bold text-white">
          {isNew ? "New Member" : "Edit Member"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData((d) => ({ ...d, name: e.target.value }))
              }
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData((d) => ({ ...d, email: e.target.value }))
              }
              className={inputClass}
              placeholder="member@example.com"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Role</label>
            <input
              type="text"
              value={formData.role}
              onChange={(e) =>
                setFormData((d) => ({ ...d, role: e.target.value }))
              }
              className={inputClass}
              placeholder="e.g. Sales Manager, Engineer"
            />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) =>
                setFormData((d) => ({ ...d, phone: e.target.value }))
              }
              className={inputClass}
              placeholder="+251 911 123 456"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Second phone</label>
            <input
              type="text"
              value={formData.second_phone}
              onChange={(e) =>
                setFormData((d) => ({ ...d, second_phone: e.target.value }))
              }
              className={inputClass}
              placeholder="+251 922 123 456"
            />
          </div>
          <div>
            <label className={labelClass}>Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) =>
                setFormData((d) => ({ ...d, address: e.target.value }))
              }
              className={inputClass}
              placeholder="City, country"
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>Instagram</label>
          <input
            type="url"
            value={formData.instagram}
            onChange={(e) =>
              setFormData((d) => ({ ...d, instagram: e.target.value }))
            }
            className={inputClass}
            placeholder="https://instagram.com/your-profile"
          />
        </div>
        <div>
          <label className={labelClass}>Bio</label>
          <textarea
            value={formData.bio}
            onChange={(e) =>
              setFormData((d) => ({ ...d, bio: e.target.value }))
            }
            className={inputClass}
            rows={2}
            placeholder="Short bio or tagline"
          />
        </div>
        <div>
          <label className={labelClass}>About</label>
          <textarea
            value={formData.about}
            onChange={(e) =>
              setFormData((d) => ({ ...d, about: e.target.value }))
            }
            className={inputClass}
            rows={4}
            placeholder="Detailed description or background"
          />
        </div>
        <div>
          <label className={labelClass}>Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={imageUploading}
            className={inputClass}
          />
          {imageUploading && (
            <p className="mt-1 text-xs text-slate-400">Uploading…</p>
          )}
          {formData.image && (
            <div className="mt-2 flex items-center gap-2">
              <img
                src={formData.image}
                alt="Preview"
                className="h-16 w-16 rounded-lg object-cover"
              />
              <button
                type="button"
                onClick={() => setFormData((d) => ({ ...d, image: "" }))}
                className="text-xs text-rose-400 hover:text-rose-300"
              >
                Remove
              </button>
            </div>
          )}
        </div>
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary"
          >
            {saving ? "Saving…" : isNew ? "Create" : "Save"}
          </button>
          <button type="button" onClick={cancelEdit} className="btn btn-ghost">
            Cancel
          </button>
        </div>
      </form>
    );
  }

  const tabClass = (tab) =>
    "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition " +
    (activeTab === tab
      ? "bg-amber-400/20 text-amber-400 ring-1 ring-amber-400/30"
      : "text-slate-400 hover:bg-white/5 hover:text-slate-200");

  return (
    <ProtectedRoute>
      <div className="container-x py-10 md:py-14">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
              Admin
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Logged in as <span className="text-slate-300">{session?.user?.email}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => { fetchMembers(); fetchCustomers(); }}
              className="btn btn-ghost gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
            <button type="button" onClick={handleSignOut} className="btn btn-ghost gap-2">
              <LogOut className="h-4 w-4" />
              Log out
            </button>
            {activeTab === "members" && (
              <button type="button" onClick={startCreate} className="btn btn-primary gap-2">
                <Plus className="h-4 w-4" />
                Add Member
              </button>
            )}
          </div>
        </header>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        <nav className="mb-8 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("members")}
            className={tabClass("members")}
          >
            <Users className="h-4 w-4" />
            Team Members
            <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-xs">
              {members.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("quotes")}
            className={tabClass("quotes")}
          >
            <FileText className="h-4 w-4" />
            Quote Requests
            <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-xs">
              {customers.length}
            </span>
          </button>
        </nav>

        {activeTab === "members" && (
          <section>
            {loading ? (
              <div className="card p-12 text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-amber-400/30 border-t-amber-400" />
                <p className="mt-4 text-slate-400">Loading members…</p>
              </div>
            ) : members.length === 0 && editing !== "new" ? (
              <div className="card p-12 text-center">
                <Users className="mx-auto h-12 w-12 text-slate-500" />
                <p className="mt-4 text-slate-400">No team members yet.</p>
                <button
                  type="button"
                  onClick={startCreate}
                  className="mt-4 btn btn-primary gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add your first member
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {editing === "new" && (
                  <div className="card overflow-hidden">{renderForm(true)}</div>
                )}
                {members.map((m) => (
                  <div key={m.id} className="card overflow-hidden">
                    {editing === m.id ? (
                      renderForm(false)
                    ) : (
                      <div className="flex flex-wrap items-center gap-6 p-6">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
                          {m.image ? (
                            <img
                              src={m.image}
                              alt={m.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <User className="h-10 w-10 text-slate-500" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <h3 className="text-lg font-bold text-white">{m.name}</h3>
                          {m.Email && (
                            <p className="flex items-center gap-2 text-sm text-slate-400">
                              <Mail className="h-3.5 w-3.5 shrink-0" />
                              {m.Email}
                            </p>
                          )}
                          {m.phone && (
                            <p className="flex items-center gap-2 text-sm text-slate-400">
                              <Phone className="h-3.5 w-3.5 shrink-0" />
                              {m.phone}
                            </p>
                          )}
                          {m.second_phone && (
                            <p className="flex items-center gap-2 text-sm text-slate-400">
                              <Phone className="h-3.5 w-3.5 shrink-0" />
                              {m.second_phone}
                            </p>
                          )}
                          {m.address && (
                            <p className="flex items-center gap-2 text-sm text-slate-400">
                              <MapPin className="h-3.5 w-3.5 shrink-0" />
                              {m.address}
                            </p>
                          )}
                          {m.instagram && (
                            <p className="flex items-center gap-2 text-sm">
                              <Instagram className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                              <a
                                href={m.instagram}
                                target="_blank"
                                rel="noreferrer"
                                className="text-slate-400 hover:text-blue-200 underline decoration-blue-400/60"
                              >
                                Instagram profile
                              </a>
                            </p>
                          )}
                          {(m.bio || m.about) && (
                            <p className="pt-2 text-sm text-slate-400 line-clamp-2 leading-relaxed">
                              {m.bio || m.about}
                            </p>
                          )}
                          <div className="flex flex-wrap gap-2 pt-2">
                            {m.role && <span className="badge">{m.role}</span>}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => startEdit(m)}
                          className="btn btn-primary shrink-0"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "quotes" && (
          <section>
            {customersLoading ? (
              <div className="card p-12 text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-amber-400/30 border-t-amber-400" />
                <p className="mt-4 text-slate-400">Loading quote requests…</p>
              </div>
            ) : customers.length === 0 ? (
              <div className="card p-12 text-center">
                <FileText className="mx-auto h-12 w-12 text-slate-500" />
                <p className="mt-4 text-slate-400">No quote requests yet.</p>
                <p className="mt-1 text-sm text-slate-500">
                  Requests from the contact form will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {customers.map((c) => (
                  <div key={c.id} className="card overflow-hidden">
                    <div className="p-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 space-y-4">
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {c.Full_name || c.full_name || "—"}
                            </h3>
                            {c.created_at && (
                              <p className="mt-1 text-xs text-slate-500">
                                {new Date(c.created_at).toLocaleDateString(undefined, {
                                  dateStyle: "medium",
                                })}
                              </p>
                            )}
                          </div>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {(c.Phone || c.phone) && (
                              <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                                <Phone className="h-4 w-4 shrink-0 text-slate-500" />
                                <span className="text-sm text-slate-300">
                                  {c.Phone || c.phone}
                                </span>
                              </div>
                            )}
                            {c.email && (
                              <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                                <Mail className="h-4 w-4 shrink-0 text-slate-500" />
                                <span className="text-sm text-slate-300 truncate">
                                  {c.email}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {c.machine_type && (
                              <span className="badge">{c.machine_type}</span>
                            )}
                            {c.quantity != null && (
                              <span className="badge">Qty: {c.quantity}</span>
                            )}
                          </div>
                          {(c.Part_details || c.part_details) && (
                            <div className="rounded-lg border border-white/10 bg-black/20 p-4">
                              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                                Part details
                              </p>
                              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                                {c.Part_details || c.part_details}
                              </p>
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomer(c.id)}
                          className="btn btn-ghost gap-2 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 shrink-0 self-start sm:self-center"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </ProtectedRoute>
  );
}
