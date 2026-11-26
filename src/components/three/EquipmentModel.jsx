// Procedural semi-realistic equipment. All units in meters, base at y=0.
export function Steel({ children, top, black, dark, ...props }) {
  return (
    <mesh castShadow receiveShadow {...props}>
      {children}
      <meshStandardMaterial
        color={top ? "#d2d6db" : black ? "#17181c" : dark ? "#2a2c31" : "#9aa0a8"}
        metalness={top ? 0.95 : 0.85}
        roughness={top ? 0.26 : black ? 0.5 : 0.38}
      />
    </mesh>
  );
}

export function WorkTableModel() {
  const legs = [
    [-0.82, 0.43, -0.3],
    [0.82, 0.43, -0.3],
    [-0.82, 0.43, 0.3],
    [0.82, 0.43, 0.3],
  ];
  return (
    <group>
      <Steel top position={[0, 0.875, 0]}>
        <boxGeometry args={[1.8, 0.05, 0.75]} />
      </Steel>
      <Steel position={[0, 0.25, 0]}>
        <boxGeometry args={[1.66, 0.04, 0.61]} />
      </Steel>
      {legs.map((p, i) => (
        <Steel key={i} position={p}>
          <cylinderGeometry args={[0.025, 0.025, 0.85, 12]} />
        </Steel>
      ))}
    </group>
  );
}

export function SinkTableModel() {
  return (
    <group>
      <Steel top position={[0, 0.875, 0]}>
        <boxGeometry args={[1.5, 0.05, 0.75]} />
      </Steel>
      {/* basin */}
      <mesh position={[-0.25, 0.83, 0]} receiveShadow>
        <boxGeometry args={[0.6, 0.22, 0.5]} />
        <meshStandardMaterial color="#3a3d43" metalness={0.8} roughness={0.4} />
      </mesh>
      {/* splashback */}
      <Steel position={[0, 1.0, -0.345]}>
        <boxGeometry args={[1.5, 0.2, 0.03]} />
      </Steel>
      {/* faucet */}
      <Steel position={[ -0.25, 1.05, -0.28]}>
        <cylinderGeometry args={[0.02, 0.02, 0.28, 10]} />
      </Steel>
      <Steel position={[-0.25, 1.18, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 0.22, 10]} />
      </Steel>
      <Steel position={[0, 0.25, 0]}>
        <boxGeometry args={[1.36, 0.04, 0.61]} />
      </Steel>
      {[
        [-0.67, 0.43, -0.3],
        [0.67, 0.43, -0.3],
        [-0.67, 0.43, 0.3],
        [0.67, 0.43, 0.3],
      ].map((p, i) => (
        <Steel key={i} position={p}>
          <cylinderGeometry args={[0.025, 0.025, 0.85, 12]} />
        </Steel>
      ))}
    </group>
  );
}

export function FreezerModel() {
  return (
    <group>
      {/* carcass */}
      <Steel position={[0, 1.0, 0]}>
        <boxGeometry args={[1.4, 1.9, 0.78]} />
      </Steel>
      {/* doors */}
      <Steel top position={[-0.345, 1.05, 0.4]}>
        <boxGeometry args={[0.66, 1.7, 0.03]} />
      </Steel>
      <Steel top position={[0.345, 1.05, 0.4]}>
        <boxGeometry args={[0.66, 1.7, 0.03]} />
      </Steel>
      {/* handles */}
      {[-0.08, 0.08].map((x, i) => (
        <Steel key={i} black position={[x, 1.05, 0.44]}>
          <boxGeometry args={[0.03, 0.7, 0.03]} />
        </Steel>
      ))}
      {/* kick + grill */}
      <Steel black position={[0, 0.06, 0.36]}>
        <boxGeometry args={[1.3, 0.1, 0.05]} />
      </Steel>
      {/* display */}
      <mesh position={[0.45, 1.82, 0.415]}>
        <boxGeometry args={[0.22, 0.08, 0.01]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.7} />
      </mesh>
      {/* top */}
      <Steel dark position={[0, 1.97, 0]}>
        <boxGeometry args={[1.42, 0.05, 0.8]} />
      </Steel>
    </group>
  );
}

