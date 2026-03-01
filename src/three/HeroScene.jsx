import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, ContactShadows, PresentationControls } from '@react-three/drei'
import AbstractDevice from './AbstractDevice'

export default function HeroScene() {
    return (
        <div className="w-full h-full absolute inset-0 -z-10 pointer-events-none md:pointer-events-auto">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
                <color attach="background" args={['#F9FAFB']} />

                <ambientLight intensity={0.7} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={0.5} />

                <Suspense fallback={null}>
                    <Environment preset="city" />
                    <PresentationControls
                        global
                        config={{ mass: 2, tension: 500 }}
                        snap={{ mass: 4, tension: 1500 }}
                        rotation={[0, 0, 0]}
                        polar={[-Math.PI / 3, Math.PI / 3]}
                        azimuth={[-Math.PI / 1.4, Math.PI / 2]}
                    >
                        <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
                            <AbstractDevice position={[2, 0, 0]} />
                        </Float>
                    </PresentationControls>
                    <ContactShadows position={[2, -3.5, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#a1a1aa" />
                </Suspense>
            </Canvas>
        </div>
    )
}
