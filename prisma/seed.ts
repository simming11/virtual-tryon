import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting seed...')

    // Create sample shirts
    const shirts = [
        {
            name: 'เสื้อยืดสีน้ำเงิน',
            description: 'เสื้อยืดคอกลมสีน้ำเงินสดใส สไตล์แคชชวล',
            color: '#4A90E2',
            size: 'M',
            category: 'casual',
        },
        {
            name: 'เสื้อยืดสีแดง',
            description: 'เสื้อยืดสีแดงสด ใส่สบาย',
            color: '#E74C3C',
            size: 'L',
            category: 'casual',
        },
        {
            name: 'เสื้อยืดสีเขียว',
            description: 'เสื้อยืดสีเขียวมิ้นท์ สดชื่น',
            color: '#2ECC71',
            size: 'M',
            category: 'casual',
        },
        {
            name: 'เสื้อยืดสีดำ',
            description: 'เสื้อยืดสีดำคลาสสิค เรียบหรู',
            color: '#2C3E50',
            size: 'XL',
            category: 'formal',
        },
        {
            name: 'เสื้อยืดสีขาว',
            description: 'เสื้อยืดสีขาวสะอาด ใส่ได้ทุกโอกาส',
            color: '#ECF0F1',
            size: 'M',
            category: 'casual',
        },
        {
            name: 'เสื้อยืดสีม่วง',
            description: 'เสื้อยืดสีม่วงสวยงาม ดูมีสไตล์',
            color: '#9B59B6',
            size: 'L',
            category: 'casual',
        },
        {
            name: 'เสื้อยืดสีส้ม',
            description: 'เสื้อยืดสีส้มสดใส เปี่ยมพลัง',
            color: '#E67E22',
            size: 'M',
            category: 'sport',
        },
        {
            name: 'เสื้อยืดสีชมพู',
            description: 'เสื้อยืดสีชมพูหวาน น่ารัก',
            color: '#FF6B9D',
            size: 'S',
            category: 'casual',
        },
    ]

    for (const shirt of shirts) {
        await prisma.shirt.create({
            data: shirt,
        })
        console.log(`✅ Created shirt: ${shirt.name}`)
    }

    // Create sample avatars
    const avatars = [
        {
            name: 'Avatar 1',
            height: 170,
            weight: 65,
            gender: 'male',
        },
        {
            name: 'Avatar 2',
            height: 165,
            weight: 55,
            gender: 'female',
        },
        {
            name: 'Avatar 3',
            height: 180,
            weight: 80,
            gender: 'male',
        },
    ]

    for (const avatar of avatars) {
        await prisma.avatar.create({
            data: avatar,
        })
        console.log(`✅ Created avatar: ${avatar.name}`)
    }

    console.log('✨ Seed completed successfully!')
}

main()
    .catch((e) => {
        console.error('❌ Seed failed:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
