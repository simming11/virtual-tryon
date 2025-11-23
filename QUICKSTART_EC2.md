# ⚡ Quick Start - AWS EC2 Deployment

คู่มือย่อสำหรับ deploy Virtual Try-On ไปยัง AWS EC2 แบบเร็ว

## 🎯 ขั้นตอนแบบย่อ (5 นาที)

### 1️⃣ สร้าง EC2 Instance

```
1. ไปที่ AWS Console → EC2
2. Launch Instance
3. เลือก: Amazon Linux 2023 หรือ Ubuntu 22.04
4. Instance Type: t3.medium (แนะนำ)
5. Security Group: เปิด ports 22, 80, 443, 3000
6. Create/Select Key Pair
7. Launch!
```

### 2️⃣ เชื่อมต่อกับ EC2

```bash
# Windows (PowerShell/CMD)
ssh -i "your-key.pem" ec2-user@YOUR_EC2_IP

# หรือถ้าเป็น Ubuntu
ssh -i "your-key.pem" ubuntu@YOUR_EC2_IP
```

### 3️⃣ รันสคริปต์อัตโนมัติ

```bash
# Download deployment script
curl -O https://raw.githubusercontent.com/YOUR_REPO/main/deploy-ec2.sh

# Make executable
chmod +x deploy-ec2.sh

# Run deployment
./deploy-ec2.sh
```

**หรือทำแบบ Manual:**

```bash
# 1. Update system
sudo dnf update -y  # Amazon Linux
# sudo apt update && sudo apt upgrade -y  # Ubuntu

# 2. Install Docker
sudo dnf install docker -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER

# 3. Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 4. Install Git
sudo dnf install git -y

# 5. Logout and login again
exit
# SSH again

# 6. Clone repository
git clone YOUR_REPO_URL
cd virtual-tryon

# 7. Create .env
cat > .env << EOF
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/virtual_tryon?schema=public
NEXT_PUBLIC_APP_URL=http://YOUR_EC2_IP:3000
NODE_ENV=production
EOF

# 8. Deploy
docker-compose -f docker-compose.full.yml up -d --build

# 9. Wait and migrate
sleep 30
docker exec virtual-tryon-app npx prisma migrate deploy
docker exec virtual-tryon-app npm run seed
```

### 4️⃣ เข้าใช้งาน

```
เปิดเบราว์เซอร์: http://YOUR_EC2_IP:3000
```

---

## 🔒 Setup HTTPS (Optional แต่แนะนำ)

### ต้องมี Domain Name ก่อน!

```bash
# 1. Point domain to EC2 IP
# ไปที่ DNS provider (Route53, Cloudflare, etc.)
# สร้าง A record: your-domain.com → EC2_IP

# 2. Run SSL setup script
sudo ./setup-nginx-ssl.sh

# 3. ใส่ข้อมูล:
# - Domain name: your-domain.com
# - Email: your@email.com

# 4. เสร็จ! เข้าได้ที่ https://your-domain.com
```

---

## 📋 Security Group Rules

| Type | Protocol | Port | Source |
|------|----------|------|--------|
| SSH | TCP | 22 | Your IP |
| HTTP | TCP | 80 | 0.0.0.0/0 |
| HTTPS | TCP | 443 | 0.0.0.0/0 |
| Custom | TCP | 3000 | 0.0.0.0/0 |

---

## 🔧 คำสั่งที่ใช้บ่อย

```bash
# ดู logs
docker-compose -f docker-compose.full.yml logs -f

# Restart app
docker-compose -f docker-compose.full.yml restart

# Stop app
docker-compose -f docker-compose.full.yml down

# Update app
git pull
docker-compose -f docker-compose.full.yml up -d --build

# Backup database
docker exec virtual-tryon-db pg_dump -U postgres virtual_tryon > backup.sql
```

---

## 🚨 Troubleshooting

### ปัญหา: ไม่สามารถเข้า port 3000
```bash
# ตรวจสอบ Security Group ใน AWS Console
# ตรวจสอบ container
docker ps

# ตรวจสอบ logs
docker logs virtual-tryon-app
```

### ปัญหา: Docker permission denied
```bash
sudo usermod -aG docker $USER
# Logout และ login ใหม่
```

### ปัญหา: Database connection failed
```bash
# Restart database
docker-compose restart postgres

# ดู logs
docker logs virtual-tryon-db
```

---

## 💰 ค่าใช้จ่ายโดยประมาณ

```
t3.small:  ~$15-20/เดือน  (Development)
t3.medium: ~$30-40/เดือน  (Production - แนะนำ)
t3.large:  ~$60-80/เดือน  (High Traffic)

+ Storage: ~$2/เดือน
+ Data Transfer: ~$0.09/GB
```

---

## ✅ Checklist

- [ ] EC2 instance สร้างแล้ว
- [ ] Security Group ตั้งค่าแล้ว
- [ ] SSH เข้าได้
- [ ] Docker ติดตั้งแล้ว
- [ ] Application deploy แล้ว
- [ ] Database migrate แล้ว
- [ ] เข้าเว็บได้ที่ http://EC2_IP:3000
- [ ] (Optional) Domain ชี้มาแล้ว
- [ ] (Optional) SSL ติดตั้งแล้ว
- [ ] (Optional) Nginx setup แล้ว

---

## 📞 ต้องการความช่วยเหลือ?

1. ดู [AWS_EC2_DEPLOYMENT.md](./AWS_EC2_DEPLOYMENT.md) สำหรับรายละเอียดเพิ่มเติม
2. ตรวจสอบ logs: `docker-compose logs -f`
3. ดู [DEPLOYMENT.md](./DEPLOYMENT.md) สำหรับ troubleshooting

---

## 🎉 เสร็จแล้ว!

แอปพลิเคชันของคุณพร้อมใช้งานบน AWS EC2 แล้ว! 🚀

**Next Steps:**
- Setup monitoring (CloudWatch)
- Configure auto-scaling
- Setup backups
- Add CDN (CloudFront)

---

**Happy Deploying! ☁️**
