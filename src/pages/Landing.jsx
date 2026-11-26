import { Link } from "react-router-dom";
import { EQUIPMENT, formatPrice } from "../data/equipment";

const DOT = {
  Prep: "#38bdf8",
  Cooking: "#f59e0b",
  Cold: "#22d3ee",
  Storage: "#a1a1aa",
  Ventilation: "#a3a380",
};

function Nav() {
  return (
    <nav className="border-b border-zinc-800/80">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-sm font-bold text-zinc-950">
            K
          </span>
          <span className="text-sm font-semibold tracking-wide text-zinc-100">
            KitchenArts
          </span>
        </Link>
        <div className="ml-6 hidden items-center gap-5 text-[13px] text-zinc-400 sm:flex">
          <a href="#equipment" className="hover:text-zinc-100">Equipment</a>
          <a href="#workflow" className="hover:text-zinc-100">Workflow</a>
          <a href="#specs" className="hover:text-zinc-100">Room specs</a>
        </div>
        <Link
          to="/builder"
          className="ml-auto rounded-lg bg-amber-500 px-4 py-2 text-[13px] font-semibold text-zinc-950 hover:bg-amber-400"
        >
          Open planner
        </Link>
      </div>
    </nav>
  );
}

function HeroVisual() {
  // CSS floor-plan mock: avoids heavy 3D on landing, keeps load fast
  return (
    <div className="steel-card rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
          Sample layout · 6 × 6 m
        </p>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
          5 units
        </span>
      </div>
      <div
        className="mt-3 grid grid-cols-6 grid-rows-6 gap-1 overflow-hidden rounded-xl border border-zinc-800 bg-[#0c0c0e] p-2"
        style={{ aspectRatio: "1/1" }}
      >
        {/* freezer top-left */}
        <div className="col-span-2 row-span-2 rounded-md border border-cyan-400/30 bg-cyan-400/10 p-1.5 text-[10px] font-medium text-cyan-200">
          Freezer
        </div>
        <div className="col-span-2 row-span-1 rounded-md border border-amber-400/30 bg-amber-400/10 p-1.5 text-[10px] font-medium text-amber-200">
          Hood + Range
        </div>
        <div className="col-span-2 row-span-2 rounded-md border border-zinc-700 bg-zinc-800/60" />
        <div className="col-span-2 row-span-2 rounded-md border border-zinc-700 bg-zinc-800/40" />
        <div className="col-span-2 row-span-2 rounded-md border border-sky-400/30 bg-sky-400/10 p-1.5 text-[10px] font-medium text-sky-200">
          Sink table
        </div>
        <div className="col-span-2 row-span-2 rounded-md border border-zinc-600 bg-zinc-200/10 p-1.5 text-[10px] font-medium text-zinc-200">
          Work table
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          ["8", "units modeled"],
          ["0.5 m", "planning grid"],
          ["PNG", "plan export"],
        ].map(([v, l]) => (
          <div key={l} className="steel-inset rounded-lg py-2">
            <p className="text-sm font-semibold text-zinc-100">{v}</p>
            <p className="text-[11px] text-zinc-500">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Nav />

      {/* hero */}
      <header className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:pt-20">
        <div>
          <p className="inline-block rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-medium tracking-wide text-zinc-300">
            Industrial kitchen equipment · 3D planner
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-50 sm:text-5xl">
            Plan the kitchen your menu needs.
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-zinc-400">
            Pick work tables, freezers, ranges, and hoods. Drop them into a
            6 × 6 m room, move them until the flow works, then export the plan
            with a parts list.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/builder"
              className="rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
            >
              Open 3D planner
            </Link>
            <a
              href="#equipment"
              className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-zinc-500"
            >
              Browse equipment
            </a>
          </div>
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-zinc-800 pt-5">
            {[
              ["304", "stainless tops"],
              ["−20 °C", "cold line"],
              ["3–10 m", "room range"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-lg font-semibold text-zinc-100">{v}</dt>
                <dd className="text-xs text-zinc-500">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroVisual />
      </header>

      {/* equipment */}
      <section id="equipment" className="border-t border-zinc-800/80 bg-[#0c0c0e]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
                Eight units that cover most kitchens
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-400">
                Every unit is modeled to real footprint and height. Prices are
                working estimates for planning.
              </p>
            </div>
            <Link to="/builder" className="text-sm font-medium text-amber-400 hover:text-amber-300">
              Try them in the planner →
            </Link>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {EQUIPMENT.map((e) => (
              <article key={e.id} className="steel-card rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ background: DOT[e.category] }}
                  />
                  <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">
                    {e.category}
                  </p>
                </div>
                <h3 className="mt-1.5 text-[15px] font-semibold text-zinc-100">{e.name}</h3>
                <p className="mt-0.5 text-[11px] tracking-wide text-zinc-500">{e.spec}</p>
                <p className="mt-2 min-h-10 text-[13px] leading-relaxed text-zinc-400">{e.desc}</p>
                <div className="mt-3 flex items-center justify-between border-t border-zinc-800 pt-3">
                  <span className="text-sm font-semibold text-zinc-100">{formatPrice(e.price)}</span>
                  <Link
                    to="/builder"
                    className="rounded-md bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-100 hover:bg-zinc-700"
                  >
                    Add in 3D
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* workflow */}
      <section id="workflow" className="border-t border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
            From empty room to order list in three passes
          </h2>
          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {[
              ["01 — Drop in the big boxes", "Freezer, range, and hood go against the walls first. They set the clearances everything else follows."],
              ["02 — Work the flow", "Drag tables between storage and cooking. Rotate, nudge in 10 cm steps, watch for overlap flags."],
              ["03 — Export and price", "Top view to PNG, parts list to clipboard. Bring both to your contractor or supplier."],
            ].map(([t, d]) => (
              <div key={t} className="steel-card rounded-xl p-5">
                <p className="text-[13px] font-semibold text-amber-400">{t}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* specs */}
      <section id="specs" className="border-t border-zinc-800/80 bg-[#0c0c0e]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">Room rules, stated plainly</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {[
                ["6 × 6 m default, 3–10 m adjustable", "Width and depth sliders resize the floor. Units clamp inside automatically."],
                ["0.5 m planning grid", "Tile lines match the grid so spacing reads at a glance."],
                ["Real footprints", "Each model uses its listed W × D × H. A 90° turn swaps width and depth."],
                ["Overlap flags", "Units that intersect get a red ring and a label. No silent collisions."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{t}</p>
                    <p className="mt-0.5 text-[13px] text-zinc-500">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="steel-card h-fit rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              What you take away
            </p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-zinc-300">
              <li className="flex justify-between border-b border-zinc-800 pb-2"><span>PNG of the plan</span><span className="text-zinc-500">top or 3D view</span></li>
              <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Parts list with quantities</span><span className="text-zinc-500">clipboard</span></li>
              <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Line total</span><span className="text-zinc-500">auto-sum</span></li>
              <li className="flex justify-between"><span>Saved layout</span><span className="text-zinc-500">this browser</span></li>
            </ul>
            <Link
              to="/builder"
              className="mt-4 block rounded-lg bg-amber-500 py-2.5 text-center text-sm font-semibold text-zinc-950 hover:bg-amber-400"
            >
              Start planning — free
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-6 sm:px-6">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-100 text-xs font-bold text-zinc-950">K</span>
          <p className="text-xs text-zinc-500">KitchenArts · Industrial kitchen planner · Layouts save in this browser</p>
          <Link to="/builder" className="ml-auto text-xs font-medium text-zinc-300 hover:text-amber-400">
            Open planner →
          </Link>
        </div>
      </footer>
    </div>
  );
}
