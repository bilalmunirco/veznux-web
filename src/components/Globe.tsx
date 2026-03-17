import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Globe() {
  const globeRef = useRef<THREE.Group>(null)
  const nodesRef = useRef<THREE.InstancedMesh>(null)
  const linesRef = useRef<THREE.LineSegments>(null)
  
  const nodeCount = 80
  const dummy = useMemo(() => new THREE.Object3D(), [])
  
  const nodeData = useMemo(() => {
    const data = []
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / nodeCount)
      const theta = Math.sqrt(nodeCount * Math.PI) * phi
      const radius = 2.2 + Math.random() * 0.3
      data.push({
        position: new THREE.Vector3(
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        ),
        scale: 0.03 + Math.random() * 0.05,
        speed: 0.5 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2
      })
    }
    return data
  }, [])

  const linePositions = useMemo(() => {
    const positions: number[] = []
    for (let i = 0; i < nodeData.length; i++) {
      for (let j = i + 1; j < nodeData.length; j++) {
        if (nodeData[i].position.distanceTo(nodeData[j].position) < 2) {
          positions.push(
            nodeData[i].position.x, nodeData[i].position.y, nodeData[i].position.z,
            nodeData[j].position.x, nodeData[j].position.y, nodeData[j].position.z
          )
        }
      }
    }
    return new Float32Array(positions)
  }, [nodeData])

  // Orbiting boxes
  const boxCount = 12
  const boxRef = useRef<THREE.InstancedMesh>(null)
  const boxData = useMemo(() => {
    return Array.from({ length: boxCount }, (_, i) => ({
      angle: (i / boxCount) * Math.PI * 2,
      radius: 3.2 + Math.random() * 0.8,
      speed: 0.15 + Math.random() * 0.2,
      yOffset: (Math.random() - 0.5) * 2,
      scale: 0.08 + Math.random() * 0.1,
      tilt: Math.random() * 0.5
    }))
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.08
      globeRef.current.rotation.x = Math.sin(t * 0.05) * 0.1
    }

    if (nodesRef.current) {
      nodeData.forEach((node, i) => {
        const s = node.scale * (1 + Math.sin(t * node.speed + node.phase) * 0.5)
        dummy.position.copy(node.position)
        dummy.scale.setScalar(s)
        dummy.updateMatrix()
        nodesRef.current!.setMatrixAt(i, dummy.matrix)
      })
      nodesRef.current.instanceMatrix.needsUpdate = true
    }

    if (boxRef.current) {
      boxData.forEach((box, i) => {
        const angle = box.angle + t * box.speed
        dummy.position.set(
          Math.cos(angle) * box.radius,
          box.yOffset + Math.sin(t * 0.5 + i) * 0.3,
          Math.sin(angle) * box.radius
        )
        dummy.rotation.set(t * 0.5 + i, t * 0.3 + i, box.tilt)
        dummy.scale.setScalar(box.scale)
        dummy.updateMatrix()
        boxRef.current!.setMatrixAt(i, dummy.matrix)
      })
      boxRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group ref={globeRef}>
      {/* Wireframe sphere */}
      <mesh>
        <sphereGeometry args={[2.1, 32, 32]} />
        <meshBasicMaterial
          color="#00AEFF"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>
      
      {/* Inner glow sphere */}
      <mesh>
        <sphereGeometry args={[2.0, 32, 32]} />
        <meshBasicMaterial
          color="#00AEFF"
          transparent
          opacity={0.03}
        />
      </mesh>

      {/* Data nodes */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, nodeCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#00AEFF" toneMapped={false} />
      </instancedMesh>

      {/* Connection lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#D4A843" transparent opacity={0.12} />
      </lineSegments>

      {/* Orbiting product boxes */}
      <instancedMesh ref={boxRef} args={[undefined, undefined, boxCount]}>
        <boxGeometry args={[1, 1.2, 0.8]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.6} wireframe />
      </instancedMesh>

      {/* Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.0, 3.05, 64]} />
        <meshBasicMaterial color="#00AEFF" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.5, 0]}>
        <ringGeometry args={[3.5, 3.53, 64]} />
        <meshBasicMaterial color="#D4A843" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
