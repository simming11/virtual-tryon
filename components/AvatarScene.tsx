'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import AvatarModel from './AvatarModel'

interface AvatarSceneProps {
    height: number
    weight: number
    shirtColor?: string
}

export default function AvatarScene({ height, weight, shirtColor }: AvatarSceneProps) {
    return (
        <div className="w-full h-full">
            <Canvas
                camera={{ position: [0, 1, 4], fov: 50 }}
                shadows
                className="bg-gradient-to-b from-purple-50 to-blue-50"
            >
                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <spotLight
                    position={[10, 10, 10]}
                    angle={0.15}
                    penumbra={1}
                    intensity={1}
                    castShadow
                />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />

                {/* Avatar */}
                <AvatarModel
                    height={height}
                    weight={weight}
                    shirtColor={shirtColor}
                    autoRotate={false}
                />

                {/* Ground Shadow */}
                <ContactShadows
                    position={[0, -0.5, 0]}
                    opacity={0.4}
                    scale={10}
                    blur={2}
                    far={4}
                />

                {/* Environment */}
                <Environment preset="sunset" />

                {/* Camera Controls */}
                <OrbitControls
                    enablePan={true}
                    enableZoom={true}
                    enableRotate={true}
                    minDistance={2}
                    maxDistance={8}
                    minPolarAngle={0}
                    maxPolarAngle={Math.PI / 1.8}
                />
            </Canvas>
        </div>
    )
}
