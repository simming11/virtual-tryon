import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const avatars = await prisma.avatar.findMany({
            orderBy: { createdAt: 'desc' }
        })
        return NextResponse.json(avatars)
    } catch (error) {
        console.error('Error fetching avatars:', error)
        return NextResponse.json({ error: 'Failed to fetch avatars' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const avatar = await prisma.avatar.create({
            data: {
                name: body.name,
                height: body.height,
                weight: body.weight,
                gender: body.gender || 'unisex'
            }
        })
        return NextResponse.json(avatar)
    } catch (error) {
        console.error('Error creating avatar:', error)
        return NextResponse.json({ error: 'Failed to create avatar' }, { status: 500 })
    }
}
