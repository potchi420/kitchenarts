import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ModelForType } from "./EquipmentModel";
import { useKitchenStore } from "../../store/useKitchenStore";

function DraggableItem({ item, selected, colliding }) {
  const moveItem = useKitchenStore((s) => s.moveItem);
  const commitMove = useKitchenStore((s) => s.commitMove);
  const select = useKitchenStore((s) => s.select);
  const { controls } = useThree();
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const hit = useMemo(() => new THREE.Vector3(), []);

  const ringR = Math.max(item.dims[0], item.dims[2]) * 0.72 + 0.18;

  return (
    <group
      position={item.position}
      rotation={[0, item.rotation, 0]}
      onPointerDown={(e) => {
        e.stopPropagation();
        select(item.uid);
        setDragging(true);
        if (controls) controls.enabled = false;
        e.target.setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        e.stopPropagation();
        if (e.ray.intersectPlane(plane, hit)) {
          moveItem(item.uid, [hit.x, 0, hit.z]);
        }
      }}
      onPointerUp={(e) => {
        e.stopPropagation();
        setDragging(false);
        if (controls) controls.enabled = true;
        commitMove();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "grab";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <ModelForType type={item.type} />
      {/* footprint ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <ringGeometry args={[ringR - 0.035, ringR, 40]} />
        <meshBasicMaterial
          color={colliding ? "#ef4444" : selected || hovered ? "#f59e0b" : "#52525b"}
          transparent
          opacity={selected || colliding ? 0.95 : 0.45}
          toneMapped={false}
        />
      </mesh>
      {selected && (
        <Html position={[0, item.dims[1] + 0.35, 0]} center distanceFactor={8}>
          <div
            style={{
              background: "rgba(9,9,11,0.88)",
              border: colliding ? "1px solid #ef4444" : "1px solid #f59e0b",
              color: "#fafafa",
              fontSize: 11,
              padding: "3px 8px",
              borderRadius: 6,
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            {item.name}
            {colliding ? " · overlap" : ""}
          </div>
        </Html>
      )}
    </group>
  );
}

function Room({ room }) {
  const { w, d, h } = room;
  const gridSize = Math.max(w, d);
  const divisions = Math.round(gridSize * 2); // 0.5 m cells
  return (
    <group>
      {/* floor slab */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[w, 0.1, d]} />
        <meshStandardMaterial color="#17171b" roughness={0.92} metalness={0.08} />
      </mesh>
      {/* tile grid */}
      <gridHelper args={[gridSize, divisions, "#71717a", "#2e2e33"]} position={[0, 0.005, 0]} />
      {/* back + left walls */}
      <mesh position={[0, h / 2, -d / 2 - 0.05]} receiveShadow>
        <boxGeometry args={[w + 0.2, h, 0.1]} />
        <meshStandardMaterial color="#141417" roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh position={[-w / 2 - 0.05, h / 2, 0]} receiveShadow>
        <boxGeometry args={[0.1, h, d + 0.2]} />
        <meshStandardMaterial color="#101013" roughness={0.9} metalness={0.05} />
      </mesh>
      {/* steel splash strip on walls */}
      <mesh position={[0, 1.05, -d / 2 + 0.005]}>
        <boxGeometry args={[w, 0.5, 0.02]} />
        <meshStandardMaterial color="#8a929b" metalness={0.9} roughness={0.35} />
      </mesh>
      {/* floor edge trim */}
      <mesh position={[0, 0.01, d / 2]}>
        <boxGeometry args={[w, 0.02, 0.04]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.35} />
      </mesh>
      {/* corner post */}
      <mesh position={[-w / 2, h / 2, -d / 2]}>
        <boxGeometry args={[0.12, h, 0.12]} />
        <meshStandardMaterial color="#27272a" metalness={0.7} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Rig({ topView }) {
  const controlsRef = useRef();
  const { camera } = useThree();
  useEffect(() => {
    if (topView) {
      camera.position.set(0.01, 13, 0.01);
    } else {
      camera.position.set(6.2, 5, 7.2);
    }
  }, [topView, camera]);
  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={[0, 0.5, 0]}
      maxPolarAngle={topView ? 0.05 : Math.PI / 2 - 0.06}
      minDistance={2.5}
      maxDistance={20}
      enableDamping
      dampingFactor={0.08}
    />
  );
}

export default function KitchenCanvas({ glRef, colliding }) {
  const room = useKitchenStore((s) => s.room);
  const items = useKitchenStore((s) => s.items);
  const selectedId = useKitchenStore((s) => s.selectedId);
  const topView = useKitchenStore((s) => s.topView);
  const select = useKitchenStore((s) => s.select);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      camera={{ position: [6.2, 5, 7.2], fov: 42 }}
      onCreated={({ gl }) => {
        if (glRef) glRef.current = gl;
      }}
      onPointerMissed={() => select(null)}
      style={{ background: "#0a0a0c" }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[5, 8, 4]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <directionalLight position={[-4, 5, -3]} intensity={0.35} />
      <Room room={room} />
      {items.map((it) => (
        <DraggableItem
          key={it.uid}
          item={it}
          selected={it.uid === selectedId}
          colliding={colliding?.has(it.uid)}
        />
      ))}
      <ContactShadows position={[0, 0.01, 0]} opacity={0.55} scale={16} blur={2.2} far={4} />
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer form="circle" intensity={5} position={[0, 5, -9]} scale={2} />
          <Lightformer intensity={2} position={[-5, 1, -1]} scale={[20, 1, 1]} />
          <Lightformer intensity={2} position={[5, 1, 1]} scale={[20, 1, 1]} />
          <Lightformer color="#f59e0b" intensity={0.8} position={[0, 4, 5]} scale={[6, 1, 1]} />
        </group>
      </Environment>
      <Rig topView={topView} />
    </Canvas>
  );
}
