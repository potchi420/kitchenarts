import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import KitchenCanvas from "../components/three/KitchenCanvas";
import CatalogPanel from "../components/builder/CatalogPanel";
import InspectorPanel from "../components/builder/InspectorPanel";
import { findCollisions, useKitchenStore } from "../store/useKitchenStore";

export default function Builder() {
  const items = useKitchenStore((s) => s.items);
  const room = useKitchenStore((s) => s.room);
  const topView = useKitchenStore((s) => s.topView);
  const setTopView = useKitchenStore((s) => s.setTopView);
  const removeItem = useKitchenStore((s) => s.removeItem);
  const glRef = useRef(null);

  const colliding = useMemo(() => findCollisions(items), [items]);

  const exportPNG = () => {
    const gl = glRef.current;
    if (!gl) return;
    gl.render?.(gl.scene, gl.camera);
    const url = gl.domElement.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `kitchenarts-${room.w}x${room.d}m.png`;
    a.click();
  };

  // keyboard: arrows nudge? delete removes. minimal: Delete/Backspace.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT") return;
      const s = useKitchenStore.getState();
      if ((e.key === "Delete" || e.key === "Backspace") && s.selectedId) {
        removeItem(s.selectedId);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [removeItem]);

  return (
    <div className="flex h-screen flex-col bg-zinc-950">
      {/* top bar */}
      <header className="flex items-center gap-3 border-b border-zinc-800 bg-zinc-950/95 px-3 py-2.5 sm:px-4">
        <Link
          to="/"
          className="rounded-lg bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700"
        >
          ← Home
        </Link>
        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold text-zinc-100">
            Kitchen planner
          </h1>
          <p className="truncate text-[11px] text-zinc-500">
            {items.length} units · {room.w.toFixed(1)} × {room.d.toFixed(1)} m
            {colliding.size > 0 && (
              <span className="text-red-400"> · {colliding.size} overlapping</span>
            )}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setTopView(!topView)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              topView
                ? "bg-amber-500 text-zinc-950"
                : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
            }`}
          >
            {topView ? "3D view" : "Top view"}
          </button>
          <button
            onClick={exportPNG}
            className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
          >
            Export PNG
          </button>
        </div>
      </header>

      {/* main */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* catalog */}
        <aside className="nice-scroll h-56 shrink-0 overflow-y-auto border-b border-zinc-800 bg-zinc-950 lg:h-auto lg:w-72 lg:border-b-0 lg:border-r">
          <CatalogPanel />
        </aside>

        {/* viewport */}
        <main className="relative min-h-[420px] flex-1 bg-[#0a0a0c]">
          <KitchenCanvas glRef={glRef} colliding={colliding} />
          {/* hint bar */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 w-max max-w-[92%] -translate-x-1/2 rounded-full border border-zinc-800 bg-zinc-950/85 px-4 py-1.5 text-[11px] text-zinc-400 backdrop-blur">
            Drag units to move · click to select · scroll to zoom · right-drag to orbit
          </div>
          {items.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950/90 px-6 py-5 text-center backdrop-blur">
                <p className="text-sm font-semibold text-zinc-100">Empty floor</p>
                <p className="mt-1 max-w-60 text-xs leading-relaxed text-zinc-400">
                  Add a freezer, range, or work table from the catalog to start the layout.
                </p>
              </div>
            </div>
          )}
        </main>

        {/* inspector */}
        <aside className="h-72 shrink-0 overflow-hidden border-t border-zinc-800 bg-zinc-950 lg:h-auto lg:w-80 lg:border-l lg:border-t-0">
          <InspectorPanel colliding={colliding} onExport={exportPNG} />
        </aside>
      </div>
    </div>
  );
}
