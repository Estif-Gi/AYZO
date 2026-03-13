import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import ProtectedRoute from "../components/ProtectedRoute";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20";
const labelClass = "block text-sm font-semibold text-slate-300";

export default function AdminProducts() {
  const navigate = useNavigate();
  const { session, signOut } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    price: "",
    available: true,
    source: "",
    category: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from("prodacts")
      .select("*")
      .order("name");

    setLoading(false);
    if (fetchError) {
      setError(fetchError.message);
      console.error("Fetch error:", fetchError);
      return;
    }
    setProducts(data || []);
  }

  function startEdit(product) {
    setEditing(product.id);
    const avail = product.available ?? product.abialable ?? true;
    setFormData({
      name: product.name ?? "",
      description: product.description ?? "",
      image: product.image ?? "",
      price: product.price ?? "",
      available: avail === true || avail === "true" || avail === 1,
      source: product.source ?? "",
      category: product.category ?? "",
    });
  }

  function cancelEdit() {
    setEditing(null);
    setFormData({
      name: "",
      description: "",
      image: "",
      price: "",
      available: true,
      source: "",
      category: "",
    });
  }

  function startCreate() {
    setEditing("new");
    setFormData({
      name: "",
      description: "",
      image: "",
      price: "",
      available: true,
      source: "",
      category: "",
    });
  }

  async function uploadImage(file) {
    if (!file) return null;

    setImageUploading(true);
    setError(null);

    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const fileName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
      const path = `products/${fileName}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("AYZO-images")
        .upload(path, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Use uploadData.path (this is the correct one for getPublicUrl)
      const { data: urlData } = supabase.storage
        .from("AYZO-images")
        .getPublicUrl(uploadData.path);

      const publicUrl = urlData?.publicUrl;

      if (!publicUrl) {
        throw new Error("Public URL was empty after upload");
      }

      console.log("Uploaded image public URL:", publicUrl);
      return publicUrl;
    } catch (err) {
      console.error("Image upload failed:", err);
      setError(`Image upload failed: ${err.message}`);
      return null;
    } finally {
      setImageUploading(false);
    }
  }

  async function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      setError("Please select a valid image file");
      return;
    }

    const url = await uploadImage(file);
    if (url) {
      setFormData((prev) => ({ ...prev, image: url }));
    }

    // Reset file input
    e.target.value = "";
  }

  async function handleDelete(productId) {
    if (!confirm("Are you sure you want to delete this product?")) return;
    setError(null);

    const { error: deleteError } = await supabase
      .from("prodacts")
      .delete()
      .eq("id", productId);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    fetchProducts();
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!editing) return;

    setSaving(true);
    setError(null);

    const imageVal = formData.image && typeof formData.image === "string"
      ? formData.image.trim() || null
      : null;
    const availVal = formData.available === true || formData.available === "true" || formData.available === 1;

    const basePayload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      image: imageVal,
      price: formData.price.trim() || null,
      source: formData.source.trim(),
      category: formData.category.trim(),
    };

    let saveError = null;

    const trySave = (payloadToUse) => {
      if (editing === "new") {
        return supabase.from("prodacts").insert(payloadToUse);
      }
      return supabase.from("prodacts").update(payloadToUse).eq("id", editing);
    };

    let payload = { ...basePayload, available: availVal };
    let result = await trySave(payload);

    if (result.error && (result.error.message?.includes("available") || result.error.message?.includes("column"))) {
      delete payload.available;
      payload = { ...basePayload, abialable: availVal };
      result = await trySave(payload);
    }

    saveError = result.error;

    setSaving(false);

    if (saveError) {
      setError(saveError.message);
      return;
    }

    setEditing(null);
    cancelEdit();
    fetchProducts();
  }

  async function handleSignOut() {
    await signOut();
    navigate("/login", { replace: true });
  }

  return (
    <ProtectedRoute>
      <div className="container-x py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              Admin – Edit Products
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Logged in as {session?.user?.email}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={handleSignOut} className="btn btn-ghost">
              Log out
            </button>
            <button type="button" onClick={startCreate} className="btn btn-primary">
              Add Product
            </button>
            <button type="button" onClick={fetchProducts} className="btn btn-ghost">
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {loading ? (
          <div className="card p-10 text-center text-slate-400">Loading products…</div>
        ) : products.length === 0 && editing !== "new" ? (
          <div className="card p-10 text-center text-slate-400">
            No products in the database.{" "}
            <button
              type="button"
              onClick={startCreate}
              className="font-semibold text-amber-400 hover:text-amber-300"
            >
              Add your first product
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {editing === "new" && renderForm(true)}
            {products.map((p) => (
              <div key={p.id} className="card overflow-hidden">
                {editing === p.id ? (
                  renderForm(false, p)
                ) : (
                  <div className="flex flex-wrap items-center gap-4 p-6">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white/5">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.target.src = "/placeholder-image.jpg"; // fallback
                            e.target.alt = "Image failed to load";
                          }}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-500 text-xs">
                          No img
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-white">{p.name}</div>
                      <div className="mt-1 text-sm text-slate-400 line-clamp-2">
                        {p.description || "—"}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs">
                        <span className="badge">{p.category || "—"}</span>
                        <span className="badge">{p.source || "—"}</span>
                        <span className="badge">{p.price || "—"}</span>
                        <span
                          className={
                            "badge " +
                            (p.available
                              ? "bg-emerald-400/15 text-emerald-200"
                              : "bg-rose-400/15 text-rose-200")
                          }
                        >
                          {p.available ? "Available" : "Unavailable"}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(p)}
                        className="btn btn-primary"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="btn btn-ghost text-rose-400 hover:bg-rose-500/20 hover:text-rose-300"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );

  // Extracted form to avoid duplication (new + edit)
  function renderForm(isNew, product = null) {
    return (
      <div className="card overflow-hidden">
        <form onSubmit={handleSave} className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-white">
            {isNew ? "New Product" : "Edit Product"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData((d) => ({ ...d, category: e.target.value }))}
                className={inputClass}
                placeholder="e.g. excavator, tractor"
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData((d) => ({ ...d, description: e.target.value }))}
              className={inputClass}
              rows={3}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={imageUploading || saving}
                className={inputClass}
              />
              {imageUploading && (
                <p className="mt-1 text-xs text-amber-300">Uploading image…</p>
              )}
              {formData.image && (
                <div className="mt-3 flex items-center gap-3">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="h-20 w-20 rounded-lg object-cover border border-white/10 shadow-sm"
                    onError={(e) => (e.target.src = "/placeholder-failed.jpg")}
                  />
                  <button
                    type="button"
                    onClick={() => setFormData((d) => ({ ...d, image: "" }))}
                    className="text-xs text-rose-400 hover:text-rose-300"
                  >
                    Remove image
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className={labelClass}>Price</label>
              <input
                type="text"
                value={formData.price}
                onChange={(e) => setFormData((d) => ({ ...d, price: e.target.value }))}
                className={inputClass}
                placeholder="e.g. 25000 or 99.99"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Source (Country)</label>
              <input
                type="text"
                value={formData.source}
                onChange={(e) => setFormData((d) => ({ ...d, source: e.target.value }))}
                className={inputClass}
                placeholder="e.g. Germany, China, USA"
              />
            </div>
            <div className="flex items-end gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.available}
                  onChange={(e) => setFormData((d) => ({ ...d, available: e.target.checked }))}
                  className="rounded border-white/20 bg-white/5 text-amber-400 focus:ring-amber-400/50"
                />
                <span className={labelClass}>Available for sale</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={saving || imageUploading}
              className="btn btn-primary min-w-[120px]"
            >
              {saving ? (isNew ? "Creating…" : "Saving…") : isNew ? "Create" : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={cancelEdit}
              className="btn btn-ghost"
              disabled={saving || imageUploading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }
}