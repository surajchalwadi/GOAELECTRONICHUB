import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'

export default function AbstractDevice(props) {
    const meshRef = useRef()

    useFrame((state, delta) => {
        meshRef.current.rotation.y += delta * 0.15
        meshRef.current.rotation.x = THREE.MathUtils.lerp(
            meshRef.current.rotation.x,
            (state.pointer.y * Math.PI) / 10,
            0.05
        )
        meshRef.current.rotation.z = THREE.MathUtils.lerp(
            meshRef.current.rotation.z,
            -(state.pointer.x * Math.PI) / 10,
            0.05
        )
    })

    return (
        <group {...props}>
            <RoundedBox ref={meshRef} args={[2.5, 4.5, 0.2]} radius={0.15} smoothness={4} castShadow>
                <MeshTransmissionMaterial
                    backside
                    samples={4}
                    thickness={1.5}
                    chromaticAberration={0.03}
                    anisotropy={0.3}
                    distortion={0.2}
                    distortionScale={0.5}
                    temporalDistortion={0.1}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                    roughness={0.1}
                    color="#f3f4f6"
                    transmission={0.9}
                />

                {/* Inner screen simulation */}
                <mesh position={[0, 0, 0.01]}>
                    <planeGeometry args={[2.3, 4.3]} />
                    <meshPhysicalMaterial color="#ffffff" roughness={0.4} metalness={0.1} />
                </mesh>
            </RoundedBox>
        </group>
    )
}
