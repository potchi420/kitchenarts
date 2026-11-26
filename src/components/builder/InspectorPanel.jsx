import { EQUIPMENT, formatPrice } from "../../data/equipment";
import { useKitchenStore } from "../../store/useKitchenStore";

const RAD2DEG = 180 / Math.PI;
const DEG2RAD = Math.PI / 180;

export default function InspectorPanel({ colliding, onExport }) {
  const room = useKitchenStore((s) => s.room);
  const items = useKitchenStore((s) => s.items);
  const selectedId = useKitchenStore((s) => s.selectedId);
  const setRoom = useKitchenStore((s) => s.setRoom);
  const rotateItem = useKitchenStore((s) => s.rotateItem);
  const setRotation = useKitchenStore((s) => s.setRotation);
  const nudgeItem = useKitchenStore((s) => s.nudgeItem);
  const duplicateItem = useKitchenStore((s) => s.duplicateItem);
  const removeItem = useKitchenStore((s) => s.removeItem);
  const clearAll = useKitchenStore((s) => s.clearAll);

  const selected = items.find((i) => i.uid === selectedId) ?? null;
  const deg = selected ? Math.round(selected.rotation * RAD2DEG) : 0;

  const grouped = EQUIPMENT.map((e) => ({
    ...e,
    qty: items.filter((i) => i.type === e.id).length,
  })).filter((g) => g.qty > 0);
  const total = items.reduce((a, i) => a + i.price, 0);

  const copyList = async () => {
    const lines = [
      `KitchenArts plan — room ${room.w} × ${room.d} m`,
      ...grouped.map(
        (g) => `${g.qty} × ${g.name} — ${formatPrice(g.price * g.qty)}`
      ),
      `Total: ${formatPrice(total)} (${items.length} units)`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="nice-scroll flex h-full flex-col gap-3 overflow-y-auto p-3">
      {/* selected */}
      <section className="steel-card rounded-xl p-3">
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
          Selected
        </h3>
        {selected ? (
          <div className="mt-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-zinc-100">{selected.name}</p>
              {colliding?.has(selected.uid) && (
                <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[11px] font-medium text-red-400">
                  Overlap
                </span>
              )}
            </div>
            <p className="mt-0.5 text-[11px] text-zinc-500">
              X {selected.position[0].toFixed(2)} · Z {selected.position[2].toFixed(2)} · {deg}°
            </p>
            <label className="mt-2 block text-[11px] text-zinc-400">
              Rotation
              <input
                type="range"
                min={-180}
                max={180}
                value={((deg + 180) % 360) - 180}
                onChange={(e) => setRotation(selected.uid, Number(e.target.value) * DEG2RAD)}
                className="mt-1 w-full"
              />
            </label>
            <div className="mt-1 grid grid-cols-4 gap-1.5">
              {[-90, -15, 15, 90].map((d) => (
                <button
                  key={d}
                  onClick={() => rotateItem(selected.uid, d * DEG2RAD)}
                  className="rounded-md bg-zinc-800 py-1 text-[11px] font-medium text-zinc-200 hover:bg-zinc-700"
                >
                  {d > 0 ? `+${d}°` : `${d}°`}
                </button>
              ))}
            </div>
            <div className="mt-2">
              <p className="text-[11px] text-zinc-400">Nudge position</p>
              <div className="mx-auto mt-1 grid w-28 grid-cols-3 gap-1">
                <span />
                <button onClick={() => nudgeItem(selected.uid, 0, -0.1)} className="rounded-md bg-zinc-800 py-1 text-xs text-zinc-200 hover:bg-zinc-700">↑</button>
                <span />
                <button onClick={() => nudgeItem(selected.uid, -0.1, 0)} className="rounded-md bg-zinc-800 py-1 text-xs text-zinc-200 hover:bg-zinc-700">←</button>
                <button onClick={() => nudgeItem(selected.uid, 0, 0.1)} className="rounded-md bg-zinc-800 py-1 text-xs text-zinc-200 hover:bg-zinc-700">↓</button>
                <button onClick={() => nudgeItem(selected.uid, 0.1, 0)} className="rounded-md bg-zinc-800 py-1 text-xs text-zinc-200 hover:bg-zinc-700">→</button>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <button
                onClick={() => duplicateItem(selected.uid)}
                className="rounded-lg bg-zinc-800 py-1.5 text-xs font-medium text-zinc-100 hover:bg-zinc-700"
              >
                Duplicate
              </button>
              <button
                onClick={() => removeItem(selected.uid)}
                className="rounded-lg bg-red-500/15 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/25"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-2 text-xs leading-relaxed text-zinc-500">
            Click any unit in 3D to move, rotate, or remove it. Drag to reposition.
          </p>
        )}
      </section>

      {/* room */}
      <section className="steel-card rounded-xl p-3">
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
          Room — {room.w.toFixed(1)} × {room.d.toFixed(1)} m
        </h3>
        <label className="mt-2 block text-[11px] text-zinc-400">
          Width · {room.w.toFixed(1)} m
          <input
            type="range" min={3} max={10} step={0.5}
            value={room.w}
            onChange={(e) => setRoom({ w: Number(e.target.value) })}
            className="mt-1 w-full"
          />
        </label>
        <label className="mt-1 block text-[11px] text-zinc-400">
          Depth · {room.d.toFixed(1)} m
          <input
            type="range" min={3} max={10} step={0.5}
            value={room.d}
            onChange={(e) => setRoom({ d: Number(e.target.value) })}
            className="mt-1 w-full"
          />
        </label>
        <p className="mt-1 text-[11px] text-zinc-500">
          Floor area {(room.w * room.d).toFixed(1)} m² · grid 0.5 m
        </p>
      </section>

      {/* parts list */}
      <section className="steel-card rounded-xl p-3">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
            Parts list · {items.length}
          </h3>
          <p className="text-sm font-semibold text-zinc-100">{formatPrice(total)}</p>
        </div>
        <div className="mt-2 flex flex-col gap-1.5">
          {grouped.length === 0 && (
            <p className="text-xs text-zinc-500">No equipment yet.</p>
          )}
          {grouped.map((g) => (
            <div key={g.id} className="flex items-center justify-between text-xs">
              <span className="text-zinc-300">
                <span className="font-semibold text-amber-400">{g.qty}×</span> {g.name}
              </span>
              <span className="text-zinc-400">{formatPrice(g.price * g.qty)}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <button
            onClick={onExport}
            className="rounded-lg bg-amber-500 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
          >
            Export PNG
          </button>
          <button
            onClick={copyList}
            className="rounded-lg bg-zinc-800 py-1.5 text-xs font-medium text-zinc-100 hover:bg-zinc-700"
          >
            Copy list
          </button>
        </div>
        <button
          onClick={clearAll}
          className="mt-1.5 w-full rounded-lg py-1.5 text-xs text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300"
        >
          Clear kitchen
        </button>
      </section>
    </div>
  );
}
