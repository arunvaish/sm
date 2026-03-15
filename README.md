# Stock Management Full Stack (React + Spring Boot + MySQL)

This package contains a working starter for your stock management project with:

- Frontend: React + Vite + TypeScript
- Backend: Java 17 + Spring Boot + Maven
- Database: MySQL
- Auth: JWT login
- Modules: Dashboard, Users, Roles, Categories, Suppliers, Warehouses, Products, Inventory Transactions

## Demo users

The backend seeds these users automatically on first run:

- admin / Password123!
- manager / Manager123!
- staff / Staff123!

## 1) Prerequisites

Install these locally:

- Java 17
- Maven 3.9+
- Node.js 18+
- MySQL 8+

## 2) MySQL setup

Create or verify a MySQL user. The default backend config expects:

- username: root
- password: root

If your MySQL password is different, update:

`backend/src/main/resources/application.properties`

Important properties:

```properties
spring.datasource.username=root
spring.datasource.password=root
```

## 3) Run backend

Open terminal:

```bash
cd backend
mvn spring-boot:run
```

Backend runs on:

- http://localhost:8080

Swagger UI:

- http://localhost:8080/swagger-ui/index.html

## 4) Run frontend

Open another terminal:

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

For Mac/Linux use:

```bash
cp .env.example .env
```

Frontend runs on:

- http://localhost:5173

## 5) Login

Use:

- Username: admin
- Password: Password123!

## 6) Included APIs

- POST `/api/auth/login`
- GET `/api/auth/me`
- GET/POST/PUT `/api/users`
- GET `/api/roles`
- GET/POST/PUT `/api/categories`
- GET/POST/PUT `/api/suppliers`
- GET/POST/PUT `/api/warehouses`
- GET/POST/PUT `/api/products`
- GET `/api/inventory/balances`
- GET/POST `/api/inventory/transactions`
- GET `/api/dashboard/summary`

## 7) Notes

This is a strong working starter and is ready for your local setup, but it is still an MVP.  
Recommended next enhancements:

- edit buttons in frontend tables
- delete/deactivate flows
- pagination and search
- purchase inward / stock transfer / stock issue screens
- approval workflow
- audit logs
- permission matrix by module
- file uploads
- unit/invoice/batch/expiry support

## 8) Folder structure

- `backend/` Spring Boot API
- `frontend/` React app

## 9) Zip

After downloading, unzip and run backend + frontend separately.
