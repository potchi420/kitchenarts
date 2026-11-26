import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import { useKitchenStore } from "./store/useKitchenStore";

const Builder = lazy(() => import("./pages/Builder"));

function Hydrate({ children }) {
  const hydrate = useKitchenStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
  }, [hydrate]);
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Hydrate>
        <Suspense
          fallback={
            <div className="flex h-screen items-center justify-center bg-zinc-950 text-sm text-zinc-400">
              Loading planner…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/builder" element={<Builder />} />
          </Routes>
        </Suspense>
      </Hydrate>
    </BrowserRouter>
  );
}
