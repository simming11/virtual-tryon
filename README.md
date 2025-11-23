# Virtual Try-On 👕

เว็บแอปพลิเคชันจำลองการใส่เสื้อแบบ 3D พร้อมระบบปรับแต่งตัวการ์ตูนตามส่วนสูงและน้ำหนักจริง

## ✨ Features

- 🎨 **ตัวการ์ตูน 3D แบบ Interactive** - สร้างด้วย Three.js และ React Three Fiber
- 📏 **ปรับแต่งสัดส่วนตามจริง** - คำนวณจากส่วนสูงและน้ำหนักด้วย BMI
- 👕 **เลือกสีเสื้อได้หลากหลาย** - 8 สีให้เลือก
- 🔄 **มุมมอง 360°** - หมุนดูตัวการ์ตูนได้รอบทิศทาง
- 🗄️ **PostgreSQL Database** - เก็บข้อมูล avatars และ shirts
- 🐳 **Docker Support** - รัน database ด้วย Docker Compose
- 🎯 **Modern UI/UX** - ออกแบบด้วย Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Database**: PostgreSQL 16
- **ORM**: Prisma
- **Styling**: Tailwind CSS 4
- **Container**: Docker & Docker Compose

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- Docker Desktop
- npm หรือ yarn

### Installation

1. **Clone repository**
```bash
cd d:/shirt/virtual-tryon
```

2. **ติดตั้ง dependencies**
```bash
npm install
```

3. **สร้าง .env file**
```bash
echo "DATABASE_URL=postgresql://postgres:postgres@localhost:5432/virtual_tryon?schema=public" > .env
```

4. **รัน PostgreSQL ด้วย Docker**
```bash
docker-compose up -d
```

5. **รัน database migrations**
```bash
npx prisma migrate dev
```

6. **Seed ข้อมูลตัวอย่าง**
```bash
npm run seed
```

7. **รันโปรเจกต์**
```bash
npm run dev
```

8. **เปิดเบราว์เซอร์**
```
http://localhost:3000
```

## 📁 Project Structure

```
virtual-tryon/
├── app/
│   ├── api/
│   │   ├── avatars/      # API routes สำหรับ avatars
│   │   └── shirts/       # API routes สำหรับ shirts
│   ├── globals.css       # Global styles
│   └── page.tsx          # Main page
├── components/
│   ├── AvatarModel.tsx   # 3D Avatar component
│   ├── AvatarScene.tsx   # 3D Scene setup
│   └── ControlPanel.tsx  # UI controls
├── lib/
│   └── prisma.ts         # Prisma client
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed script
├── docker-compose.yml    # Docker configuration
└── package.json
```

## 🎮 How to Use

1. **ปรับส่วนสูง** - ใช้ slider ปรับส่วนสูง 140-200 cm
2. **ปรับน้ำหนัก** - ใช้ slider ปรับน้ำหนัก 40-120 kg
3. **เลือกสีเสื้อ** - คลิกที่สีที่ต้องการ
4. **หมุนดูตัวการ์ตูน** - ลากเมาส์เพื่อหมุน
5. **ซูม** - ใช้ล้อเมาส์เพื่อซูมเข้า-ออก

## 🗄️ Database Schema

### Avatar
- `id`: Unique identifier
- `name`: ชื่อ avatar
- `height`: ส่วนสูง (cm)
- `weight`: น้ำหนัก (kg)
- `gender`: เพศ

### Shirt
- `id`: Unique identifier
- `name`: ชื่อเสื้อ
- `description`: รายละเอียด
- `color`: สีเสื้อ (hex)
- `size`: ขนาด (S, M, L, XL)
- `category`: หมวดหมู่

## 🐳 Docker Commands

```bash
# Start database
docker-compose up -d

# Stop database
docker-compose down

# View logs
docker-compose logs -f

# Restart database
docker-compose restart
```

## 🔧 Development Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Seed database
npm run seed

# Prisma Studio (Database GUI)
npx prisma studio
```

## 📊 BMI Calculation

แอปพลิเคชันคำนวณสัดส่วนตัวการ์ตูนจาก BMI:

```
BMI = น้ำหนัก (kg) / (ส่วนสูง (m))²
```

**หมวดหมู่ BMI:**
- < 18.5: ผอม
- 18.5 - 24.9: ปกติ
- 25.0 - 29.9: น้ำหนักเกิน
- ≥ 30.0: อ้วน

## 🎨 Available Shirt Colors

1. สีน้ำเงิน (#4A90E2)
2. สีแดง (#E74C3C)
3. สีเขียว (#2ECC71)
4. สีดำ (#2C3E50)
5. สีขาว (#ECF0F1)
6. สีม่วง (#9B59B6)
7. สีส้ม (#E67E22)
8. สีชมพู (#FF6B9D)

## ☁️ AWS EC2 Deployment

### Quick Deploy to AWS EC2

```bash
# 1. SSH to your EC2 instance
ssh -i "your-key.pem" ec2-user@YOUR_EC2_IP

# 2. Run automated deployment script
curl -O https://raw.githubusercontent.com/YOUR_REPO/main/deploy-ec2.sh
chmod +x deploy-ec2.sh
./deploy-ec2.sh
```

### Manual Deployment

See detailed guides:
- 📖 [Quick Start Guide](./QUICKSTART_EC2.md) - 5-minute setup
- 📚 [Complete EC2 Guide](./AWS_EC2_DEPLOYMENT.md) - Full documentation
- 🔒 [Nginx & SSL Setup](./setup-nginx-ssl.sh) - Production setup

### Requirements
- EC2 Instance (t3.medium recommended)
- Security Group: Ports 22, 80, 443, 3000
- Domain name (for SSL)

### Deployment Scripts
- `deploy-ec2.sh` - Automated deployment
- `setup-nginx-ssl.sh` - Setup Nginx and SSL
- `nginx.conf` - Nginx configuration template

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

## 📝 License

MIT

## 👨‍💻 Author

Built with ❤️ using Next.js, Three.js & PostgreSQL

---

**Happy Coding! 🚀**
