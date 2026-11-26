export const CATEGORIES = ["All", "Prep", "Cooking", "Cold", "Storage", "Ventilation"];

// Dimensions in meters: [width (x), height (y), depth (z)]
export const EQUIPMENT = [
  {
    id: "work-table",
    name: "Work Table 180",
    category: "Prep",
    dims: [1.8, 0.9, 0.75],
    price: 480,
    desc: "18-gauge 304 top, undershelf, adjustable feet.",
    spec: "180 × 75 cm · H 90",
  },
  {
    id: "sink-table",
    name: "Sink Table 150",
    category: "Prep",
    dims: [1.5, 0.9, 0.75],
    price: 720,
    desc: "Single deep bowl, splashback, undershelf.",
    spec: "150 × 75 cm · H 90",
  },
  {
    id: "freezer",
    name: "Upright Freezer 2D",
    category: "Cold",
    dims: [1.4, 2.0, 0.8],
    price: 2450,
    desc: "Two solid doors, -22 to -18 °C, castors.",
    spec: "140 × 80 cm · H 200",
  },
  {
    id: "range",
    name: "Gas Range 4B",
    category: "Cooking",
    dims: [0.9, 0.9, 0.9],
    price: 1890,
    desc: "Four open burners, oven base, flame guards.",
    spec: "90 × 90 cm · H 90",
  },
  {
    id: "oven",
    name: "Convection Oven",
    category: "Cooking",
    dims: [0.9, 1.6, 0.85],
    price: 1650,
    desc: "5-tray electric, steam port, stand.",
    spec: "90 × 85 cm · H 160",
  },
  {
    id: "hood",
    name: "Canopy Hood 180",
    category: "Ventilation",
    dims: [1.8, 2.4, 0.9],
    price: 980,
    desc: "Wall canopy, baffle filters, duct collar.",
    spec: "180 × 90 cm · H 240",
  },
  {
    id: "rack",
    name: "Shelf Rack 4T",
    category: "Storage",
    dims: [1.2, 1.8, 0.5],
    price: 340,
    desc: "Four vented tiers, 250 kg per tier.",
    spec: "120 × 50 cm · H 180",
  },
  {
    id: "prep-counter",
    name: "Cold Prep Counter",
    category: "Cold",
    dims: [1.5, 0.9, 0.8],
    price: 1350,
    desc: "Raised pans, under-counter fridge, cutting board.",
    spec: "150 × 80 cm · H 90",
  },
];

export const getEquipment = (id) => EQUIPMENT.find((e) => e.id === id);

export const formatPrice = (n) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
