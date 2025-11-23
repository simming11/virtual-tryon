# 📡 API Documentation

REST API endpoints สำหรับ Virtual Try-On application

## Base URL

```
Development: http://localhost:3000/api
Production: https://yourdomain.com/api
```

## 📋 Table of Contents

1. [Avatars API](#avatars-api)
2. [Shirts API](#shirts-api)
3. [Error Handling](#error-handling)
4. [Examples](#examples)

---

## 👤 Avatars API

### GET /api/avatars

ดึงข้อมูล avatars ทั้งหมด

**Request:**
```http
GET /api/avatars
```

**Response:**
```json
[
  {
    "id": "clx123abc",
    "name": "Avatar 1",
    "height": 170,
    "weight": 65,
    "gender": "male",
    "createdAt": "2025-11-23T07:00:00.000Z",
    "updatedAt": "2025-11-23T07:00:00.000Z",
    "userId": null
  }
]
```

**Status Codes:**
- `200 OK` - Success
- `500 Internal Server Error` - Server error

---

### POST /api/avatars

สร้าง avatar ใหม่

**Request:**
```http
POST /api/avatars
Content-Type: application/json

{
  "name": "My Avatar",
  "height": 175,
  "weight": 70,
  "gender": "male"
}
```

**Request Body:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | ชื่อ avatar |
| height | number | Yes | ส่วนสูง (cm) |
| weight | number | Yes | น้ำหนัก (kg) |
| gender | string | No | เพศ (default: "unisex") |

**Response:**
```json
{
  "id": "clx456def",
  "name": "My Avatar",
  "height": 175,
  "weight": 70,
  "gender": "male",
  "createdAt": "2025-11-23T07:30:00.000Z",
  "updatedAt": "2025-11-23T07:30:00.000Z",
  "userId": null
}
```

**Status Codes:**
- `200 OK` - Avatar created successfully
- `400 Bad Request` - Invalid input
- `500 Internal Server Error` - Server error

**Validation Rules:**
- `height`: 100-250 cm
- `weight`: 30-200 kg
- `gender`: "male", "female", or "unisex"

---

## 👕 Shirts API

### GET /api/shirts

ดึงข้อมูลเสื้อทั้งหมด

**Request:**
```http
GET /api/shirts
```

**Response:**
```json
[
  {
    "id": "clx789ghi",
    "name": "เสื้อยืดสีน้ำเงิน",
    "description": "เสื้อยืดคอกลมสีน้ำเงินสดใส สไตล์แคชชวล",
    "imageUrl": null,
    "modelUrl": null,
    "color": "#4A90E2",
    "size": "M",
    "category": "casual",
    "createdAt": "2025-11-23T07:00:00.000Z",
    "updatedAt": "2025-11-23T07:00:00.000Z"
  }
]
```

**Status Codes:**
- `200 OK` - Success
- `500 Internal Server Error` - Server error

---

### POST /api/shirts

สร้างเสื้อใหม่

**Request:**
```http
POST /api/shirts
Content-Type: application/json

{
  "name": "เสื้อยืดสีฟ้า",
  "description": "เสื้อยืดสีฟ้าสวยงาม",
  "color": "#87CEEB",
  "size": "L",
  "category": "casual",
  "imageUrl": "https://example.com/image.jpg",
  "modelUrl": "https://example.com/model.glb"
}
```

**Request Body:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | ชื่อเสื้อ |
| description | string | No | รายละเอียด |
| color | string | No | สีเสื้อ (hex, default: "#ffffff") |
| size | string | No | ขนาด (default: "M") |
| category | string | No | หมวดหมู่ (default: "casual") |
| imageUrl | string | No | URL รูปภาพ |
| modelUrl | string | No | URL 3D model |

**Response:**
```json
{
  "id": "clx012jkl",
  "name": "เสื้อยืดสีฟ้า",
  "description": "เสื้อยืดสีฟ้าสวยงาม",
  "imageUrl": "https://example.com/image.jpg",
  "modelUrl": "https://example.com/model.glb",
  "color": "#87CEEB",
  "size": "L",
  "category": "casual",
  "createdAt": "2025-11-23T07:45:00.000Z",
  "updatedAt": "2025-11-23T07:45:00.000Z"
}
```

**Status Codes:**
- `200 OK` - Shirt created successfully
- `400 Bad Request` - Invalid input
- `500 Internal Server Error` - Server error

**Validation Rules:**
- `color`: Valid hex color (e.g., "#FFFFFF")
- `size`: "XS", "S", "M", "L", "XL", "XXL"
- `category`: "casual", "formal", "sport", etc.

---

## ❌ Error Handling

### Error Response Format

```json
{
  "error": "Error message description"
}
```

### Common Error Codes

| Status Code | Description |
|-------------|-------------|
| 400 | Bad Request - Invalid input data |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

### Error Examples

**400 Bad Request:**
```json
{
  "error": "Invalid height value. Must be between 100-250 cm"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Failed to fetch avatars"
}
```

---

## 💡 Examples

### cURL Examples

**Get all avatars:**
```bash
curl http://localhost:3000/api/avatars
```

**Create new avatar:**
```bash
curl -X POST http://localhost:3000/api/avatars \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Avatar",
    "height": 175,
    "weight": 70,
    "gender": "male"
  }'
```

**Get all shirts:**
```bash
curl http://localhost:3000/api/shirts
```

**Create new shirt:**
```bash
curl -X POST http://localhost:3000/api/shirts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "เสื้อยืดสีฟ้า",
    "description": "เสื้อยืดสวยๆ",
    "color": "#87CEEB",
    "size": "M",
    "category": "casual"
  }'
```

### JavaScript/TypeScript Examples

**Fetch avatars:**
```typescript
const response = await fetch('http://localhost:3000/api/avatars')
const avatars = await response.json()
console.log(avatars)
```

**Create avatar:**
```typescript
const response = await fetch('http://localhost:3000/api/avatars', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'My Avatar',
    height: 175,
    weight: 70,
    gender: 'male'
  })
})
const avatar = await response.json()
console.log(avatar)
```

**Fetch shirts:**
```typescript
const response = await fetch('http://localhost:3000/api/shirts')
const shirts = await response.json()
console.log(shirts)
```

**Create shirt:**
```typescript
const response = await fetch('http://localhost:3000/api/shirts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'เสื้อยืดสีฟ้า',
    description: 'เสื้อยืดสวยงาม',
    color: '#87CEEB',
    size: 'L',
    category: 'casual'
  })
})
const shirt = await response.json()
console.log(shirt)
```

### Python Examples

```python
import requests
import json

# Get avatars
response = requests.get('http://localhost:3000/api/avatars')
avatars = response.json()
print(avatars)

# Create avatar
data = {
    'name': 'My Avatar',
    'height': 175,
    'weight': 70,
    'gender': 'male'
}
response = requests.post(
    'http://localhost:3000/api/avatars',
    headers={'Content-Type': 'application/json'},
    data=json.dumps(data)
)
avatar = response.json()
print(avatar)
```

---

## 🔐 Authentication

**Note:** ปัจจุบัน API ยังไม่มีระบบ authentication 

สำหรับ production ควรเพิ่ม:
- JWT tokens
- API keys
- Rate limiting
- CORS configuration

---

## 📊 Rate Limiting

**Current:** ไม่มี rate limiting

**Recommended for Production:**
- 100 requests per minute per IP
- 1000 requests per hour per IP

---

## 🔄 Versioning

**Current Version:** v1 (no versioning in URL)

**Future:** `/api/v2/avatars`

---

## 📞 Support

หากมีคำถามเกี่ยวกับ API:
- เปิด issue บน GitHub
- ดู source code ใน `/app/api`
- ติดต่อ development team

---

**Happy Coding! 🚀**
