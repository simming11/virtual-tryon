'use client'

import { useState } from 'react'

interface ControlPanelProps {
    height: number
    weight: number
    onHeightChange: (height: number) => void
    onWeightChange: (weight: number) => void
    onShirtSelect: (color: string) => void
    selectedShirt: string
}

const SHIRT_COLORS = [
    { name: 'สีน้ำเงิน', color: '#4A90E2' },
    { name: 'สีแดง', color: '#E74C3C' },
    { name: 'สีเขียว', color: '#2ECC71' },
    { name: 'สีดำ', color: '#2C3E50' },
    { name: 'สีขาว', color: '#ECF0F1' },
    { name: 'สีม่วง', color: '#9B59B6' },
    { name: 'สีส้ม', color: '#E67E22' },
    { name: 'สีชมพู', color: '#FF6B9D' },
]

export default function ControlPanel({
    height,
    weight,
    onHeightChange,
    onWeightChange,
    onShirtSelect,
    selectedShirt
}: ControlPanelProps) {
    const [localHeight, setLocalHeight] = useState(height)
    const [localWeight, setLocalWeight] = useState(weight)

    // Calculate BMI
    const bmi = weight / Math.pow(height / 100, 2)
    const getBMICategory = (bmi: number) => {
        if (bmi < 18.5) return { text: 'ผอม', color: 'text-blue-600' }
        if (bmi < 25) return { text: 'ปกติ', color: 'text-green-600' }
        if (bmi < 30) return { text: 'น้ำหนักเกิน', color: 'text-orange-600' }
        return { text: 'อ้วน', color: 'text-red-600' }
    }

    const bmiCategory = getBMICategory(bmi)

    return (
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-6 space-y-6">
            {/* Header */}
            <div className="text-center">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    ปรับแต่งตัวการ์ตูน
                </h2>
                <p className="text-gray-600 mt-2">กำหนดส่วนสูงและน้ำหนักของคุณ</p>
            </div>

            {/* BMI Display */}
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-4">
                <div className="text-center">
                    <p className="text-sm text-gray-600">ค่า BMI ของคุณ</p>
                    <p className="text-4xl font-bold text-gray-800">{bmi.toFixed(1)}</p>
                    <p className={`text-lg font-semibold ${bmiCategory.color}`}>
                        {bmiCategory.text}
                    </p>
                </div>
            </div>

            {/* Height Control */}
            <div className="space-y-3">
                <label className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-700">ส่วนสูง</span>
                    <span className="text-2xl font-bold text-purple-600">{localHeight} cm</span>
                </label>
                <input
                    type="range"
                    min="140"
                    max="200"
                    value={localHeight}
                    onChange={(e) => {
                        const value = Number(e.target.value)
                        setLocalHeight(value)
                        onHeightChange(value)
                    }}
                    className="w-full h-3 bg-gradient-to-r from-purple-200 to-purple-400 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500">
                    <span>140 cm</span>
                    <span>200 cm</span>
                </div>
            </div>

            {/* Weight Control */}
            <div className="space-y-3">
                <label className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-700">น้ำหนัก</span>
                    <span className="text-2xl font-bold text-blue-600">{localWeight} kg</span>
                </label>
                <input
                    type="range"
                    min="40"
                    max="120"
                    value={localWeight}
                    onChange={(e) => {
                        const value = Number(e.target.value)
                        setLocalWeight(value)
                        onWeightChange(value)
                    }}
                    className="w-full h-3 bg-gradient-to-r from-blue-200 to-blue-400 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500">
                    <span>40 kg</span>
                    <span>120 kg</span>
                </div>
            </div>

            {/* Shirt Selection */}
            <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-700">เลือกสีเสื้อ</h3>
                <div className="grid grid-cols-4 gap-3">
                    {SHIRT_COLORS.map((shirt) => (
                        <button
                            key={shirt.color}
                            onClick={() => onShirtSelect(shirt.color)}
                            className={`group relative aspect-square rounded-xl transition-all duration-300 hover:scale-110 ${selectedShirt === shirt.color
                                    ? 'ring-4 ring-purple-500 ring-offset-2 scale-105'
                                    : 'hover:ring-2 hover:ring-gray-300'
                                }`}
                            style={{ backgroundColor: shirt.color }}
                            title={shirt.name}
                        >
                            {selectedShirt === shirt.color && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <svg
                                        className="w-8 h-8 text-white drop-shadow-lg"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Info */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-sm text-blue-800">
                    <strong>💡 เคล็ดลับ:</strong> ลากเมาส์เพื่อหมุนดูตัวการ์ตูน, ซูมด้วยล้อเมาส์
                </p>
            </div>
        </div>
    )
}
