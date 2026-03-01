import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei'
import AbstractDevice from './AbstractDevice'

export default function ProductScene() {
    return (
        <div className="w-full h-[60vh] md:h-[80vh] relative cursor-grab active:cursor-grabbing">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
                <ambientLight intensity={0.8} />
                <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1} castShadow />

                <Suspense fallback={null}>
                    <Environment preset="city" />
                    <AbstractDevice position={[0, 0, 0]} scale={1.2} />
                    <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={15} blur={2.5} far={4} color="#a1a1aa" />
                    <OrbitControls
                        enableZoom={true}
                        enablePan={false}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 1.5}
                        minDistance={4}
                        maxDistance={12}
                        autoRotate
                        autoRotateSpeed={0.5}
                    />
                </Suspense>
            </Canvas>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-secondary text-sm flex items-center gap-2 pointer-events-none bg-white/50 backdrop-blur-md px-4 py-2 rounded-full shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                Drag to Rotate
            </div>
        </div>
    )
}
