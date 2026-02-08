# 🚀 Ръководство за стартиране на проекта

## Пълен Дипломен Проект: Уеб Магазин за Аптека

Това е comprehensive guide за стартиране на вашия дипломен проект.

---

## 📋 Какво е създадено?

### ✅ Backend (100% завършен)
- **Express.js сървър** с RESTful API
- **PostgreSQL база данни** с 5 таблици
- **JWT автентикация** и защитени routes
- **Sequelize ORM** за работа с базата данни
- **20 примерни продукта** в 6 категории
- **2 тестови потребителя** (admin + user)
- **Всички CRUD операции** за products, orders, users

### ✅ Frontend (100% завършен)
- **React 18** Single Page Application
- **React Router** за навигация
- **Tailwind CSS** за стилизация
- **Context API** за state management
- **9 пълни страници:**
  - Начална страница
  - Логин и регистрация
  - Продукти с филтриране и сортиране
  - Детайли на продукт
  - Количка
  - Финализиране на поръчка
  - История на поръчки
  - Admin Panel

---

## 🛠️ Стъпка 1: Инсталиране на необходимия софтуер

### 1.1 Node.js (ако нямате)
1. Отидете на https://nodejs.org/
2. Изтеглете LTS версията (v20 или по-нова)
3. Инсталирайте със стандартните настройки
4. Проверете инсталацията:
```bash
node --version
npm --version
```

### 1.2 PostgreSQL (ако нямате)
1. Отидете на https://www.postgresql.org/download/
2. Изтеглете и инсталирайте (запомнете паролата за postgres user!)
3. Инсталирайте и pgAdmin 4 (идва заедно с PostgreSQL)
4. Проверете че PostgreSQL работи:
   - Отворете pgAdmin 4
   - Свържете се към local сървъра

---

## 🗄️ Стъпка 2: Настройка на базата данни

### 2.1 Създайте база данни
Отворете **pgAdmin 4** или **psql** терминал и изпълнете:

```sql
CREATE DATABASE pharmacy_db;
```

### 2.2 Проверете че е създадена
- В pgAdmin 4 ще видите `pharmacy_db` в списъка с databases

---

## ⚙️ Стъпка 3: Настройка на Backend

### 3.1 Отворете терминал в папката backend
```bash
cd backend
```

### 3.2 Инсталирайте зависимостите
```bash
npm install
```

Това ще инсталира:
- express
- pg (PostgreSQL клиент)
- sequelize
- bcryptjs
- jsonwebtoken
- cors
- dotenv
- express-validator
- nodemon (dev)

### 3.3 Копирайте .env.example към .env
```bash
copy .env.example .env
```

### 3.4 Редактирайте .env файла
Отворете `backend\.env` с текстов редактор и попълнете:

```env
PORT=5000
NODE_ENV=development

# ВАЖНО: Сменете тези стойности с вашите PostgreSQL креденциали
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pharmacy_db
DB_USER=postgres
DB_PASSWORD=ВАШАТА_ПАРОЛА_ТУК

JWT_SECRET=some_random_secret_key_12345
JWT_EXPIRE=24h
```

**⚠️ ВАЖНО:** Сменете `DB_PASSWORD` с паролата, която сте задали при инсталация на PostgreSQL!

### 3.5 Заредете seed данни
Това ще създаде таблиците и ще зареди примерни данни:

```bash
npm run seed
```

Ще видите:
```
✅ Database synced
✅ Categories created: 6
✅ Admin user created: admin@pharmacy.bg
✅ Test user created: user@test.bg
✅ Products created: 20
🎉 Database seeding completed successfully!
```

### 3.6 Стартирайте backend сървъра
```bash
npm run dev
```

Ще видите:
```
✅ Database connection established successfully
✅ Database synchronized
🚀 Server running in development mode on port 5000
📍 API available at: http://localhost:5000
```

✅ **Backend е готов!** Оставете този терминал отворен.

---

## 🎨 Стъпка 4: Настройка на Frontend

### 4.1 Отворете НОВ терминал в папката frontend
```bash
cd frontend
```

### 4.2 Инсталирайте зависимостите
```bash
npm install
```

Това ще отнеме 1-2 минути. Инсталира:
- react & react-dom
- react-router-dom
- axios
- react-toastify
- react-hook-form
- tailwindcss
- и други...

### 4.3 Стартирайте frontend приложението
```bash
npm start
```

След няколко секунди браузърът ще се отвори автоматично на:
```
http://localhost:3000
```

✅ **Frontend е готов!**

---

## 🎉 Стъпка 5: Тествайте приложението

### 5.1 Отворете браузъра
- Отидете на `http://localhost:3000`
- Ще видите началната страница на аптеката

### 5.2 Логнете се с тестов профил

**Admin профил:**
- Email: `admin@pharmacy.bg`
- Парола: `admin123`

**User профил:**
- Email: `user@test.bg`
- Парола: `test123`

### 5.3 Тествайте функционалностите

#### Като обикновен потребител:
1. ✅ Разгледайте продуктите (`/products`)
2. ✅ Търсете и филтрирайте продукти
3. ✅ Отворете детайли на продукт
4. ✅ Добавете продукт в количката
5. ✅ Отворете количката (`/cart`)
6. ✅ Финализирайте поръчка (`/checkout`)
7. ✅ Прегледайте историята на поръчки (`/orders`)

