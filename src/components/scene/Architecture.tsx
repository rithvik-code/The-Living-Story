import { useMemo } from 'react'
import * as THREE from 'three'

interface ArchitectureProps {
  shadows: boolean
}

const STONE = '#4a4138'
const STONE_DARK = '#2b2620'
const FLOOR = '#221d19'

/**
 * Monumental sandstone architecture: a threshold of columns, a heavy
 * architrave, stepped approach, and a void behind. Deliberately sparse —
 * the eye should read silhouette and light, not decoration.
 */
export function Architecture({ shadows }: ArchitectureProps) {
  const columnXs = useMemo(() => [-5.4, -2.7, 2.7, 5.4], [])
  const columnZs = useMemo(() => [-1.4, -5.6], [])

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]} receiveShadow={shadows}>
        <planeGeometry args={[70, 70]} />
        <meshStandardMaterial color={FLOOR} roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Stepped approach */}
      {[0, 1, 2].map((step) => (
        <mesh
          key={step}
          position={[0, 0.09 - step * 0.09, 2.6 + step * 1.15]}
          castShadow={shadows}
          receiveShadow={shadows}
        >
          <boxGeometry args={[11 - step * 0.9, 0.18, 1.2]} />
          <meshStandardMaterial color={STONE_DARK} roughness={0.95} metalness={0.04} />
        </mesh>
      ))}

      {/* Altar platform */}
      <mesh position={[0, 0.3, -0.4]} receiveShadow={shadows} castShadow={shadows}>
        <boxGeometry args={[9.4, 0.6, 5.6]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.9} metalness={0.06} />
      </mesh>

      {/* Columns */}
      {columnZs.map((z, row) =>
        columnXs.map((x) => (
          <group key={`${row}-${x}`} position={[x, 0.6, z]}>
            <mesh position={[0, 0.18, 0]} castShadow={shadows} receiveShadow={shadows}>
              <boxGeometry args={[1.05, 0.36, 1.05]} />
              <meshStandardMaterial color={STONE} roughness={0.94} />
            </mesh>

            <mesh position={[0, 3.6, 0]} castShadow={shadows} receiveShadow={shadows}>
              <cylinderGeometry args={[0.3, 0.36, 6.6, 24, 1, true]} />
              <meshStandardMaterial
                color={STONE}
                roughness={0.88}
                metalness={0.04}
                side={THREE.DoubleSide}
              />
            </mesh>

            <mesh position={[0, 7.05, 0]} castShadow={shadows}>
              <boxGeometry args={[0.95, 0.34, 0.95]} />
              <meshStandardMaterial color={STONE} roughness={0.9} />
            </mesh>
          </group>
        )),
      )}

      {/* Architrave */}
      <mesh position={[0, 7.55, -3.5]} castShadow={shadows} receiveShadow={shadows}>
        <boxGeometry args={[12.6, 0.62, 5.4]} />
        <meshStandardMaterial color={STONE} roughness={0.9} metalness={0.03} />
      </mesh>

      {/* Cornice row */}
      <mesh position={[0, 8.05, -3.5]} castShadow={shadows}>
        <boxGeometry args={[13.2, 0.28, 6]} />
        <meshStandardMaterial color="#574c3f" roughness={0.85} />
      </mesh>

      {/* Side walls, angled inward for deep perspective */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 8.6, 4.2, -8]}
          rotation={[0, side * 0.34, 0]}
          receiveShadow={shadows}
        >
          <boxGeometry args={[0.7, 8.4, 16]} />
          <meshStandardMaterial color="#332c25" roughness={0.96} />
        </mesh>
      ))}

      {/* Back wall of the sanctuary */}
      <mesh position={[0, 4.5, -14]}>
        <planeGeometry args={[34, 18]} />
        <meshStandardMaterial color="#0b0a0d" roughness={1} />
      </mesh>

    </group>
  )
}
