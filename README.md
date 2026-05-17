# E-Commerce Alat Kecantikan 💄

Website E-Commerce sederhana untuk penjualan alat kecantikan yang dibangun dengan **Node.js** (Backend) dan **AstroJS** (Frontend).

---

## 📋 Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Struktur Proyek](#struktur-proyek)
- [Setup & Instalasi](#setup--instalasi)
- [Cara Menjalankan](#cara-menjalankan)
- [Fitur Utama](#fitur-utama)
- [Struktur Database](#struktur-database)
- [API Endpoints](#api-endpoints)
- [Halaman-Halaman](#halaman-halaman)
- [Tim Pengembang](#tim-pengembang)

---

## 🎯 Tentang Proyek

**E-Commerce Alat Kecantikan** adalah proyek UAS Pemrograman Web Semester 3 yang menghadirkan platform e-commerce untuk penjualan produk alat kecantikan. Proyek ini dikerjakan secara berkelompok dengan pembagian peran: UI/UX Designer, Frontend Developer, dan Backend Developer.

### Tema: Alat Kecantikan
Toko online yang menyediakan berbagai produk alat kecantikan berkualitas dengan sistem manajemen inventori dan transaksi penjualan yang lengkap.

---

## 🛠️ Teknologi yang Digunakan

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5.2.1
- **Database**: MySQL
- **Dependencies**:
  - `cors`: Cross-Origin Resource Sharing
  - `dotenv`: Environment variable management
  - `express`: Web framework
  - `mysql2`: MySQL database driver
- **DevDependencies**: nodemon (development server)

### Frontend
- **Framework**: AstroJS 5.16.9
- **Styling**: TailwindCSS 4.1.18
- **Language**: TypeScript
- **Build Tool**: Vite (via AstroJS)

---

## 📁 Struktur Proyek

```
UAS/
├── BACKEND/
│   ├── app.js                          # Main application file
│   ├── package.json
│   ├── config/
│   │   └── db.js                       # Database configuration
│   ├── controllers/
│   │   ├── categoryController.js       # Category management logic
│   │   ├── customerController.js       # Customer management logic
│   │   ├── databaseController.js       # Database operations
│   │   ├── orderController.js          # Order management logic
│   │   ├── orderDetailController.js    # Order detail management
│   │   └── productController.js        # Product management logic
│   └── routes/
│       ├── categoryRoutes.js
│       ├── customerRoutes.js
│       ├── databaseRoutes.js
│       ├── orderRoutes.js
│       ├── orderDetailRoutes.js
│       └── productRoutes.js
│
├── FRONTEND/
│   ├── package.json
│   ├── astro.config.mjs
│   ├── tsconfig.json
│   ├── public/                         # Static assets
│   └── src/
│       ├── assets/                     # Images, fonts, etc
│       ├── components/
│       │   ├── CategoryNav.astro       # Category navigation
│       │   ├── Footer.astro
│       │   ├── Navbar.astro            # Main navigation
│       │   └── Welcome.astro
│       ├── layouts/
│       │   ├── MainLayout.astro        # Public layout
│       │   └── adminLayout.astro       # Admin layout
│       ├── pages/
│       │   ├── index.astro             # Homepage
│       │   ├── about.astro
│       │   ├── contact.astro
│       │   ├── chart.astro
│       │   ├── categories/             # Public category pages
│       │   │   ├── index.astro
│       │   │   └── [id].astro
│       │   ├── product/                # Public product pages
│       │   │   ├── index.astro
│       │   │   └── [id].astro
│       │   └── admin/                  # Admin dashboard pages
│       │       ├── dashboard.astro
│       │       ├── categories/         # Admin category CRUD
│       │       ├── products/           # Admin product CRUD
│       │       ├── customers/          # Admin customer CRUD
│       │       └── penjualan/          # Admin sales/order CRUD
│       └── styles/
│           └── global.css
│
└── README.md
```

---

## 🚀 Setup & Instalasi

### Prasyarat
- Node.js (v14 atau lebih tinggi)
- MySQL Server
- Git

### Backend Setup

1. **Navigasi ke folder backend**
   ```bash
   cd BACKEND
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Buat file `.env`** di folder BACKEND
   ```
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=ecommerce_kecantikan
   ```

4. **Setup Database**
   - Buat database baru di MySQL
   - Import schema dari backend atau jalankan migration jika tersedia

### Frontend Setup

1. **Navigasi ke folder frontend**
   ```bash
   cd FRONTEND
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Konfigurasi API URL** (jika diperlukan)
   - Update base URL untuk fetch API sesuai dengan backend URL

---

## 💻 Cara Menjalankan

### Menjalankan Backend
```bash
cd BACKEND
npm start
```
Server akan berjalan di `http://localhost:3000`

### Menjalankan Frontend
```bash
cd FRONTEND
npm run dev
```
Frontend akan berjalan di `http://localhost:3000` (atau port yang ditentukan)

### Build untuk Production

**Backend** - Backend siap digunakan setelah `npm start`

**Frontend** - Build static files
```bash
cd FRONTEND
npm run build
```

Preview build:
```bash
npm run preview
```

---

## ✨ Fitur Utama

### 👥 Halaman Public (User)
1. **Homepage**
   - Tampilan awal dengan informasi tentang toko
   - Navigasi utama

2. **Daftar Kategori**
   - Menampilkan semua kategori produk alat kecantikan:
     - AC (Alat Cukur)
     - BC (Brush Cosmetics)
     - CL (Cleansing)
     - HC (Hair Care)
     - LC (Lip Care)
     - MK (Makeup)
     - MW (Makeup Wipes)
     - SC (Skincare)
     - SK (Sunscreen/Krim)

3. **Detail Kategori & List Produk**
   - Tampilan produk berdasarkan kategori
   - Filter dan pencarian produk

4. **Detail Produk**
   - Informasi lengkap produk
   - Harga, deskripsi, dan spesifikasi

5. **About & Contact**
   - Informasi tentang toko
   - Halaman kontak

### 🔧 Halaman Admin (Administrator)
1. **Dashboard**
   - Overview statistik penjualan
   - Chart dan analytics

2. **Manajemen Kategori (CRUD)**
   - Tambah kategori baru
   - Edit kategori
   - Hapus kategori
   - Lihat daftar kategori

3. **Manajemen Produk (CRUD)**
   - Tambah produk baru
   - Edit detail produk
   - Hapus produk
   - Lihat daftar produk

4. **Manajemen Customer (CRUD)**
   - Tambah customer baru
   - Edit data customer
   - Hapus customer
   - Lihat daftar customer

5. **Manajemen Transaksi Penjualan (CRUD)**
   - Buat order/transaksi baru
   - Edit order
   - Hapus order
   - Lihat daftar transaksi penjualan
   - Detail penjualan (order details)

---

## 🗄️ Struktur Database

### Tabel Utama
1. **product_categories**
   - Menyimpan kategori produk

2. **products**
   - Menyimpan data produk
   - Foreign key ke product_categories

3. **customer**
   - Menyimpan data customer/pelanggan

4. **penjualan** (Orders/Transactions)
   - Menyimpan data transaksi penjualan
   - Foreign key ke customer

5. **detail_penjualan** (Order Details)
   - Menyimpan detail setiap transaksi
   - Foreign key ke penjualan dan products

---

## 📡 API Endpoints

### Categories
- `GET /categories` - Ambil semua kategori
- `GET /categories/:id` - Ambil kategori by ID
- `POST /categories` - Buat kategori baru
- `PUT /categories/:id` - Update kategori
- `DELETE /categories/:id` - Hapus kategori

### Products
- `GET /products` - Ambil semua produk
- `GET /products/:id` - Ambil produk by ID
- `POST /products` - Buat produk baru
- `PUT /products/:id` - Update produk
- `DELETE /products/:id` - Hapus produk

### Customers
- `GET /customers` - Ambil semua customer
- `GET /customers/:id` - Ambil customer by ID
- `POST /customers` - Buat customer baru
- `PUT /customers/:id` - Update customer
- `DELETE /customers/:id` - Hapus customer

### Orders (Penjualan)
- `GET /orders` - Ambil semua order
- `GET /orders/:id` - Ambil order by ID
- `POST /orders` - Buat order baru
- `PUT /orders/:id` - Update order
- `DELETE /orders/:id` - Hapus order

### Order Details
- `GET /order-details` - Ambil semua detail order
- `GET /order-details/:id` - Ambil detail order by ID
- `POST /order-details` - Buat detail order
- `PUT /order-details/:id` - Update detail order
- `DELETE /order-details/:id` - Hapus detail order

### Profile
- `GET /profile` - Ambil biodata developer

---

## 📄 Halaman-Halaman

### Public Pages
| Halaman | Route | Deskripsi |
|---------|-------|-----------|
| Homepage | `/` | Halaman utama |
| About | `/about` | Tentang toko |
| Contact | `/contact` | Kontak |
| Chart | `/chart` | Analytics/Chart |
| Daftar Kategori | `/categories` | Semua kategori produk |
| Detail Kategori | `/categories/[id]` | Detail kategori & produk |
| Produk Per Kategori | `/categories/[id]/products` | Lihat produk di kategori |
| Daftar Produk | `/product` | Semua produk |
| Detail Produk | `/product/[id]` | Detail produk |

### Admin Pages
| Halaman | Route | Deskripsi |
|---------|-------|-----------|
| Dashboard Admin | `/admin/dashboard` | Dashboard overview |
| Kategori List | `/admin/categories` | Daftar kategori |
| Buat Kategori | `/admin/categories/create` | Form tambah kategori |
| Edit Kategori | `/admin/categories/edit/[id]` | Form edit kategori |
| Produk List | `/admin/products` | Daftar produk |
| Buat Produk | `/admin/products/create` | Form tambah produk |
| Edit Produk | `/admin/products/edit/[id]` | Form edit produk |
| Customer List | `/admin/customers` | Daftar customer |
| Buat Customer | `/admin/customers/create` | Form tambah customer |
| Edit Customer | `/admin/customers/edit/[id]` | Form edit customer |
| Penjualan List | `/admin/penjualan` | Daftar transaksi |
| Buat Penjualan | `/admin/penjualan/create` | Form buat transaksi |
| Detail Penjualan | `/admin/penjualan/[id]` | Detail transaksi |

---

## 👥 Tim Pengembang

- **Backend Developer**: Sarah Nur Amalia
- **Frontend Developer**: [Nama Frontend Developer]
- **UI/UX Designer**: [Nama Designer]

**Tema**: E-Commerce Alat Kecantikan

---

## 📝 Catatan

- Proyek ini adalah bagian dari UAS Pemrograman Web Semester 3
- Frontend fokus pada UI/UX yang user-friendly dan responsif
- Backend menyediakan RESTful API yang stabil
- Komunikasi antara frontend dan backend melalui HTTP fetch API

---

## 📦 Lisensi

ISC

---

**Created**: 2026  
**Status**: Completed
