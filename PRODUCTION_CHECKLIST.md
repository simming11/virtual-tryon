# ✅ Production Deployment Checklist

## 🎯 Pre-Deployment

### AWS Setup
- [ ] AWS Account created
- [ ] EC2 instance launched (t3.medium or higher)
- [ ] Security Group configured
  - [ ] Port 22 (SSH) - Your IP only
  - [ ] Port 80 (HTTP) - 0.0.0.0/0
  - [ ] Port 443 (HTTPS) - 0.0.0.0/0
  - [ ] Port 3000 (App) - 0.0.0.0/0 (temporary)
- [ ] Key pair created and downloaded
- [ ] Elastic IP allocated (optional but recommended)

### Domain & DNS
- [ ] Domain name registered
- [ ] DNS A record pointing to EC2 IP
- [ ] DNS propagated (check with `nslookup your-domain.com`)

### Code Repository
- [ ] Code pushed to Git repository
- [ ] Repository is accessible from EC2
- [ ] `.env` file NOT committed (in .gitignore)

---

## 🚀 Deployment Steps

### Initial Setup
- [ ] SSH connection to EC2 working
- [ ] System packages updated
- [ ] Docker installed
- [ ] Docker Compose installed
- [ ] Git installed
- [ ] User added to docker group

### Application Deployment
- [ ] Repository cloned
- [ ] `.env` file created with correct values
- [ ] Docker containers built
- [ ] Docker containers running
- [ ] Database migrations executed
- [ ] Database seeded with initial data
- [ ] Application accessible on port 3000

### Testing
- [ ] Can access http://EC2_IP:3000
- [ ] 3D avatar loads correctly
- [ ] Sliders work (height/weight)
- [ ] Shirt color selection works
- [ ] API endpoints responding
  - [ ] GET /api/avatars
  - [ ] GET /api/shirts
- [ ] No console errors in browser

---

## 🔒 Security & Production Setup

### Nginx Setup
- [ ] Nginx installed
- [ ] Nginx configuration created
- [ ] Nginx configuration tested (`nginx -t`)
- [ ] Nginx running and enabled

### SSL Certificate
- [ ] Certbot installed
- [ ] SSL certificate obtained
- [ ] HTTPS working
- [ ] HTTP redirects to HTTPS
- [ ] SSL auto-renewal configured

### Security Headers
- [ ] X-Frame-Options set
- [ ] X-Content-Type-Options set
- [ ] X-XSS-Protection set
- [ ] Content-Security-Policy configured

### Firewall
- [ ] Firewall configured (if using firewalld/ufw)
- [ ] Only necessary ports open
- [ ] SSH restricted to specific IPs (recommended)

---

## 🔧 Configuration

### Environment Variables
- [ ] DATABASE_URL correct
- [ ] NEXT_PUBLIC_APP_URL uses HTTPS
- [ ] NODE_ENV set to production
- [ ] No sensitive data in code

### Database
- [ ] PostgreSQL password changed from default
- [ ] Database backups configured
- [ ] Connection pooling configured
- [ ] Database accessible only from app container

### Application
- [ ] Next.js in production mode
- [ ] Static files cached properly
- [ ] Gzip compression enabled
- [ ] Error logging configured

---

## 📊 Monitoring & Maintenance

### Logging
- [ ] Application logs accessible
- [ ] Nginx logs accessible
- [ ] Database logs accessible
- [ ] Log rotation configured

### Monitoring
- [ ] CloudWatch metrics enabled (optional)
- [ ] Uptime monitoring setup (optional)
- [ ] Error tracking setup (optional)
- [ ] Performance monitoring (optional)

### Backups
- [ ] Database backup script created
- [ ] Backup schedule configured
- [ ] Backup restoration tested
- [ ] Backups stored securely

### Updates
- [ ] Update procedure documented
- [ ] Rollback procedure documented
- [ ] Maintenance window planned

---

## 🎨 Performance Optimization

### Caching
- [ ] Static files cached
- [ ] Browser caching configured
- [ ] CDN setup (optional)

### Database
- [ ] Database indexes created
- [ ] Query performance optimized
- [ ] Connection pooling enabled

### Application
- [ ] Images optimized
- [ ] Code minified
- [ ] Bundle size optimized

---

## 📱 User Experience

### Testing
- [ ] Tested on Chrome
- [ ] Tested on Firefox
- [ ] Tested on Safari
- [ ] Tested on mobile devices
- [ ] WebGL support verified

### Performance
- [ ] Page load time < 3 seconds
- [ ] 3D rendering smooth
- [ ] No lag when adjusting sliders
- [ ] API responses < 500ms

---

## 📝 Documentation

### Technical Documentation
- [ ] README.md updated
- [ ] API documentation complete
- [ ] Deployment guide available
- [ ] Architecture documented

### Operational Documentation
- [ ] Runbook created
- [ ] Troubleshooting guide available
- [ ] Contact information documented
- [ ] Escalation procedures defined

---

## 🔄 Post-Deployment

### Verification
- [ ] Application accessible via domain
- [ ] HTTPS working
- [ ] All features functional
- [ ] No errors in logs
- [ ] Performance acceptable

### Communication
- [ ] Stakeholders notified
- [ ] Documentation shared
- [ ] Support team briefed
- [ ] Users informed (if applicable)

### Monitoring
- [ ] Monitor for 24 hours
- [ ] Check error rates
- [ ] Monitor resource usage
- [ ] Review user feedback

---

## 🚨 Emergency Procedures

### Rollback Plan
- [ ] Previous version tagged
- [ ] Rollback procedure tested
- [ ] Database migration rollback plan
- [ ] Downtime communication plan

### Incident Response
- [ ] On-call schedule defined
- [ ] Incident response plan documented
- [ ] Communication channels established
- [ ] Escalation contacts available

---

## 💰 Cost Optimization

### AWS Resources
- [ ] Right-sized instance type
- [ ] Reserved instances considered (for long-term)
- [ ] Unused resources terminated
- [ ] Cost alerts configured

### Monitoring
- [ ] AWS Cost Explorer reviewed
- [ ] Budget alerts set
- [ ] Resource utilization monitored
- [ ] Optimization opportunities identified

---

## ✨ Optional Enhancements

### Advanced Features
- [ ] Auto-scaling configured
- [ ] Load balancer setup
- [ ] Multi-AZ deployment
- [ ] Read replicas for database

### DevOps
- [ ] CI/CD pipeline setup
- [ ] Automated testing
- [ ] Infrastructure as Code (Terraform/CloudFormation)
- [ ] Container orchestration (ECS/EKS)

### Security
- [ ] WAF configured
- [ ] DDoS protection enabled
- [ ] Security scanning automated
- [ ] Penetration testing completed

---

## 📋 Sign-off

### Deployment Team
- [ ] Developer approved
- [ ] DevOps approved
- [ ] Security approved
- [ ] Product owner approved

### Go-Live
- [ ] All critical items checked
- [ ] All blockers resolved
- [ ] Support team ready
- [ ] Monitoring active

**Deployment Date:** _______________

**Deployed By:** _______________

**Approved By:** _______________

---

## 📞 Support Contacts

**Technical Issues:**
- Developer: _______________
- DevOps: _______________

**AWS Issues:**
- AWS Support: _______________

**Emergency:**
- On-call: _______________

---

**Notes:**
_Add any deployment-specific notes here_

---

✅ **Checklist Complete!** Ready for production deployment! 🚀
