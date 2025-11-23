import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const shirts = await prisma.shirt.findMany({
            orderBy: { createdAt: 'desc' }
        })
        return NextResponse.json(shirts)
    } catch (error) {
        console.error('Error fetching shirts:', error)
        return NextResponse.json({ error: 'Failed to fetch shirts' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const shirt = await prisma.shirt.create({
            data: {
                name: body.name,
                description: body.description,
                imageUrl: body.imageUrl,
                modelUrl: body.modelUrl,
                color: body.color || '#ffffff',
                size: body.size || 'M',
                category: body.category || 'casual'
            }
        })
        return NextResponse.json(shirt)
    } catch (error) {
        console.error('Error creating shirt:', error)
        return NextResponse.json({ error: 'Failed to create shirt' }, { status: 500 })
    }
}
