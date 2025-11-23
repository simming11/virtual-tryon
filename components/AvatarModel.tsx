'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

interface AvatarModelProps {
    height: number // cm
    weight: number // kg
    shirtColor?: string
    autoRotate?: boolean
}

export default function AvatarModel({
    height,
    weight,
    shirtColor = '#4A90E2',
    autoRotate = false
}: AvatarModelProps) {
    const groupRef = useRef<any>(null)
    const bodyRef = useRef<Mesh>(null)

    // Calculate body proportions based on height and weight
    // BMI = weight (kg) / (height (m))^2
    const heightInMeters = height / 100
    const bmi = weight / (heightInMeters * heightInMeters)

    // Scale factors based on BMI
    // Normal BMI range: 18.5 - 24.9
    const widthScale = Math.max(0.7, Math.min(1.5, bmi / 22)) // Normalize around BMI 22
    const heightScale = height / 170 // Normalize around 170cm

    // Auto rotation
    useFrame((state, delta) => {
        if (autoRotate && groupRef.current) {
            groupRef.current.rotation.y += delta * 0.3
        }
    })

    return (
        <group ref={groupRef}>
            {/* Head */}
            <mesh position={[0, heightScale * 1.6, 0]}>
                <sphereGeometry args={[0.25 * widthScale, 32, 32]} />
                <meshStandardMaterial color="#FFD1A4" />
            </mesh>

            {/* Eyes */}
            <mesh position={[-0.1 * widthScale, heightScale * 1.65, 0.2]}>
                <sphereGeometry args={[0.04, 16, 16]} />
                <meshStandardMaterial color="#000000" />
            </mesh>
            <mesh position={[0.1 * widthScale, heightScale * 1.65, 0.2]}>
                <sphereGeometry args={[0.04, 16, 16]} />
                <meshStandardMaterial color="#000000" />
            </mesh>

            {/* Smile */}
            <mesh position={[0, heightScale * 1.55, 0.22]}>
                <torusGeometry args={[0.08, 0.015, 8, 16, Math.PI]} />
                <meshStandardMaterial color="#FF6B9D" />
            </mesh>

            {/* Neck */}
            <mesh position={[0, heightScale * 1.35, 0]}>
                <cylinderGeometry args={[0.08 * widthScale, 0.1 * widthScale, 0.15, 16]} />
                <meshStandardMaterial color="#FFD1A4" />
            </mesh>

            {/* Body/Torso with shirt */}
            <mesh ref={bodyRef} position={[0, heightScale * 0.85, 0]}>
                <boxGeometry args={[0.5 * widthScale, 0.9 * heightScale, 0.3 * widthScale]} />
                <meshStandardMaterial color={shirtColor} />
            </mesh>

            {/* Arms */}
            <group>
                {/* Left Arm */}
                <mesh position={[-0.35 * widthScale, heightScale * 0.9, 0]} rotation={[0, 0, 0.2]}>
                    <cylinderGeometry args={[0.08 * widthScale, 0.07 * widthScale, 0.7 * heightScale, 16]} />
                    <meshStandardMaterial color={shirtColor} />
                </mesh>

                {/* Right Arm */}
                <mesh position={[0.35 * widthScale, heightScale * 0.9, 0]} rotation={[0, 0, -0.2]}>
                    <cylinderGeometry args={[0.08 * widthScale, 0.07 * widthScale, 0.7 * heightScale, 16]} />
                    <meshStandardMaterial color={shirtColor} />
                </mesh>
            </group>

            {/* Hands */}
            <mesh position={[-0.42 * widthScale, heightScale * 0.5, 0]}>
                <sphereGeometry args={[0.09 * widthScale, 16, 16]} />
                <meshStandardMaterial color="#FFD1A4" />
            </mesh>
            <mesh position={[0.42 * widthScale, heightScale * 0.5, 0]}>
                <sphereGeometry args={[0.09 * widthScale, 16, 16]} />
                <meshStandardMaterial color="#FFD1A4" />
            </mesh>

            {/* Legs */}
            <group>
                {/* Left Leg */}
                <mesh position={[-0.15 * widthScale, heightScale * 0.1, 0]}>
                    <cylinderGeometry args={[0.1 * widthScale, 0.09 * widthScale, 0.7 * heightScale, 16]} />
                    <meshStandardMaterial color="#2C3E50" />
                </mesh>

                {/* Right Leg */}
                <mesh position={[0.15 * widthScale, heightScale * 0.1, 0]}>
                    <cylinderGeometry args={[0.1 * widthScale, 0.09 * widthScale, 0.7 * heightScale, 16]} />
                    <meshStandardMaterial color="#2C3E50" />
                </mesh>
            </group>

            {/* Feet */}
            <mesh position={[-0.15 * widthScale, heightScale * -0.25, 0.08]}>
                <boxGeometry args={[0.12 * widthScale, 0.08, 0.25]} />
                <meshStandardMaterial color="#34495E" />
            </mesh>
            <mesh position={[0.15 * widthScale, heightScale * -0.25, 0.08]}>
                <boxGeometry args={[0.12 * widthScale, 0.08, 0.25]} />
                <meshStandardMaterial color="#34495E" />
            </mesh>
        </group>
    )
}
