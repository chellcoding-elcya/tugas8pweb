# 📦 API Products - NestJS + MongoDB Atlas

API RESTful untuk manajemen produk menggunakan **NestJS** dan **MongoDB Atlas (Mongoose)**.

---

## 🗂️ Struktur Project

```
nestjs-products-api/
├── src/
│   ├── common/
│   │   └── filters/
│   │       └── http-exception.filter.ts   # Global error handler
│   ├── products/
│   │   ├── dto/
│   │   │   ├── create-product.dto.ts      # DTO untuk create
│   │   │   └── update-product.dto.ts      # DTO untuk update
│   │   ├── product.schema.ts              # Mongoose schema
│   │   ├── products.controller.ts         # HTTP endpoints
│   │   ├── products.service.ts            # Business logic
│   │   └── products.module.ts             # Feature module
│   ├── app.module.ts                      # Root module
│   └── main.ts                            # Entry point
├── .env                                   # Environment variables
├── .env.example                           # Contoh .env
├── package.json
└── tsconfig.json
```

---

## ⚙️ Setup & Instalasi

### 1. Install Dependencies
```bash
npm install
```

### 2. Konfigurasi MongoDB Atlas

1. Buka [MongoDB Atlas](https://cloud.mongodb.com)
2. Buat cluster baru (pilih Free Tier)
3. Buat database user (Database Access)
4. Whitelist IP Address (Network Access → Add `0.0.0.0/0` untuk development)
5. Dapatkan connection string: **Connect → Drivers → Copy string**

### 3. Konfigurasi .env
```bash
cp .env.example .env
```
Edit `.env` dan isi dengan connection string MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/products-db?retryWrites=true&w=majority
PORT=3000
```

### 4. Jalankan Aplikasi
```bash
# Development mode (hot reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

---

## 📡 Endpoints API

### Base URL: `http://localhost:3000`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/products` | Menambah produk baru |
| GET | `/products` | Mendapatkan semua produk |
| GET | `/products/:id` | Mendapatkan produk by ID |
| PUT | `/products/:id` | Mengupdate produk |
| DELETE | `/products/:id` | Menghapus produk |
| GET | `/products/search?q=keyword` | Mencari produk |

---

## 📋 Struktur Data Product

```json
{
  "name": "string (required, min 2, max 100 karakter)",
  "price": "number (required, min 0)",
  "description": "string (optional, max 500 karakter)",
  "category": "string (optional)",
  "stock": "number (optional, default: 0)",
  "isAvailable": "boolean (optional, default: true)"
}
```

---

## 🧪 Contoh Request & Response

### POST /products — Tambah Produk
**Request:**
```json
{
  "name": "Laptop ASUS VivoBook",
  "price": 8500000,
  "description": "Laptop tipis dan ringan untuk produktivitas",
  "category": "Elektronik",
  "stock": 10,
  "isAvailable": true
}
```

**Response (201 Created):**
```json
{
  "statusCode": 201,
  "message": "Produk berhasil ditambahkan",
  "data": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Laptop ASUS VivoBook",
    "price": 8500000,
    "description": "Laptop tipis dan ringan untuk produktivitas",
    "category": "Elektronik",
    "stock": 10,
    "isAvailable": true,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### GET /products — Semua Produk
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "message": "Berhasil mendapatkan semua produk",
  "total": 2,
  "data": [...]
}
```

---

### GET /products/:id — Produk by ID
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "message": "Berhasil mendapatkan produk",
  "data": { ... }
}
```

**Response (404 Not Found):**
```json
{
  "statusCode": 404,
  "error": "Not Found",
  "message": "Produk dengan ID '64f1...' tidak ditemukan",
  "path": "/products/64f1...",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### PUT /products/:id — Update Produk
**Request (hanya field yang ingin diupdate):**
```json
{
  "price": 9000000,
  "stock": 5
}
```

**Response (200 OK):**
```json
{
  "statusCode": 200,
  "message": "Produk berhasil diupdate",
  "data": { ... }
}
```

---

### DELETE /products/:id — Hapus Produk
**Response (200 OK):**
```json
{
  "statusCode": 200,
  "message": "Produk 'Laptop ASUS VivoBook' berhasil dihapus",
  "data": { ... }
}
```

---

### GET /products/search?q=keyword — Cari Produk
**Request:**
```
GET /products/search?q=laptop
```

**Response (200 OK):**
```json
{
  "statusCode": 200,
  "message": "Hasil pencarian untuk keyword: \"laptop\"",
  "total": 1,
  "data": [...]
}
```

---

## ❌ Error Handling

| Status | Keterangan |
|--------|-----------|
| `400 Bad Request` | Data tidak valid, ID format salah, field wajib kosong |
| `404 Not Found` | Produk dengan ID tidak ditemukan |
| `500 Internal Server Error` | Kesalahan server |

**Contoh Response Error (400):**
```json
{
  "statusCode": 400,
  "error": "Bad Request",
  "message": ["Nama produk wajib diisi", "Harga tidak boleh negatif"],
  "path": "/products",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## 🔧 Testing dengan Thunder Client / Postman

Import collection berikut atau buat request manual:

1. **Tambah Produk:** `POST http://localhost:3000/products`
2. **Lihat Semua:** `GET http://localhost:3000/products`
3. **Lihat Satu:** `GET http://localhost:3000/products/{id}`
4. **Update:** `PUT http://localhost:3000/products/{id}`
5. **Hapus:** `DELETE http://localhost:3000/products/{id}`
6. **Cari:** `GET http://localhost:3000/products/search?q=laptop`
