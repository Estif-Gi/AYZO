export const categories = [
  { id: "excavator", name: "Excavator Parts", image: "/images/image%2011.webp", blurb: "Buckets, undercarriage, hydraulic, filters." },
  { id: "tractor", name: "Tractor Parts", image: "/images/image%2012.webp", blurb: "Engine, transmission, clutch, bearings." },
  { id: "grader", name: "Grader Parts", image: "/images/image%2013.webp", blurb: "Blades, cutting edges, circle drive, tires." },
];

export const products = [
  {
    id: "hp-220",
    name: "Hydraulic Pump (220 bar)",
    category: "excavator",
    brand: "OEM / Aftermarket",
    sku: "EX-HY-220",
    priceRange: "$$",
    inStock: true,
    image: "/images/image%208.webp",
    highlights: ["High efficiency", "Pressure-tested", "Warranty available"],
    description:
      "Reliable hydraulic pump compatible with common excavator models. Suitable for heavy-duty applications with stable flow and low noise.",
    specs: {
      "Working Pressure": "220 bar",
      "Mount Type": "Flange",
      "Material": "Alloy steel",
      "Origin": "Mixed",
    },
  },
  {
    id: "uf-301",
    name: "Undercarriage Track Roller",
    category: "excavator",
    brand: "Aftermarket",
    sku: "EX-UC-301",
    priceRange: "$",
    inStock: true,
    image: "/images/image%209.webp",
    highlights: ["Heat-treated", "Sealed bearings", "Long service life"],
    description:
      "Heavy-duty track roller designed to reduce vibration and extend undercarriage life in harsh job-site environments.",
    specs: {
      "Weight": "12 kg",
      "Seal Type": "Double-lip",
      "Finish": "Anti-corrosion",
      "Warranty": "6 months",
    },
  },
  {
    id: "ef-110",
    name: "Engine Oil Filter",
    category: "tractor",
    brand: "OEM",
    sku: "TR-FL-110",
    priceRange: "$",
    inStock: true,
    image: "/images/image%205.webp",
    highlights: ["High filtration", "Easy install", "OEM spec"],
    description:
      "OEM-spec oil filter supporting steady oil flow and strong contaminant capture to protect engine components.",
    specs: {
      "Micron Rating": "20 μm",
      "Thread": "M20x1.5",
      "Bypass Valve": "Yes",
      "Service Interval": "250 hours",
    },
  },
  {
    id: "tr-900",
    name: "Transmission Repair Kit",
    category: "tractor",
    brand: "Aftermarket",
    sku: "TR-TR-900",
    priceRange: "$$$",
    inStock: false,
    image: "/images/image%206.webp",
    highlights: ["Seals + bearings set", "Model-specific options", "Support included"],
    description:
      "Complete kit for common tractor transmission rebuilds. Includes high-wear components for a reliable service.",
    specs: {
      "Kit Type": "Seal + bearing",
      "Compatibility": "Multiple models",
      "Lead Time": "5–10 days",
      "Support": "Fitment assistance",
    },
  },
  {
    id: "gb-515",
    name: "Grader Cutting Edge Blade",
    category: "grader",
    brand: "OEM / Aftermarket",
    sku: "GR-BL-515",
    priceRange: "$$",
    inStock: true,
    image: "/images/image%207.webp",
    highlights: ["Wear-resistant", "Bolt-on", "Multiple sizes"],
    description:
      "Cutting edge blade for graders—tough, wear-resistant steel for road maintenance and leveling work.",
    specs: {
      "Steel Grade": "Borated",
      "Thickness": "16 mm",
      "Length Options": "Various",
      "Bolt Pattern": "Standard",
    },
  },
  {
    id: "cd-702",
    name: "Circle Drive Gear Set",
    category: "grader",
    brand: "Aftermarket",
    sku: "GR-CD-702",
    priceRange: "$$$",
    inStock: true,
    image: "/images/image%2014.webp",
    highlights: ["Precision machined", "Hardened teeth", "Reduced backlash"],
    description:
      "Circle drive gear set engineered for smooth rotation and durability under continuous load.",
    specs: {
      "Hardness": "HRC 58–62",
      "Finish": "Ground",
      "Lubrication": "Grease compatible",
      "Warranty": "12 months",
    },
  },
];

export function getProduct(id) {
  return products.find((p) => p.id === id);
}
