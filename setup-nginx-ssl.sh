#!/bin/bash

# Setup Nginx and SSL for Virtual Try-On on EC2
# Run this script after deploying the application

set -e

echo "🔒 Setting up Nginx and SSL"
echo "============================"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

print_success() { echo -e "${GREEN}✅ $1${NC}"; }
print_info() { echo -e "${YELLOW}ℹ️  $1${NC}"; }
print_error() { echo -e "${RED}❌ $1${NC}"; }

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    print_error "Please run as root or with sudo"
    exit 1
fi

# Get domain name
read -p "Enter your domain name (e.g., example.com): " DOMAIN
read -p "Enter your email for SSL certificate: " EMAIL

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
    print_error "Domain and email are required"
    exit 1
fi

# Install Nginx
print_info "Installing Nginx..."
if [ -f /etc/redhat-release ]; then
    # Amazon Linux
    dnf install nginx -y
elif [ -f /etc/lsb-release ]; then
    # Ubuntu
    apt install nginx -y
fi
print_success "Nginx installed"

# Start and enable Nginx
systemctl start nginx
systemctl enable nginx
print_success "Nginx started and enabled"

# Create Nginx configuration
print_info "Creating Nginx configuration..."
cat > /etc/nginx/conf.d/virtual-tryon.conf << 'EOF'
upstream virtual_tryon_app {
    server localhost:3000;
    keepalive 64;
}

server {
    listen 80;
    listen [::]:80;
    server_name DOMAIN_PLACEHOLDER;

    location / {
        proxy_pass http://virtual_tryon_app;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location /_next/static {
        proxy_pass http://virtual_tryon_app;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Replace domain placeholder
sed -i "s/DOMAIN_PLACEHOLDER/$DOMAIN/g" /etc/nginx/conf.d/virtual-tryon.conf
print_success "Nginx configuration created"

# Test Nginx configuration
print_info "Testing Nginx configuration..."
nginx -t
print_success "Nginx configuration is valid"

# Restart Nginx
systemctl restart nginx
print_success "Nginx restarted"

# Install Certbot
print_info "Installing Certbot..."
if [ -f /etc/redhat-release ]; then
    dnf install certbot python3-certbot-nginx -y
elif [ -f /etc/lsb-release ]; then
    apt install certbot python3-certbot-nginx -y
fi
print_success "Certbot installed"

# Get SSL certificate
print_info "Obtaining SSL certificate..."
certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos --email "$EMAIL" --redirect

if [ $? -eq 0 ]; then
    print_success "SSL certificate obtained successfully"
else
    print_error "Failed to obtain SSL certificate"
    print_info "Make sure:"
    print_info "1. Domain DNS points to this EC2 instance"
    print_info "2. Port 80 and 443 are open in Security Group"
    exit 1
fi

# Setup auto-renewal
print_info "Setting up SSL auto-renewal..."
systemctl enable certbot-renew.timer 2>/dev/null || crontab -l 2>/dev/null | { cat; echo "0 0,12 * * * certbot renew --quiet"; } | crontab -
print_success "SSL auto-renewal configured"

# Configure firewall (if firewalld is running)
if systemctl is-active --quiet firewalld; then
    print_info "Configuring firewall..."
    firewall-cmd --permanent --add-service=http
    firewall-cmd --permanent --add-service=https
    firewall-cmd --reload
    print_success "Firewall configured"
fi

# Final test
print_info "Testing HTTPS..."
sleep 5
if curl -f -k "https://$DOMAIN" > /dev/null 2>&1; then
    print_success "HTTPS is working!"
else
    print_info "HTTPS test inconclusive, please check manually"
fi

echo ""
echo "============================"
print_success "Setup completed!"
echo ""
print_info "Your application is now available at:"
echo "  🌐 https://$DOMAIN"
echo ""
print_info "SSL certificate will auto-renew"
print_info "Certificate expires in 90 days"
echo ""
print_info "Useful commands:"
echo "  Check Nginx status:  systemctl status nginx"
echo "  Restart Nginx:       systemctl restart nginx"
echo "  View Nginx logs:     tail -f /var/log/nginx/error.log"
echo "  Renew SSL manually:  certbot renew"
echo "============================"
