import { useMemo, useState } from "react";
import { CATEGORIES, EQUIPMENT, formatPrice } from "../../data/equipment";
import { useKitchenStore } from "../../store/useKitchenStore";

const DOT = {
  Prep: "#38bdf8",
  Cooking: "#f59e0b",
  Cold: "#22d3ee",
  Storage: "#a1a1aa",
  Ventilation: "#a3a380",
};

export default function CatalogPanel() {
  const addItem = useKitchenStore((s) => s.addItem);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const list = useMemo(
    () =>
      EQUIPMENT.filter(
        (e) =>
          (cat === "All" || e.category === cat) &&
          (q === "" ||
            (e.name + " " + e.desc).toLowerCase().includes(q.toLowerCase()))
      ),
    [q, cat]
  );

  return (
    <div className="flex h-full flex-col">
      <div className="p-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search equipment"
          className="steel-inset w-full rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/60 focus:outline-none"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                cat === c
                  ? "bg-amber-500 text-zinc-950"
                  : "bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="nice-scroll flex-1 overflow-y-auto px-3 pb-3">
        <div className="flex flex-col gap-2">
          {list.map((e) => (
            <div key={e.id} className="steel-card rounded-xl p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ background: DOT[e.category] ?? "#a1a1aa" }}
                  />
                  <p className="text-sm font-semibold text-zinc-100">{e.name}</p>
                </div>
                <p className="text-sm font-semibold text-amber-400">{formatPrice(e.price)}</p>
              </div>
              <p className="mt-1 text-[11px] tracking-wide text-zinc-500">{e.spec}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{e.desc}</p>
              <button
                onClick={() => addItem(e)}
                className="mt-2 w-full rounded-lg bg-zinc-100 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
              >
                Add to kitchen
              </button>
            </div>
          ))}
          {list.length === 0 && (
            <p className="py-8 text-center text-xs text-zinc-500">No matches. Try another search.</p>
          )}
        </div>
      </div>
    </div>
  );
}