function Burner({ x, z }) {
  return (
    <group position={[x, 0.9, z]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.03, 20]} />
        <meshStandardMaterial color="#101114" metalness={0.4} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.07, 0.012, 8, 24]} />
        <meshStandardMaterial color="#1d4ed8" emissive="#2563eb" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, 0.045, 0]}>
        <boxGeometry args={[0.3, 0.015, 0.05]} />
        <meshStandardMaterial color="#26272c" metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.045, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[0.3, 0.015, 0.05]} />
        <meshStandardMaterial color="#26272c" metalness={0.6} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function RangeModel() {
  return (
    <group>
      <Steel black position={[0, 0.45, 0]}>
        <boxGeometry args={[0.9, 0.82, 0.88]} />
      </Steel>
      <Steel top position={[0, 0.885, 0]}>
        <boxGeometry args={[0.92, 0.05, 0.9]} />
      </Steel>
      <Burner x={-0.22} z={-0.2} />
      <Burner x={0.22} z={-0.2} />
      <Burner x={-0.22} z={0.22} />
      <Burner x={0.22} z={0.22} />
      {/* oven door */}
      <Steel dark position={[0, 0.42, 0.445]}>
        <boxGeometry args={[0.74, 0.5, 0.02]} />
      </Steel>
      <mesh position={[0, 0.42, 0.458]}>
        <boxGeometry args={[0.5, 0.22, 0.01]} />
        <meshStandardMaterial color="#0b0c0e" metalness={0.2} roughness={0.15} />
      </mesh>
      <Steel position={[0, 0.72, 0.46]}>
        <cylinderGeometry args={[0.018, 0.018, 0.7, 10]} />
      </Steel>
      {/* knobs */}
      {[-0.3, -0.1, 0.1, 0.3].map((x, i) => (
        <mesh key={i} position={[x, 0.78, 0.445]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.03, 12]} />
          <meshStandardMaterial color="#d2d6db" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
      {/* backguard */}
      <Steel black position={[0, 1.0, -0.42]}>
        <boxGeometry args={[0.9, 0.2, 0.04]} />
      </Steel>
    </group>
  );
}

export function OvenModel() {
  return (
    <group>
      {/* stand */}
      <Steel black position={[0, 0.35, 0]}>
        <boxGeometry args={[0.86, 0.7, 0.8]} />
      </Steel>
      {/* cavity */}
      <Steel position={[0, 1.1, 0]}>
        <boxGeometry args={[0.9, 0.8, 0.85]} />
      </Steel>
      {/* glass door */}
      <mesh position={[0, 1.08, 0.43]}>
        <boxGeometry args={[0.7, 0.5, 0.02]} />
        <meshStandardMaterial color="#0b0c0e" metalness={0.3} roughness={0.12} />
      </mesh>
      <Steel position={[0, 1.42, 0.44]}>
        <cylinderGeometry args={[0.02, 0.02, 0.74, 10]} />
      </Steel>
      {/* control band */}
      <Steel dark position={[0, 1.52, 0.41]}>
        <boxGeometry args={[0.86, 0.1, 0.04]} />
      </Steel>
      <mesh position={[-0.2, 1.52, 0.435]}>
        <boxGeometry args={[0.12, 0.05, 0.01]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

export function HoodModel() {
  return (
    <group>
      {/* posts */}
      {[
        [-0.85, 1.2, -0.4],
        [0.85, 1.2, -0.4],
        [-0.85, 1.2, 0.4],
        [0.85, 1.2, 0.4],
      ].map((p, i) => (
        <Steel key={i} position={p}>
          <boxGeometry args={[0.05, 2.4, 0.05]} />
        </Steel>
      ))}
      {/* canopy lower rim */}
      <Steel position={[0, 1.95, 0]}>
        <boxGeometry args={[1.8, 0.12, 0.9]} />
      </Steel>
      {/* tapered canopy */}
      <mesh position={[0, 2.2, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.28, 1, 0.64]} castShadow>
        <cylinderGeometry args={[0.28, 1.02, 0.42, 4, 1]} />
        <meshStandardMaterial color="#9aa0a8" metalness={0.9} roughness={0.35} />
      </mesh>
      {/* duct */}
      <Steel position={[0, 2.55, 0]}>
        <boxGeometry args={[0.4, 0.35, 0.4]} />
      </Steel>
      {/* baffle filters under */}
      {[ -0.5, -0.17, 0.17, 0.5].map((x, i) => (
        <Steel key={i} dark position={[x, 1.88, 0]}>
          <boxGeometry args={[0.28, 0.03, 0.7]} />
        </Steel>
      ))}
    </group>
  );
}

export function RackModel() {
  const posts = [
    [-0.57, 0.9, -0.22],
    [0.57, 0.9, -0.22],
    [-0.57, 0.9, 0.22],
    [0.57, 0.9, 0.22],
  ];
  return (
    <group>
      {posts.map((p, i) => (
        <Steel key={i} position={p}>
          <cylinderGeometry args={[0.02, 0.02, 1.8, 10]} />
        </Steel>
      ))}
      {[0.3, 0.75, 1.2, 1.65].map((y, i) => (
        <Steel key={i} top position={[0, y, 0]}>
          <boxGeometry args={[1.2, 0.035, 0.5]} />
        </Steel>
      ))}
    </group>
  );
}

export function PrepCounterModel() {
  return (
    <group>
      {/* fridge base */}
      <Steel position={[0, 0.42, 0]}>
        <boxGeometry args={[1.5, 0.78, 0.78]} />
      </Steel>
      {/* doors */}
      <Steel top position={[-0.37, 0.42, 0.4]}>
        <boxGeometry args={[0.7, 0.62, 0.02]} />
      </Steel>
      <Steel top position={[0.37, 0.42, 0.4]}>
        <boxGeometry args={[0.7, 0.62, 0.02]} />
      </Steel>
      {/* top */}
      <Steel top position={[0, 0.85, 0]}>
        <boxGeometry args={[1.54, 0.05, 0.82]} />
      </Steel>
      {/* pan rail */}
      <Steel position={[0, 0.98, -0.2]}>
        <boxGeometry args={[1.4, 0.18, 0.35]} />
      </Steel>
      {[-0.45, -0.15, 0.15, 0.45].map((x, i) => (
        <Steel key={i} black position={[x, 1.06, -0.2]}>
          <boxGeometry args={[0.24, 0.04, 0.29]} />
        </Steel>
      ))}
      {/* cutting board */}
      <mesh position={[0, 0.885, 0.28]} receiveShadow>
        <boxGeometry args={[1.3, 0.025, 0.22]} />
        <meshStandardMaterial color="#e7e5e4" roughness={0.8} metalness={0} />
      </mesh>
    </group>
  );
}

export function ModelForType({ type }) {
  switch (type) {
    case "work-table":
      return <WorkTableModel />;
    case "sink-table":
      return <SinkTableModel />;
    case "freezer":
      return <FreezerModel />;
    case "range":
      return <RangeModel />;
    case "oven":
      return <OvenModel />;
    case "hood":
      return <HoodModel />;
    case "rack":
      return <RackModel />;
    case "prep-counter":
      return <PrepCounterModel />;
    default:
      return <WorkTableModel />;
  }
}
