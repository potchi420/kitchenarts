import { create } from "zustand";
import { getEquipment } from "../data/equipment";

let seq = 1;
const uid = () => `item-${Date.now()}-${seq++}`;

const STORAGE_KEY = "kitchenarts-v1";

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.items)) return parsed;
    return null;
  } catch {
    return null;
  }
}

function clampToRoom(pos, dims, rotY, room) {
  // account for 90° rotation swapping footprint
  const rot = ((Math.round(rotY / (Math.PI / 2)) % 2) + 2) % 2 === 1;
  const fw = (rot ? dims[2] : dims[0]) / 2;
  const fd = (rot ? dims[0] : dims[2]) / 2;
  return [
    Math.min(room.w / 2 - fw, Math.max(-room.w / 2 + fw, pos[0])),
    0,
    Math.min(room.d / 2 - fd, Math.max(-room.d / 2 + fd, pos[2])),
  ];
}

export const useKitchenStore = create((set, get) => ({
  room: { w: 6, d: 6, h: 2.7 },
  items: [],
  selectedId: null,
  topView: false,

  setRoom: (patch) => {
    const room = { ...get().room, ...patch };
    room.w = Math.min(10, Math.max(3, room.w));
    room.d = Math.min(10, Math.max(3, room.d));
    // re-clamp existing items
    const { items } = get();
    const { getDims } = get();
    const next = items.map((it) => ({
      ...it,
      position: clampToRoom(it.position, getDims(it), it.rotation, room),
    }));
    set({ room, items: next });
    get().persist();
  },

  getDims: (item) => {
    // dynamic import avoided — dims stored on item at add time
    return item.dims;
  },

  addItem: (equip, at) => {
    const position = at ?? [
      (Math.random() - 0.5) * 1.2,
      0,
      (Math.random() - 0.5) * 1.2,
    ];
    const item = {
      uid: uid(),
      type: equip.id,
      name: equip.name,
      dims: equip.dims,
      price: equip.price,
      position: clampToRoom(position, equip.dims, 0, get().room),
      rotation: 0,
    };
    set((s) => ({ items: [...s.items, item], selectedId: item.uid }));
    get().persist();
    return item;
  },

  moveItem: (uid, pos) => {
    const { items, room, getDims } = get();
    const next = items.map((it) =>
      it.uid === uid
        ? { ...it, position: clampToRoom(pos, getDims(it), it.rotation, room) }
        : it
    );
    set({ items: next });
  },

  commitMove: () => get().persist(),

  rotateItem: (uid, delta) => {
    const { items, room, getDims } = get();
    const next = items.map((it) => {
      if (it.uid !== uid) return it;
      const rotation = it.rotation + delta;
      return {
        ...it,
        rotation,
        position: clampToRoom(it.position, getDims(it), rotation, room),
      };
    });
    set({ items: next });
    get().persist();
  },

  setRotation: (uid, rotation) => {
    const { items, room, getDims } = get();
    const next = items.map((it) =>
      it.uid === uid
        ? {
            ...it,
            rotation,
            position: clampToRoom(it.position, getDims(it), rotation, room),
          }
        : it
    );
    set({ items: next });
    get().persist();
  },

  nudgeItem: (uid, dx, dz) => {
    const it = get().items.find((i) => i.uid === uid);
    if (!it) return;
    get().moveItem(uid, [it.position[0] + dx, 0, it.position[2] + dz]);
    get().persist();
  },

  duplicateItem: (uid) => {
    const it = get().items.find((i) => i.uid === uid);
    if (!it) return;
    const copy = {
      ...it,
      uid: uid(),
      position: clampToRoom(
        [it.position[0] + 0.5, 0, it.position[2] + 0.5],
        it.dims,
        it.rotation,
        get().room
      ),
    };
    set((s) => ({ items: [...s.items, copy], selectedId: copy.uid }));
    get().persist();
  },

  removeItem: (uid) => {
    set((s) => {
      const items = s.items.filter((i) => i.uid !== uid);
      return {
        items,
        selectedId: s.selectedId === uid ? null : s.selectedId,
      };
    });
    get().persist();
  },

  clearAll: () => {
    set({ items: [], selectedId: null });
    get().persist();
  },

  select: (uid) => set({ selectedId: uid }),
  setTopView: (v) => set({ topView: v }),

  persist: () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ room: get().room, items: get().items })
      );
    } catch {
      /* ignore */
    }
  },

  hydrate: () => {
    const saved = loadInitial();
    if (saved) {
      set({
        room: { w: 6, d: 6, h: 2.7, ...saved.room },
        items: saved.items,
        selectedId: null,
      });
    } else {
      // starter demo layout so first open is not empty
      const starter = [
        { type: "freezer", position: [-2.1, 0, -2.2], rotation: 0 },
        { type: "hood", position: [0.4, 0, -2.35], rotation: 0 },
        { type: "range", position: [0.4, 0, -2.2], rotation: 0 },
        { type: "work-table", position: [1.9, 0, 0.6], rotation: Math.PI / 2 },
        { type: "sink-table", position: [-2.15, 0, 0.8], rotation: Math.PI / 2 },
      ];
      const items = starter.map((s) => {
        const e = getEquipment(s.type);
        return {
          uid: uid(),
          type: s.type,
          name: e.name,
          dims: e.dims,
          price: e.price,
          position: s.position,
          rotation: s.rotation,
        };
      });
      set({ items });
    }
  },
}));

// collision helper (AABB on floor, rotation-aware 90° steps)
export function findCollisions(items) {
  const box = (it) => {
    const rot90 =
      ((Math.round(it.rotation / (Math.PI / 2)) % 2) + 2) % 2 === 1;
    const w = rot90 ? it.dims[2] : it.dims[0];
    const d = rot90 ? it.dims[0] : it.dims[2];
    return {
      minX: it.position[0] - w / 2,
      maxX: it.position[0] + w / 2,
      minZ: it.position[2] - d / 2,
      maxZ: it.position[2] + d / 2,
    };
  };
  const bad = new Set();
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = box(items[i]);
      const b = box(items[j]);
      const overlap =
        a.minX < b.maxX - 0.02 &&
        a.maxX > b.minX + 0.02 &&
        a.minZ < b.maxZ - 0.02 &&
        a.maxZ > b.minZ + 0.02;
      if (overlap) {
        bad.add(items[i].uid);
        bad.add(items[j].uid);
      }
    }
  }
  return bad;
}
