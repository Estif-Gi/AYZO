import { supabase } from "../lib/supabase";

export const categories = [
  { id: "excavator", name: "Excavator Parts", image: "/images/image%2011.webp", blurb: "Buckets, undercarriage, hydraulic, filters." },
  { id: "tractor", name: "Tractor Parts", image: "/images/image%2012.webp", blurb: "Engine, transmission, clutch, bearings." },
  { id: "grader", name: "Grader Parts", image: "/images/image%2013.webp", blurb: "Blades, cutting edges, circle drive, tires." },
];

export async function fetchProducts() {
  const { data, error } = await supabase
    .from("prodacts")
    .select("*")
    .order("name");

  if (error) throw error;
  return data || [];
}

export async function getProduct(id) {
  const { data, error } = await supabase
    .from("prodacts")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) return null;
  return data;
}
