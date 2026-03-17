import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import Globe from './Globe'
import ParticleField from './ParticleField'

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={0.5} color="#00AEFF" />
          <Globe />
          <ParticleField />
        </Suspense>
      </Canvas>
    </div>
  )
}
