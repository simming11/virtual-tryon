#!/bin/bash

# Virtual Try-On EC2 Deployment Script
# This script automates the deployment process on EC2

set -e  # Exit on error

echo "🚀 Virtual Try-On EC2 Deployment Script"
echo "========================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ️  $1${NC}"
}

# Check if running on EC2
print_info "Checking environment..."

# Update system
print_info "Updating system packages..."
if [ -f /etc/redhat-release ]; then
    # Amazon Linux
    sudo dnf update -y
    print_success "System updated (Amazon Linux)"
elif [ -f /etc/lsb-release ]; then
    # Ubuntu
    sudo apt update && sudo apt upgrade -y
    print_success "System updated (Ubuntu)"
fi

# Install Docker
print_info "Installing Docker..."
if ! command -v docker &> /dev/null; then
    if [ -f /etc/redhat-release ]; then
        sudo dnf install docker -y
    else
        sudo apt install docker.io -y
    fi
    sudo systemctl start docker
    sudo systemctl enable docker
    sudo usermod -aG docker $USER
    print_success "Docker installed"
else
    print_success "Docker already installed"
fi

# Install Docker Compose
print_info "Installing Docker Compose..."
if ! command -v docker-compose &> /dev/null; then
    sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    print_success "Docker Compose installed"
else
    print_success "Docker Compose already installed"
fi

# Install Git
print_info "Installing Git..."
if ! command -v git &> /dev/null; then
    if [ -f /etc/redhat-release ]; then
        sudo dnf install git -y
    else
        sudo apt install git -y
    fi
    print_success "Git installed"
else
    print_success "Git already installed"
fi

# Clone or update repository
print_info "Setting up application..."
APP_DIR="$HOME/virtual-tryon"

if [ -d "$APP_DIR" ]; then
    print_info "Application directory exists, pulling latest changes..."
    cd "$APP_DIR"
    git pull origin main
else
    print_info "Cloning repository..."
    read -p "Enter your repository URL: " REPO_URL
    git clone "$REPO_URL" "$APP_DIR"
    cd "$APP_DIR"
fi

# Create .env file if not exists
if [ ! -f .env ]; then
    print_info "Creating .env file..."
    read -p "Enter your EC2 public IP or domain: " PUBLIC_URL
    
    cat > .env << EOF
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/virtual_tryon?schema=public
NEXT_PUBLIC_APP_URL=http://${PUBLIC_URL}:3000
NODE_ENV=production
EOF
    print_success ".env file created"
else
    print_success ".env file already exists"
fi

# Stop existing containers
print_info "Stopping existing containers..."
docker-compose -f docker-compose.full.yml down 2>/dev/null || true

# Build and start containers
print_info "Building and starting containers..."
docker-compose -f docker-compose.full.yml up -d --build

# Wait for containers to be ready
print_info "Waiting for containers to be ready..."
sleep 30

# Run database migrations
print_info "Running database migrations..."
docker exec virtual-tryon-app npx prisma migrate deploy || print_error "Migration failed (might be first run)"

# Seed database
print_info "Seeding database..."
docker exec virtual-tryon-app npm run seed || print_info "Seed might have already run"

# Check container status
print_info "Checking container status..."
docker ps

# Test application
print_info "Testing application..."
sleep 5
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    print_success "Application is running!"
else
    print_error "Application might not be ready yet, check logs with: docker-compose logs -f"
fi

echo ""
echo "========================================"
print_success "Deployment completed!"
echo ""
print_info "Next steps:"
echo "1. Configure your Security Group to allow port 3000"
echo "2. Access your app at: http://YOUR_EC2_IP:3000"
echo "3. (Optional) Setup Nginx and SSL"
echo ""
print_info "Useful commands:"
echo "  View logs:    docker-compose -f docker-compose.full.yml logs -f"
echo "  Stop app:     docker-compose -f docker-compose.full.yml down"
echo "  Restart app:  docker-compose -f docker-compose.full.yml restart"
echo ""
print_info "Note: You may need to logout and login again for Docker permissions to take effect"
echo "========================================"
