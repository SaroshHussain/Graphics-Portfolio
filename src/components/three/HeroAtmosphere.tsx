import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshTransmissionMaterial, Points, PointMaterial } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

function GlassSculptures() {
  const group = useRef<THREE.Group>(null)

  useFrame(({ pointer }, delta) => {
    if (!group.current) {
      return
    }

    const targetY = pointer.x * 0.35
    const targetX = pointer.y * 0.25

    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 1.4 * delta)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 1.4 * delta)
  })

  return (
    <group ref={group}>
      <Float speed={1.2} floatIntensity={1.4} rotationIntensity={0.8} position={[-2.4, 1.3, -1.2]}>
        <mesh>
          <icosahedronGeometry args={[0.8, 1]} />
          <MeshTransmissionMaterial
            thickness={0.55}
            roughness={0.08}
            transmission={1}
            ior={1.22}
            chromaticAberration={0.12}
            color="#7c3aed"
            distortion={0.1}
          />
        </mesh>
      </Float>

      <Float speed={1.8} floatIntensity={1.8} rotationIntensity={1} position={[2.6, -1, -2]}>
        <mesh>
          <torusKnotGeometry args={[0.62, 0.18, 120, 16]} />
          <MeshTransmissionMaterial
            thickness={0.45}
            roughness={0.12}
            transmission={1}
            ior={1.28}
            chromaticAberration={0.1}
            color="#38bdf8"
            distortion={0.15}
          />
        </mesh>
      </Float>

      <Float speed={1.4} floatIntensity={1.3} rotationIntensity={0.6} position={[0.2, 1.9, -2.4]}>
        <mesh>
          <octahedronGeometry args={[0.58, 0]} />
          <meshStandardMaterial color="#4f46e5" roughness={0.22} metalness={0.55} emissive="#4f46e5" emissiveIntensity={0.2} />
        </mesh>
      </Float>
    </group>
  )
}

function AmbientParticles() {
  const points = useMemo(() => {
    const arr = new Float32Array(1200 * 3)

    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = THREE.MathUtils.randFloatSpread(30)
      arr[i + 1] = THREE.MathUtils.randFloatSpread(16)
      arr[i + 2] = THREE.MathUtils.randFloatSpread(24)
    }

    return arr
  }, [])

  return (
    <Points positions={points} stride={3} frustumCulled>
      <PointMaterial color="#c4b5fd" size={0.02} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </Points>
  )
}

function Content() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight intensity={1.2} position={[2, 3, 5]} color="#a5b4fc" />
      <pointLight intensity={25} position={[-4, 1, 2]} color="#7c3aed" />
      <pointLight intensity={28} position={[4, -2, 3]} color="#38bdf8" />
      <Environment preset="city" />
      <GlassSculptures />
      <AmbientParticles />
    </>
  )
}

export function HeroAtmosphere() {
  return (
    <Canvas dpr={[1, 1.7]} camera={{ position: [0, 0, 8], fov: 52 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <Suspense fallback={null}>
        <Content />
      </Suspense>
    </Canvas>
  )
}
