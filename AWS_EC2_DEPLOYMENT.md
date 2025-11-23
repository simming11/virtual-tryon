# 🚀 AWS EC2 Deployment Guide

คู่มือการ deploy Virtual Try-On ไปยัง AWS EC2

## 📋 Prerequisites

### ที่ต้องมี:
- ✅ AWS Account
- ✅ AWS CLI ติดตั้งแล้ว
- ✅ SSH Key Pair สำหรับ EC2
- ✅ Domain name (optional แต่แนะนำ)

### ข้อมูลที่ต้องเตรียม:
- EC2 Instance Type (แนะนำ: t3.medium ขึ้นไป)
- Region (เช่น ap-southeast-1 สำหรับ Singapore)
- Security Group rules
- Elastic IP (ถ้าต้องการ IP ไม่เปลี่ยน)

---

## 🎯 Step-by-Step Deployment

### Step 1: สร้าง EC2 Instance

#### 1.1 เข้า AWS Console
```
1. ไปที่ EC2 Dashboard
2. คลิก "Launch Instance"
```

#### 1.2 เลือก AMI
```
- Amazon Linux 2023 (แนะนำ)
- หรือ Ubuntu 22.04 LTS
```

#### 1.3 เลือก Instance Type
```
แนะนำ:
- Development: t3.small (2 vCPU, 2 GB RAM)
- Production: t3.medium (2 vCPU, 4 GB RAM)
- High Traffic: t3.large (2 vCPU, 8 GB RAM)
```

#### 1.4 Configure Security Group
```
Inbound Rules:
- SSH (22): Your IP
- HTTP (80): 0.0.0.0/0
- HTTPS (443): 0.0.0.0/0
- Custom TCP (3000): 0.0.0.0/0 (ถ้ารันโดยตรง)
- PostgreSQL (5432): Security Group only (ถ้าแยก DB)
```

#### 1.5 Storage
```
- 20-30 GB gp3 SSD
```

#### 1.6 Create/Select Key Pair
```
- สร้าง key pair ใหม่หรือใช้ของเดิม
- Download .pem file และเก็บไว้ปลอดภัย
```

---

### Step 2: เชื่อมต่อกับ EC2

#### Windows (PowerShell)
```powershell
# Set permissions (ถ้าใช้ WSL)
chmod 400 your-key.pem

# SSH to EC2
ssh -i "your-key.pem" ec2-user@your-ec2-public-ip
```

#### Linux/Mac
```bash
chmod 400 your-key.pem
ssh -i "your-key.pem" ec2-user@your-ec2-public-ip
```

---

### Step 3: ติดตั้ง Dependencies บน EC2

#### 3.1 Update System
```bash
# Amazon Linux 2023
sudo dnf update -y

# Ubuntu
sudo apt update && sudo apt upgrade -y
```

#### 3.2 ติดตั้ง Docker
```bash
# Amazon Linux 2023
sudo dnf install docker -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker ec2-user

# Ubuntu
sudo apt install docker.io -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker ubuntu

# ติดตั้ง Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

#### 3.3 ติดตั้ง Git
```bash
# Amazon Linux
sudo dnf install git -y

# Ubuntu
sudo apt install git -y
```

#### 3.4 ติดตั้ง Node.js (ถ้าไม่ใช้ Docker)
```bash
# ติดตั้ง nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc

# ติดตั้ง Node.js 20
nvm install 20
nvm use 20
node --version
```

---

### Step 4: Deploy Application

#### 4.1 Clone Repository
```bash
cd ~
git clone <your-repository-url>
cd virtual-tryon
```

#### 4.2 สร้าง .env file
```bash
cat > .env << EOF
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/virtual_tryon?schema=public
NEXT_PUBLIC_APP_URL=http://your-ec2-public-ip:3000
NODE_ENV=production
EOF
```

#### 4.3 รัน Docker Compose
```bash
# Logout และ login ใหม่เพื่อใช้ docker group
exit
ssh -i "your-key.pem" ec2-user@your-ec2-public-ip

# รัน application
cd ~/virtual-tryon
docker-compose -f docker-compose.full.yml up -d --build
```

#### 4.4 รัน Database Migrations
```bash
# รอให้ containers พร้อม
sleep 30

# รัน migrations
docker exec -it virtual-tryon-app npx prisma migrate deploy

