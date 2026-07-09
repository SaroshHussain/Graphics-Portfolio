import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Points, PointMaterial } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null)

  const items = useMemo(
    () => [
      { position: [-2.5, 1.4, -1.2] as [number, number, number], color: '#22d3ee', scale: 1.1 },
      { position: [2.8, -1.2, -2] as [number, number, number], color: '#38bdf8', scale: 1.4 },
      { position: [0.3, 2.3, -2.8] as [number, number, number], color: '#2dd4bf', scale: 0.85 },
      { position: [-3.2, -1.8, -3.3] as [number, number, number], color: '#6366f1', scale: 1.2 },
    ],
    [],
  )

  useFrame(({ pointer }, delta) => {
    if (!groupRef.current) {
      return
    }

    const targetX = pointer.y * 0.2
    const targetY = pointer.x * 0.25

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      2.2 * delta,
    )
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      2.2 * delta,
    )
  })

  return (
    <group ref={groupRef}>
      {items.map((item, index) => (
        <Float
          key={item.color + index}
          speed={1.5 + index * 0.3}
          rotationIntensity={1.2}
          floatIntensity={1.6}
          position={item.position}
        >
          <mesh scale={item.scale}>
            <icosahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial
              color={item.color}
              roughness={0.15}
              metalness={0.45}
              emissive={item.color}
              emissiveIntensity={0.14}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function ParticleField() {
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(1000 * 3)

    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = THREE.MathUtils.randFloatSpread(22)
      arr[i + 1] = THREE.MathUtils.randFloatSpread(12)
      arr[i + 2] = THREE.MathUtils.randFloatSpread(20)
    }

    return arr
  }, [])

  return (
    <Points positions={particlePositions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#67e8f9"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.65}
      />
    </Points>
  )
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 5]} intensity={30} color="#38bdf8" />
      <pointLight position={[-4, -3, 2]} intensity={20} color="#14b8a6" />
      <FloatingGeometry />
      <ParticleField />
    </>
  )
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 52 }} dpr={[1, 2]} gl={{ antialias: true }}>
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  )
}