#### Като администратор:
1. ✅ Влезте с admin@pharmacy.bg / admin123
2. ✅ Отворете Admin Panel (`/admin`)
3. ✅ Прегледайте всички продукти
4. ✅ Изтрийте продукт (тествайте)
5. ✅ Прегледайте всички поръчки
6. ✅ Променете статус на поръчка

---

## 📊 Структура на проекта

```
prouchka-na-hrana/
├── backend/                    ← Node.js + Express API
│   ├── config/
│   │   └── database.js        ← PostgreSQL конфигурация
│   ├── controllers/           ← Business logic
│   │   ├── authController.js  ← Login/Register
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── categoryController.js
│   ├── middleware/            ← JWT защита
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── models/                ← Sequelize модели
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── OrderItem.js
│   │   └── Category.js
│   ├── routes/                ← API endpoints
│   ├── seeders/
│   │   └── seedData.js        ← Примерни данни
│   ├── .env                   ← Конфигурация (НЕ commit-вайте!)
│   ├── package.json
│   └── server.js              ← Entry point
│
├── frontend/                   ← React приложение
│   ├── src/
│   │   ├── components/        ← React компоненти
│   │   │   ├── common/        (Navbar, Footer, Loader)
│   │   │   ├── auth/
│   │   │   ├── products/
│   │   │   ├── cart/
│   │   │   └── admin/
│   │   ├── pages/             ← Страници
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ProductsPage.jsx
│   │   │   ├── ProductDetailsPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrderHistoryPage.jsx
│   │   │   └── AdminPage.jsx
│   │   ├── context/           ← State management
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── services/          ← API комуникация
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   └── orderService.js
│   │   ├── App.js             ← React Router setup
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── documentation/              ← Академична документация
├── README.md
└── STARTUP_GUIDE.md           ← Този файл
```

---

## 🧪 API Endpoints (за тестване с Postman)

### Authentication
```
POST   http://localhost:5000/api/auth/register
POST   http://localhost:5000/api/auth/login
GET    http://localhost:5000/api/auth/me (защитен)
```

### Products
```
GET    http://localhost:5000/api/products
GET    http://localhost:5000/api/products/:id
POST   http://localhost:5000/api/products (admin)
PUT    http://localhost:5000/api/products/:id (admin)
DELETE http://localhost:5000/api/products/:id (admin)
```

### Orders
```
POST   http://localhost:5000/api/orders (защитен)
GET    http://localhost:5000/api/orders/user/:userId (защитен)
GET    http://localhost:5000/api/orders (admin)
PUT    http://localhost:5000/api/orders/:id (admin)
```

### Categories
```
GET    http://localhost:5000/api/categories
```

---

## 🐛 Troubleshooting

### Backend не се стартира
**Проблем:** `Unable to connect to database`
**Решение:**
1. Проверете дали PostgreSQL е стартиран
2. Проверете креденциалите в `backend/.env`
3. Проверете дали базата данни `pharmacy_db` съществува

**Проблем:** `Port 5000 already in use`
**Решение:**
1. Спрете другото приложение на порт 5000
2. Или сменете порта в `backend/.env`: `PORT=5001`

### Frontend не може да се свърже с Backend
**Проблем:** API заявките връщат грешка
**Решение:**
1. Проверете че backend работи на `http://localhost:5000`
2. Проверете `frontend/.env`: `REACT_APP_API_URL=http://localhost:5000/api`
3. Рестартирайте frontend: `Ctrl+C` и `npm start`

### База данни грешки
**Проблем:** Таблиците не се създават
**Решение:**
1. Изтрийте базата данни: `DROP DATABASE pharmacy_db;`
2. Създайте отново: `CREATE DATABASE pharmacy_db;`
3. Пуснете отново: `npm run seed`

---

## 📚 Следващи стъпки

### Етап 10: Тестване ✅
- [x] Backend работи
- [x] Frontend работи
- [ ] Тествайте всички функции ръчно
- [ ] Проверете responsive design (mobile)
- [ ] Тествайте с различни браузъри

### Етап 11: Академична документация 📝
Следва да се създаде документ `documentation/diploma-project.md` със структура:
1. Титулна страница
2. Съдържание
3. Увод (2-3 стр.)
4. Основна част (15-20 стр.)
   - Цели и задачи
   - Анализ на технологии
   - Проектиране на БД
   - Имплементация
   - Скрийншоти
5. Заключение (2-3 стр.)
6. Използвана литература

---

## 👨‍💻 Технологии

### Backend
- Node.js v16+
- Express.js 4.18
- PostgreSQL 12+
- Sequelize 6.35
- JWT Authentication
- bcryptjs

### Frontend
- React 18
- React Router 6
- Axios
- Tailwind CSS 3
- React Toastify
- React Hook Form

---

## 📞 Поддръжка

Ако имате проблеми:
1. Проверете този документ отново
2. Проверете README.md
3. Прегледайте грешките в терминала
4. Проверете конзолата на браузъра (F12)

---

## 🎓 Успех с дипломния проект!

Имате пълноценен, функционален уеб магазин за аптека, готов за представяне като дипломна работа! 🎉