# Seed ข้อมูล
docker exec -it virtual-tryon-app npm run seed
```

---

### Step 5: ตรวจสอบการทำงาน

```bash
# ดู container status
docker ps

# ดู logs
docker-compose -f docker-compose.full.yml logs -f

# ทดสอบ API
curl http://localhost:3000/api/shirts
```

เปิดเบราว์เซอร์: `http://your-ec2-public-ip:3000`

---

## 🔧 Setup Nginx (Production)

### ติดตั้ง Nginx
```bash
# Amazon Linux
sudo dnf install nginx -y

# Ubuntu
sudo apt install nginx -y

# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Configure Nginx
```bash
sudo nano /etc/nginx/conf.d/virtual-tryon.conf
```

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

---

## 🔒 Setup SSL with Let's Encrypt

```bash
# ติดตั้ง Certbot
# Amazon Linux
sudo dnf install certbot python3-certbot-nginx -y

# Ubuntu
sudo apt install certbot python3-certbot-nginx -y

# รับ SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo systemctl enable certbot-renew.timer
```

---

## 📊 Monitoring & Logs

### ดู Application Logs
```bash
# Docker logs
docker-compose -f docker-compose.full.yml logs -f app

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### ตรวจสอบ Resources
```bash
# CPU & Memory
htop

# Disk usage
df -h

# Docker stats
docker stats
```

---

## 🔄 Update & Maintenance

### Update Application
```bash
cd ~/virtual-tryon

# Pull latest code
git pull origin main

# Rebuild and restart
docker-compose -f docker-compose.full.yml down
docker-compose -f docker-compose.full.yml up -d --build

# Run migrations
docker exec -it virtual-tryon-app npx prisma migrate deploy
```

### Backup Database
```bash
# Backup
docker exec virtual-tryon-db pg_dump -U postgres virtual_tryon > backup_$(date +%Y%m%d).sql

# Restore
cat backup_20251123.sql | docker exec -i virtual-tryon-db psql -U postgres virtual_tryon
```

---

## 🚨 Troubleshooting

### Port 3000 ไม่เปิด
```bash
# ตรวจสอบ Security Group
# ตรวจสอบ firewall
sudo firewall-cmd --list-all

# เปิด port (ถ้าจำเป็น)
sudo firewall-cmd --permanent --add-port=3000/tcp
sudo firewall-cmd --reload
```

### Docker permission denied
```bash
sudo usermod -aG docker $USER
# Logout และ login ใหม่
```

### Database connection failed
```bash
# ตรวจสอบ container
docker ps -a

# Restart database
docker-compose restart postgres

# ดู logs
docker logs virtual-tryon-db
```

---

## 💰 Cost Estimation

### Monthly Costs (Singapore Region)
```
t3.small:  ~$15-20/month
t3.medium: ~$30-40/month
t3.large:  ~$60-80/month

+ EBS Storage (20GB): ~$2/month
+ Data Transfer: ~$0.09/GB
+ Elastic IP (if used): $3.60/month (if not attached)
```

---

## 🎯 Production Checklist

- [ ] EC2 instance running
- [ ] Security Group configured
- [ ] Docker & Docker Compose installed
- [ ] Application deployed
- [ ] Database migrated & seeded
- [ ] Nginx configured
- [ ] SSL certificate installed
- [ ] Domain name pointed to EC2
- [ ] Backup strategy in place
- [ ] Monitoring setup
- [ ] Auto-scaling configured (optional)
- [ ] CloudWatch alarms set (optional)

---

## 📞 Quick Commands Reference

```bash
# Start application
docker-compose -f docker-compose.full.yml up -d

# Stop application
docker-compose -f docker-compose.full.yml down

# View logs
docker-compose -f docker-compose.full.yml logs -f

# Restart application
docker-compose -f docker-compose.full.yml restart

# Update application
git pull && docker-compose -f docker-compose.full.yml up -d --build

# Backup database
docker exec virtual-tryon-db pg_dump -U postgres virtual_tryon > backup.sql

# SSH to EC2
ssh -i "your-key.pem" ec2-user@your-ec2-ip
```

---

## 🔗 Useful Links

- [AWS EC2 Documentation](https://docs.aws.amazon.com/ec2/)
- [Docker Documentation](https://docs.docker.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Let's Encrypt](https://letsencrypt.org/)

---

**Happy Deploying to AWS! 🚀☁️**
