# 🚀 Deployment Guide

คู่มือการ deploy Virtual Try-On application

## 📋 Table of Contents

1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Production Deployment](#production-deployment)
4. [Environment Variables](#environment-variables)
5. [Troubleshooting](#troubleshooting)

## 🏠 Local Development

### รัน Development Server

```bash
# 1. รัน PostgreSQL
docker-compose up -d

# 2. รัน migrations
npx prisma migrate dev

# 3. Seed ข้อมูล
npm run seed

# 4. รัน dev server
npm run dev
```

เปิดเบราว์เซอร์ที่ http://localhost:3000

## 🐳 Docker Deployment

### วิธีที่ 1: รัน Database อย่างเดียว (สำหรับ Development)

```bash
# รัน PostgreSQL container
docker-compose up -d

# ตรวจสอบสถานะ
docker ps

# ดู logs
docker-compose logs -f
```

### วิธีที่ 2: รันทั้ง App และ Database

```bash
# Build และรัน containers ทั้งหมด
docker-compose -f docker-compose.full.yml up -d --build

# ตรวจสอบสถานะ
docker-compose -f docker-compose.full.yml ps

# ดู logs
docker-compose -f docker-compose.full.yml logs -f app

# หยุด containers
docker-compose -f docker-compose.full.yml down
```

### รัน Migrations ใน Docker

```bash
# เข้าไปใน app container
docker exec -it virtual-tryon-app sh

# รัน migrations
npx prisma migrate deploy

# Seed ข้อมูล
npx prisma db seed

# ออกจาก container
exit
```

## 🌐 Production Deployment

### Prerequisites

- Docker & Docker Compose
- PostgreSQL database (หรือใช้ managed service เช่น Supabase, Railway)
- Domain name (optional)

### Steps

1. **Clone repository**
```bash
git clone <your-repo-url>
cd virtual-tryon
```

2. **สร้าง .env.production**
```bash
DATABASE_URL="postgresql://user:password@host:5432/dbname?schema=public"
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

3. **Build Docker image**
```bash
docker build -t virtual-tryon:latest .
```

4. **รัน container**
```bash
docker run -d \
  --name virtual-tryon-app \
  -p 3000:3000 \
  --env-file .env.production \
  virtual-tryon:latest
```

### Deploy to Cloud Platforms

#### Vercel (แนะนำสำหรับ Next.js)

```bash
# ติดตั้ง Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

**Note**: ต้องตั้งค่า DATABASE_URL ใน Vercel Environment Variables

#### Railway

1. เชื่อม GitHub repository
2. เพิ่ม PostgreSQL service
3. ตั้งค่า environment variables
4. Deploy อัตโนมัติ

#### Docker Hub + VPS

```bash
# Build และ push to Docker Hub
docker build -t yourusername/virtual-tryon:latest .
docker push yourusername/virtual-tryon:latest

# บน VPS
docker pull yourusername/virtual-tryon:latest
docker-compose -f docker-compose.full.yml up -d
```

## 🔐 Environment Variables

### Required Variables

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname?schema=public

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=production
```

### Optional Variables

```env
# Prisma
PRISMA_QUERY_ENGINE_LIBRARY=/path/to/engine
PRISMA_QUERY_ENGINE_BINARY=/path/to/binary

# Next.js
NEXT_TELEMETRY_DISABLED=1
```

## 🔧 Troubleshooting

### ปัญหา: Database connection failed

**Solution:**
```bash
# ตรวจสอบว่า PostgreSQL รันอยู่
docker ps | grep postgres

# ตรวจสอบ logs
docker logs virtual-tryon-db

# Restart database
docker-compose restart postgres
```

### ปัญหา: Prisma Client not generated

**Solution:**
```bash
# Generate Prisma Client
npx prisma generate

# หรือใน Docker
docker exec -it virtual-tryon-app npx prisma generate
```

### ปัญหา: Port 3000 already in use

**Solution:**
```bash
# หา process ที่ใช้ port 3000
netstat -ano | findstr :3000

# Kill process (Windows)
taskkill /PID <PID> /F

# หรือเปลี่ยน port
PORT=3001 npm run dev
```

### ปัญหา: 3D Model ไม่แสดง

**Solution:**
- ตรวจสอบว่า browser รองรับ WebGL
- เปิด Developer Console ดู errors
- ลองใช้ browser อื่น (แนะนำ Chrome/Edge)

### ปัญหา: Docker build ล้มเหลว

**Solution:**
```bash
# ลบ cache และ build ใหม่
docker-compose down -v
docker system prune -a
docker-compose -f docker-compose.full.yml up -d --build
```

## 📊 Performance Optimization

### Database

```bash
# สร้าง indexes สำหรับ queries ที่ใช้บ่อย
npx prisma migrate dev --name add_indexes
```

### Next.js

```typescript
// next.config.ts
const nextConfig = {
  output: 'standalone',
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
}
```

### Docker

```dockerfile
# ใช้ multi-stage builds
# ลด image size
# ใช้ alpine images
```

## 🔒 Security Checklist

- [ ] เปลี่ยน PostgreSQL password
- [ ] ใช้ HTTPS ใน production
- [ ] ตั้งค่า CORS อย่างเหมาะสม
- [ ] ซ่อน sensitive environment variables
- [ ] Update dependencies เป็นประจำ
- [ ] Enable rate limiting
- [ ] ใช้ Content Security Policy (CSP)

## 📈 Monitoring

### Health Check Endpoints

```bash
# Database
curl http://localhost:3000/api/health

# App status
docker-compose ps
```

### Logs

```bash
# App logs
docker-compose logs -f app

# Database logs
docker-compose logs -f postgres

# All logs
docker-compose logs -f
```

## 🆘 Support

หากพบปัญหา:
1. ตรวจสอบ logs
2. ดู [Troubleshooting](#troubleshooting)
3. เปิด issue บน GitHub
4. ติดต่อ support team

---

**Happy Deploying! 🚀**
