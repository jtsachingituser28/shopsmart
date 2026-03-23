# ShopSmart — Clothing Product Discovery App

> Full Stack Web App | React + Material UI + Spring Boot + MySQL

---

## 📁 Project Structure

```
ShopSmart/
├── frontend/          ← React App (Port 3000)
│   ├── src/
│   │   ├── components/   Navbar, ProductCard
│   │   ├── pages/        Home, Products, ProductDetail, Cart
│   │   ├── context/      CartContext (global state)
│   │   └── services/     api.js (Axios calls)
│   └── package.json
│
└── backend/           ← Spring Boot API (Port 8080)
    └── src/main/java/com/shopsmart/
        ├── model/        Product, Category, Review
        ├── repository/   JPA Repositories
        ├── service/      Business Logic
        ├── controller/   REST API Endpoints
        ├── dto/          Data Transfer Objects
        └── config/       DataSeeder (auto-populates DB)
```

---

## ⚙️ Prerequisites

| Tool | Download |
|---|---|
| Node.js (v18+) | https://nodejs.org |
| Java JDK 17+ | https://www.oracle.com/java/technologies/downloads/ |
| Maven | https://maven.apache.org/download.cgi |
| MySQL | https://dev.mysql.com/downloads/installer/ |

---

## 🗄️ Step 1 — Setup MySQL Database

Open MySQL and run:
```sql
CREATE DATABASE shopsmart;
```

Then update `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

## 🚀 Step 2 — Run Backend (Spring Boot)

Open VS Code terminal:
```bash
cd "ShopSmart/backend"
mvnw spring-boot:run
```

Backend runs on → http://localhost:8080

✅ Database is auto-seeded with 12 products on first run!

---

## 🎨 Step 3 — Run Frontend (React)

Open a NEW terminal:
```bash
cd "ShopSmart/frontend"
npm install
npm start
```

Frontend runs on → http://localhost:3000

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Get all products (filter, sort, paginate) |
| GET | /api/products/{id} | Get product by ID |
| GET | /api/products/search?q= | Search products |
| GET | /api/products/{id}/reviews | Get product reviews |
| GET | /api/categories | Get all categories |

### Query Parameters for /api/products:
| Param | Example | Description |
|---|---|---|
| category | Tops | Filter by category |
| search | blazer | Search by name |
| minPrice | 1000 | Minimum price |
| maxPrice | 5000 | Maximum price |
| sort | price_asc | Sort order |
| page | 0 | Page number |
| size | 12 | Items per page |

---

## ✨ Features

### Frontend
- ✅ Luxury fashion UI with Playfair Display + DM Sans fonts
- ✅ Animated hero section with floating elements
- ✅ Product grid with hover effects & quick-add to cart
- ✅ Product detail page with image gallery
- ✅ Sidebar filters (category, price range, sort)
- ✅ Global cart with quantity controls
- ✅ Order summary with promo code field
- ✅ Fully responsive (mobile + desktop)
- ✅ Works offline with mock data (no backend needed)

### Backend
- ✅ REST API with Spring Boot
- ✅ MySQL with JPA/Hibernate
- ✅ Pagination & filtering
- ✅ Auto data seeding on startup
- ✅ CORS enabled for frontend

---

## 👨‍💻 Author

**Sachin Thiagarajan**
Sri Krishna College of Engineering and Technology | 08/2025 – 10/2025
