# УЕБСАЙТ ЗА ОНЛАЙН АПТЕКА

## Дипломен проект

**[Вашето три имена]**
Професия: **Програмист**
Специалност: **Приложно програмиране**

Ръководител-консултант: **[Име и фамилия]**

**[Име на училището]**
**[Населено място]**
**2026 г.**

---

# СЪДЪРЖАНИЕ

1. [УВОД](#увод) ................................................... 3
2. [ОСНОВНА ЧАСТ](#основна-част) ..................................... 5
   - 2.1. [Анализ и Проучване](#21-анализ-и-проучване) ............... 5
     - 2.1.1. Преглед на съществуващи решения ..................... 5
     - 2.1.2. Анализ на изискванията ............................. 7
     - 2.1.3. Използвани технологии .............................. 9
   - 2.2. [Проектиране](#22-проектиране) ........................... 12
     - 2.2.1. Архитектура на системата ........................... 12
     - 2.2.2. Дизайн на базата данни ............................. 14
     - 2.2.3. UI/UX дизайн ........................................ 16
   - 2.3. [Имплементация](#23-имплементация) ....................... 18
     - 2.3.1. Backend разработка .................................. 18
     - 2.3.2. Frontend разработка ................................. 22
     - 2.3.3. Интеграция и тестване .............................. 25
   - 2.4. [Резултати и Приноси](#24-резултати-и-приноси) ........... 27
     - 2.4.1. Постигнати функционалности ......................... 27
     - 2.4.2. Тестване и валидация ............................... 29
     - 2.4.3. Снимки от работещото приложение .................... 30
3. [ЗАКЛЮЧЕНИЕ](#заключение) ....................................... 32
4. [СПИСЪК С ИЗПОЛЗВАНА ЛИТЕРАТУРА](#списък-с-използвана-литература) .. 34

---

# УВОД

## Актуалност на темата

В съвременното дигитално общество интернет технологиите са променили радикално начина, по който хората получават достъп до здравни продукти и лекарства. Онлайн аптеките се превръщат в неразделна част от здравната инфраструктура, особено след пандемията от COVID-19, която ускори дигиталната трансформация в здравния сектор.

Според проучване на Statista от 2025 г., европейският пазар на онлайн фармацевтични продукти надхвърля 25 милиарда евро годишно, като България показва значителен растеж в този сектор. Съвременният потребител очаква удобство, бързина и надеждност при закупуването на лекарства и здравни продукти онлайн, което прави разработката на ефективни уеб платформи за аптеки изключително актуална тема.

Настоящият дипломен проект се фокусира върху създаването на пълнофункционален уебсайт за онлайн аптека, който отговаря на съвременните изисквания за сигурност, функционалност и удобство на потребителя. Проектът използва модерен технологичен стек с разделена клиент-сървър архитектура (React + Node.js), което е индустриален стандарт за съвременни уеб приложения.

## Цел на проекта

Основната цел на този дипломен проект е разработката на модерен, сигурен и лесен за използване уебсайт за онлайн аптека, който да демонстрира практическото приложение на знанията, придобити в процеса на обучението по специалността "Приложно програмиране".

## Задачи за изпълнение

За постигане на поставената цел са дефинирани следните задачи:

1. **Проучване на съществуващи решения** - Анализ на водещи онлайн аптеки и техните функционалности
2. **Определяне на функционални и нефункционални изисквания** - Дефиниране на спецификации на системата
3. **Избор на подходящи технологии** - Селекция на технологичен стек за разработка
4. **Проектиране на архитектура** - Създаване на REST API архитектура с React SPA frontend
5. **Дизайн на база данни** - Моделиране на релационна база данни с Sequelize ORM
6. **Имплементация на backend** - Разработка на RESTful API с Node.js и Express
7. **Имплементация на frontend** - Създаване на Single Page Application с React
8. **Имплементация на мерки за сигурност** - JWT автентикация, валидация на входни данни, RBAC
9. **Тестване на системата** - Функционално и интеграционно тестване
10. **Деплоймент** - Публикуване на приложението в облачна среда (Railway)

## Обхват на проекта

Проектът обхваща разработката на:
- RESTful API backend с Node.js/Express за управление на данните
- Single Page Application frontend с React за потребителски интерфейс
- Система за управление на продуктов каталог с категории
- Механизъм за регистрация и JWT автентикация на потребители
- Система за количка и поръчване с проверка на наличност
- Административен панел за управление на поръчки и продукти
- Деплоймент в облачна среда с публичен URL адрес

## Очаквани резултати

В резултат на изпълнението на този дипломен проект се очаква да бъде създаден работещ прототип на уебсайт за онлайн аптека, който:
- Позволява на потребителите да разглеждат каталог с фармацевтични продукти
- Предоставя функционалност за търсене и филтриране по категория и производител
- Осигурява система за количка с добавяне, премахване и промяна на количество
- Имплементира JWT базирана автентикация и role-based авторизация
- Демонстрира практическото приложение на REST API архитектура с React SPA

## Структура на дипломната работа

Настоящата дипломна работа е структурирана в три основни части:

**Първа част - Увод:** Представя актуалността на темата, целта и задачите на проекта.

**Втора част - Основна част:** Съдържа четири глави, които разглеждат анализа на изискванията, проектирането на системата, имплементацията и постигнатите резултати.

**Трета част - Заключение:** Обобщава постигнатото, извежда изводи и предлага насоки за бъдещо развитие на проекта.

---

# ОСНОВНА ЧАСТ

## 2.1. Анализ и Проучване

### 2.1.1. Преглед на съществуващи решения

За да се разработи качествено решение, е необходимо първо да се проучат съществуващите онлайн аптеки. В тази секция са анализирани водещи решения на пазара.

#### 2.1.1.1. Международни платформи

**DocMorris (Германия)**

DocMorris е една от най-големите онлайн аптеки в Европа. Основни характеристики:
- Каталог с над 100 000 фармацевтични продукта
- Мощна система за търсене по активна съставка и категория
- Интеграция с електронни рецепти
- Responsive дизайн оптимизиран за мобилни устройства
- Програма за лоялност и персонализирани отстъпки

**Pharmacy2U (Великобритания)**

Pharmacy2U предлага модерен подход към онлайн фармацевтичните услуги:
- NHS интеграция за рецептурни лекарства
- Автоматизирана система за повторни рецепти
- Бърза доставка с проследяване
- Фармацевтичен съвет онлайн

**Shop Apotheke (Европа)**

Европейска платформа с широко покритие:
- Работи в множество европейски държави
- Многоезичен интерфейс
- Програми за отстъпки при абонамент
- Мобилно приложение

#### 2.1.1.2. Локални решения в България

**Framar.bg**

Водещата българска онлайн аптека:
- Най-голям каталог на фармацевтични продукти в България
- Локализиран интерфейс на български
- Категоризация по здравни състояния
- Интеграция с местни куриерски служби

**Apteka.pทana.bg**

Онлайн аптека с акцент на:
- Безрецептурни лекарства и хранителни добавки
- Козметика и продукти за лична хигиена
- Промоционални кампании
- Консултации с фармацевт

#### 2.1.1.3. Сравнителен анализ

| Функционалност | DocMorris | Pharmacy2U | Framar.bg | Нашият проект |
|---------------|-----------|------------|-----------|---------------|
| Търсене на продукти | ✓✓✓ | ✓✓✓ | ✓✓ | ✓✓ |
| Филтриране по категория | ✓✓✓ | ✓✓ | ✓✓✓ | ✓✓ |
| Потребителски профил | ✓✓✓ | ✓✓✓ | ✓✓ | ✓✓ |
| Административен панел | ✓✓✓ | ✓✓ | ✓✓ | ✓✓ |
| Количка и поръчки | ✓✓✓ | ✓✓✓ | ✓✓✓ | ✓✓✓ |
| Responsive дизайн | ✓✓✓ | ✓✓✓ | ✓✓ | ✓✓✓ |

**Легенда:** ✓ - основно, ✓✓ - добро, ✓✓✓ - отлично

#### 2.1.1.4. Изводи от анализа

Въз основа на проучването на съществуващите решения могат да се направят следните изводи:

1. **Потребителският опит е ключов** - Интуитивен интерфейс и бързо намиране на продукти
2. **Мобилна оптимизация е задължителна** - Responsive дизайн е стандарт
3. **Категоризацията е критична** - Потребителите очакват ясни категории (без рецепта, с рецепта, витамини, козметика и др.)
4. **Сигурността е приоритет** - JWT автентикация и HTTPS криптиране
5. **Административният панел е важен** - Управление на продукти и поръчки

### 2.1.2. Анализ на изискванията

#### 2.1.2.1. Функционални изисквания

**За потребители:**

**FR1 - Регистрация и автентикация**
- FR1.1: Системата трябва да позволява регистрация с email и парола
- FR1.2: Паролите трябва да се съхраняват хеширани с bcrypt
- FR1.3: Автентикацията трябва да използва JWT (JSON Web Tokens)
- FR1.4: Потребителите трябва да могат да преглеждат профила си

**FR2 - Преглед на каталог**
- FR2.1: Потребителите трябва да могат да разглеждат всички налични продукти
- FR2.2: Всеки продукт трябва да показва име, описание, цена, активна съставка, производител и категория
- FR2.3: Системата трябва да показва дали продуктът изисква рецепта
- FR2.4: Трябва да се поддържа pagination на продуктите

**FR3 - Търсене и филтриране**
- FR3.1: Потребителите трябва да могат да търсят по име, описание и активна съставка
- FR3.2: Системата трябва да поддържа филтриране по категория
- FR3.3: Трябва да е възможно сортиране по цена и дата на добавяне
- FR3.4: Трябва да е възможно филтриране по производител

**FR4 - Количка и поръчване**
- FR4.1: Потребителите трябва да могат да добавят продукти в количка
- FR4.2: Количката трябва да се запазва в localStorage между сесиите
- FR4.3: Трябва да е възможна промяна на количеството и премахване на позиции
- FR4.4: Системата трябва да проверява наличност преди финализиране на поръчка
- FR4.5: Потребителите трябва да могат да преглеждат история на своите поръчки

**За администратори:**

**FR5 - Административен панел**
- FR5.1: Администраторите трябва да могат да преглеждат всички поръчки
- FR5.2: Трябва да е възможна промяна на статуса на поръчка
- FR5.3: Администраторите трябва да могат да управляват продуктовия каталог (CRUD операции)
- FR5.4: Достъпът до админ панела трябва да е ограничен чрез role-based authorization

#### 2.1.2.2. Нефункционални изисквания

**NFR1 - Производителност**
- NFR1.1: API отговорите трябва да се генерират за под 500ms
- NFR1.2: Frontend страниците трябва да се зареждат за под 3 секунди
- NFR1.3: React SPA трябва да осигурява плавна навигация без reload

**NFR2 - Сигурност**
- NFR2.1: Всички пароли трябва да се съхраняват хеширани с bcrypt (salt rounds: 10)
- NFR2.2: API автентикацията трябва да използва JWT Bearer tokens
- NFR2.3: Защитените routes трябва да проверяват валидност на token
- NFR2.4: Администраторските endpoints трябва да проверяват role на потребителя
- NFR2.5: JWT токените трябва да изтичат след 24 часа

**NFR3 - Използваемост**
- NFR3.1: Интерфейсът трябва да е responsive (mobile, tablet, desktop)
- NFR3.2: Текстовете трябва да са на български език
- NFR3.3: Трябва да има визуална обратна връзка (toast notifications)

**NFR4 - Поддържаемост**
- NFR4.1: Backend кодът трябва да следва MVC архитектурен модел
- NFR4.2: Frontend кодът трябва да използва React компонентна архитектура
- NFR4.3: Базата данни трябва да използва ORM (Sequelize) за абстракция

**NFR5 - Съвместимост**
- NFR5.1: Сайтът трябва да работи в Chrome, Firefox, Safari и Edge
- NFR5.2: Минимална версия на Node.js: 18.0
- NFR5.3: React версия: 18.2+

#### 2.1.2.3. Use Case диаграма

```
                     [Регистрация]
                          |
         [Потребител] ----+---- [Вход в система]
              |           |
              |           +---- [Преглед каталог]
              |           |
              |           +---- [Търсене/Филтриране]
              |           |
              |           +---- [Добавяне в количка]
              |           |
              |           +---- [Поръчване]
              |           |
              |           +---- [История на поръчки]


         [Администратор] ----- [Управление поръчки]
                          |
                          +---- [Промяна статус]
                          |
                          +---- [Управление продукти]
                          |
                          +---- [Управление категории]
```

### 2.1.3. Използвани технологии

#### 2.1.3.1. Backend технологии

**Node.js 18+**

Node.js е избран като runtime среда за backend разработка поради:
- **Асинхронен I/O модел** - Non-blocking I/O позволява обработка на множество заявки едновременно
- **Единен език** - JavaScript се използва и на frontend, и на backend
- **NPM екосистема** - Най-големият пакетен мениджър с над 2 милиона пакета
- **Производителност** - V8 engine осигурява висока скорост на изпълнение

**Express.js 4.18**

Express е минималистична уеб рамка за Node.js:
- **Middleware архитектура** - Гъвкава система за обработка на заявки
- **Routing** - Мощна система за дефиниране на API endpoints
- **Широко разпространение** - Най-популярната Node.js web framework
- **Лесна интеграция** - Съвместимост с множество middleware пакети

**Sequelize 6.35 (ORM)**

Sequelize е promise-based ORM за Node.js:
- **Model дефиниции** - Описване на таблици чрез JavaScript обекти
- **Migrations** - Управление на промени в схемата
- **Associations** - Декларативни релации между модели (hasMany, belongsTo)
- **Validations** - Вградена валидация на ниво модел
- **Hooks** - beforeCreate, beforeUpdate за автоматично хеширане на пароли

**SQLite 3**

SQLite е избрана като база данни поради:
- **Zero configuration** - Не изисква отделен сървър
- **File-based** - Цялата база данни е в един файл
- **Лека и бърза** - Перфектна за прототипи и малки до средни приложения
- **Съвместимост** - Работи на всички платформи без допълнителна настройка

**JSON Web Tokens (JWT)**

JWT се използва за автентикация:
- **Stateless** - Не изисква server-side сесии
- **Secure** - Криптографски подписани tokens
- **Scalable** - Подходящ за микросървис архитектура
- **Standard** - RFC 7519 индустриален стандарт

**bcryptjs**

Библиотека за хеширане на пароли:
- **Salt rounds** - Конфигурируема сложност (10 rounds)
- **Secure** - Устойчив на brute-force и rainbow table атаки
- **Асинхронен** - Non-blocking хеширане

#### 2.1.3.2. Frontend технологии

**React 18.2**

React е избран като frontend фреймуърк поради:
- **Компонентна архитектура** - Reusable UI компоненти
- **Virtual DOM** - Оптимизирано рендиране
- **Hooks API** - useState, useEffect, useContext за state management
- **Голяма екосистема** - React Router, React Hook Form, и др.

**React Router DOM 6.21**

Библиотека за клиентско маршрутизиране:
- **SPA навигация** - Без презареждане на страницата
- **Protected Routes** - Компоненти за защитена навигация
- **Nested Routes** - Вложени маршрути

**React Context API**

Вграден в React механизъм за state management:
- **AuthContext** - Управление на автентикация и потребителски данни
- **CartContext** - Управление на количката с persistance в localStorage
- **Без допълнителни зависимости** - Не се изисква Redux или MobX

**Tailwind CSS 3.4**

Utility-first CSS framework:
- **Responsive дизайн** - Вградени breakpoints (sm, md, lg, xl)
- **Бързо прототипиране** - Стилизация директно в JSX
- **Малък bundle size** - Tree-shaking премахва неизползваните класове
- **Консистентен дизайн** - Предефинирана design система

**Axios 1.6**

HTTP клиент за браузъра:
- **Interceptors** - Автоматично добавяне на JWT token към заявките
- **Error handling** - Централизирана обработка на грешки
- **Promise-based** - Чист async/await синтаксис

**React Toastify 9.1**

Библиотека за нотификации:
- **Toast notifications** - Визуална обратна връзка за потребителя
- **Конфигурируема** - Позиция, продължителност, стилове

**React Hook Form 7.49**

Библиотека за управление на форми:
- **Валидация** - Вградена client-side валидация
- **Performance** - Минимални re-renders
- **Лесен API** - useForm hook

#### 2.1.3.3. Архитектура

**REST API + SPA (Single Page Application)**

Проектът използва модерна разделена архитектура:

**Backend (REST API):**
- Express.js сървър обработва HTTP заявки
- RESTful endpoints (/api/auth, /api/products, /api/orders, /api/categories)
- JSON формат за комуникация
- JWT middleware за автентикация
- Admin middleware за авторизация

**Frontend (React SPA):**
- Single Page Application с React
- Client-side routing с React Router
- State management с Context API
- Axios за HTTP комуникация с API

**Предимства на разделената архитектура:**
- **Separation of concerns** - Frontend и backend са независими
- **Scalability** - Възможност за отделно скалиране
- **Reusability** - API-то може да се използва от мобилни приложения
- **Developer experience** - Паралелна разработка на frontend и backend

#### 2.1.3.4. Инструменти за разработка

**Visual Studio Code**
- IDE за разработка с поддръжка на JavaScript/React
- Extensions: ES7+ React/Redux/React-Native snippets, Tailwind CSS IntelliSense
- Integrated terminal

**Node.js Runtime**
- JavaScript runtime за backend
- npm за управление на пакети
- nodemon за hot-reload при разработка

**Git**
- Система за версионен контрол
- Source code management
- Branching и merging

**Railway**
- Облачна платформа за деплоймент
- Nixpacks за автоматично build
- Публичен URL за достъп

**Postman**
- Тестване на API endpoints
- Документиране на API

#### 2.1.3.5. Сравнение с алтернативи

**Защо Node.js вместо PHP?**

| Аспект | Node.js | PHP |
|--------|---------|-----|
| Производителност | Non-blocking I/O | Синхронен |
| Екосистема | NPM (2M+ пакета) | Composer |
| Единен език | JS за frontend и backend | Само backend |
| Real-time | Отлична WebSocket поддръжка | Ограничена |
| Модерност | Индустриален стандарт за SPA | По-традиционен |

Node.js е по-подходящ за модерни SPA приложения с REST API.

**Защо React вместо Vue.js?**

| Аспект | React | Vue.js |
|--------|-------|--------|
| Популярност | Най-използван | Втори |
| Екосистема | Най-голяма | По-малка |
| Пазар на труда | Най-голямо търсене | По-малко |
| Гъвкавост | По-гъвкав | По-opinionated |
| Обучение | По-стръмна крива | По-лесен за начинаещи |

React е избран заради най-голямата екосистема и пазарна релевантност.

---

## 2.2. Проектиране

### 2.2.1. Архитектура на системата

#### 2.2.1.1. REST API + SPA архитектура

Системата е проектирана с разделена клиент-сървър архитектура, където React frontend комуникира с Express.js backend чрез RESTful API.

**Потребителска заявка flow:**

```
1. Потребител -> React App (Browser)
                      |
                      v
2. React Router определя страница -> React Component
                      |
                      v
3. Component -> Axios HTTP Request -> Express API Server
                      |                      |
                      |                      v
4.                    |            Middleware (auth, admin)
                      |                      |
                      |                      v
5.                    |            Controller -> Model (Sequelize)
                      |                      |
                      |                      v
6.                    |            Model -> SQLite Database
                      |                      |
                      |                      v
7. React Component <- JSON Response <- Express Server
                      |
                      v
8. Virtual DOM update -> Потребител вижда резултат
```

#### 2.2.1.2. Компонентна архитектура

**Backend структура (`backend/`):**

```
backend/
├── config/
│   └── database.js          # Sequelize + SQLite конфигурация
├── models/
│   ├── User.js              # Потребителски модел с bcrypt hooks
│   ├── Product.js           # Продуктов модел с Category association
│   ├── Category.js          # Категории на продукти
│   ├── Order.js             # Поръчки с User association
│   └── OrderItem.js         # Артикули на поръчка
├── controllers/
│   ├── authController.js    # Регистрация, login, getMe
│   ├── productController.js # CRUD за продукти
│   ├── orderController.js   # Създаване и управление на поръчки
│   └── categoryController.js # CRUD за категории
├── middleware/
│   ├── authMiddleware.js    # JWT token verification
│   └── adminMiddleware.js   # Role-based access control
├── routes/
│   ├── authRoutes.js        # /api/auth endpoints
│   ├── productRoutes.js     # /api/products endpoints
│   ├── orderRoutes.js       # /api/orders endpoints
│   └── categoryRoutes.js    # /api/categories endpoints
├── seeders/
│   └── seedData.js          # Seed данни за демонстрация
├── server.js                # Entry point + static file serving
└── .env                     # Environment variables
```

**Frontend структура (`frontend/`):**

```
frontend/src/
├── context/
│   ├── AuthContext.jsx       # Автентикация state management
│   └── CartContext.jsx       # Количка state management
├── services/
│   ├── api.js               # Axios instance с interceptors
│   ├── authService.js       # Auth API calls
│   ├── productService.js    # Product API calls
│   └── orderService.js      # Order API calls
├── components/common/
│   ├── Navbar.jsx            # Навигационна лента
│   ├── Footer.jsx            # Footer компонент
│   └── Loader.jsx            # Loading spinner
├── pages/
│   ├── HomePage.jsx          # Начална страница
│   ├── ProductsPage.jsx      # Каталог с продукти
│   ├── ProductDetailsPage.jsx # Детайли на продукт
│   ├── LoginPage.jsx         # Форма за вход
│   ├── RegisterPage.jsx      # Форма за регистрация
│   ├── CartPage.jsx          # Количка
│   ├── CheckoutPage.jsx      # Checkout процес
│   ├── OrderHistoryPage.jsx  # История на поръчки
│   └── AdminPage.jsx         # Административен панел
├── App.js                    # Root компонент с routing
└── index.js                  # Entry point
```

#### 2.2.1.3. API Endpoints

**Authentication (/api/auth):**
| Метод | Endpoint | Описание | Защита |
|-------|----------|----------|--------|
| POST | /api/auth/register | Регистрация | Публичен |
| POST | /api/auth/login | Вход | Публичен |
| GET | /api/auth/me | Текущ потребител | JWT |

**Products (/api/products):**
| Метод | Endpoint | Описание | Защита |
|-------|----------|----------|--------|
| GET | /api/products | Всички продукти | Публичен |
| GET | /api/products/:id | Един продукт | Публичен |
| POST | /api/products | Създаване | JWT + Admin |
| PUT | /api/products/:id | Обновяване | JWT + Admin |
| DELETE | /api/products/:id | Изтриване | JWT + Admin |

**Orders (/api/orders):**
| Метод | Endpoint | Описание | Защита |
|-------|----------|----------|--------|
| POST | /api/orders | Създаване | JWT |
| GET | /api/orders/my | Моите поръчки | JWT |
| GET | /api/orders | Всички поръчки | JWT + Admin |
| PUT | /api/orders/:id | Обновяване статус | JWT + Admin |

**Categories (/api/categories):**
| Метод | Endpoint | Описание | Защита |
|-------|----------|----------|--------|
| GET | /api/categories | Всички категории | Публичен |
| POST | /api/categories | Създаване | JWT + Admin |

#### 2.2.1.4. Security архитектура

**JWT Автентикация:**
- Tokens се генерират при login/register с `jwt.sign()`
- Всеки защитен request съдържа `Authorization: Bearer <token>` header
- authMiddleware верифицира token с `jwt.verify()`
- Token expire: 24 часа

**Role-Based Access Control (RBAC):**
- Роли: `user`, `admin`
- adminMiddleware проверява `req.user.role === 'admin'`
- Каскадна защита: authMiddleware -> adminMiddleware -> Controller

**Password Security:**
- bcrypt хеширане с 10 salt rounds
- Sequelize beforeCreate hook за автоматично хеширане
- comparePassword метод за безопасно сравнение

### 2.2.2. Дизайн на базата данни

#### 2.2.2.1. ER (Entity-Relationship) диаграма

```
[Users] ─────< [Orders] >───── [OrderItems] >───── [Products] >── [Categories]
   |                                                      |              |
   PK: id                                             PK: id         PK: id
   - email (UNIQUE)                                   - name         - name (UNIQUE)
   - password (hashed)                                - description  - description
   - firstName                                        - activeIngredient
   - lastName                                         - price
   - phone                                            - stock
   - address                                          - imageUrl
   - role (ENUM: user/admin)                          - requiresPrescription
   - createdAt                                        - manufacturer
   - updatedAt                                        - categoryId (FK)
                                                      - createdAt
                                                      - updatedAt
```

**Релации:**
- `Users` 1:N `Orders` - Един потребител може да има много поръчки
- `Orders` 1:N `OrderItems` - Една поръчка съдържа много артикули
- `Products` 1:N `OrderItems` - Един продукт може да е в много поръчки
- `Categories` 1:N `Products` - Една категория съдържа много продукти

#### 2.2.2.2. Sequelize модели и асоциации

Базата данни е дефинирана чрез Sequelize ORM модели:

```javascript
// Асоциации между моделите:
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
```

#### 2.2.2.3. Валидации на ниво модел

**User модел:**
- email: isEmail валидация, unique constraint
- password: минимална дължина 6 символа
- role: ENUM ограничение ('user', 'admin')

**Product модел:**
- price: DECIMAL(10,2), минимум 0
- stock: INTEGER, минимум 0
- categoryId: Foreign Key към Categories

**Order модел:**
- status: ENUM ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')
- totalPrice: DECIMAL(10,2)
- shippingAddress: задължително поле

#### 2.2.2.4. Seed данни

Системата включва seed скрипт за демонстрация с:
- 6 категории: Без рецепта, С рецепта, Витамини и добавки, Козметика и лична хигиена, Медицински изделия, Бебешки продукти
- 20 фармацевтични продукта от реални производители (Bayer, Sopharma, Solgar, Omron и др.)
- 2 тестови акаунта (admin и user)

### 2.2.3. UI/UX дизайн

#### 2.2.3.1. Design principles

**Simplicity (Простота):**
- Чист, минималистичен дизайн с Tailwind CSS
- Фокус върху продуктите и функционалността
- Намален cognitive load

**Consistency (Консистентност):**
- Еднакви Tailwind utility класове навсякъде
- Консистентни button стилове и spacing
- Еднакъв layout на всички страници

**Feedback (Обратна връзка):**
- Toast notifications при успешни/неуспешни операции
- Loading spinners при API заявки
- Visual feedback при hover и click

**Accessibility (Достъпност):**
- Semantic HTML елементи
- Responsive дизайн за всички устройства
- Keyboard navigation support

#### 2.2.3.2. Color palette (Tailwind CSS)

**Primary colors:**
- **Emerald-600 (#059669)**: Primary actions, навигация (фармацевтичен зелен)
- **Emerald-700 (#047857)**: Hover states
- **Gray-900 (#111827)**: Текст
- **Gray-50 (#f9fafb)**: Backgrounds

**Status colors:**
- **Green-500**: Успешни операции
- **Red-500**: Грешки, delete actions
- **Yellow-500**: Предупреждения, pending статус
- **Blue-500**: Информация

#### 2.2.3.3. Layout structure

**Navbar (Fixed):**
- Лого "Аптека Онлайн"
- Навигационни линкове (Начало, Продукти)
- Количка icon с badge за брой артикули
- User dropdown menu (Профил, Поръчки, Изход)

**Main content:**
- Container с max-width
- Responsive grid за product cards
- Card-based дизайн за продукти

**Footer:**
- Информация за контакт
- Линкове
- Copyright

#### 2.2.3.4. Responsive design (Tailwind breakpoints)

- **Mobile (< 640px):** Single column layout, hamburger menu
- **Tablet (640px - 1024px):** 2-column grid за продукти
- **Desktop (> 1024px):** 3-4 column grid, пълна навигация

---

## 2.3. Имплементация

### 2.3.1. Backend разработка

#### 2.3.1.1. Database connection (Sequelize + SQLite)

Database конфигурацията използва Sequelize ORM с SQLite:

```javascript
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  define: {
    timestamps: true,
    underscored: false
  }
});

module.exports = { sequelize };
```

**Предимства:**
- Автоматични `createdAt` и `updatedAt` timestamps
- Лесна миграция към PostgreSQL или MySQL при нужда
- SQL logging само в development mode

#### 2.3.1.2. Model класове

**User Model с bcrypt hooks:**

```javascript
const User = sequelize.define('User', {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { len: [6, 255] }
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user'
  }
}, {
  hooks: {
    beforeCreate: async (user) => {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }
  }
});

User.prototype.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};
```

Ключови особености:
- Автоматично хеширане на парола преди запис в базата (beforeCreate hook)
- Instance метод `comparePassword` за безопасно сравнение при login
- Sequelize валидации (isEmail, len) за допълнителна защита

**Product Model с Category association:**

```javascript
const Product = sequelize.define('Product', {
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  activeIngredient: { type: DataTypes.STRING },
  price: { type: DataTypes.DECIMAL(10, 2), validate: { min: 0 } },
  stock: { type: DataTypes.INTEGER, defaultValue: 0, validate: { min: 0 } },
  requiresPrescription: { type: DataTypes.BOOLEAN, defaultValue: false },
  manufacturer: { type: DataTypes.STRING },
  categoryId: {
    type: DataTypes.INTEGER,
    references: { model: Category, key: 'id' }
  }
});

Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
```

Ключови особености:
- Foreign key за categoryId с reference constraint
- Bidirectional associations (hasMany/belongsTo)
- Валидация на цена и наличност (min: 0)

#### 2.3.1.3. Controller класове

**Auth Controller - JWT автентикация:**

```javascript
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '24h'
  });
};

exports.register = async (req, res) => {
  const { email, password, firstName, lastName, phone, address } = req.body;

  // Проверка за съществуващ потребител
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'Потребител с този email вече съществува'
    });
  }

  // Създаване на потребител (паролата се хешира автоматично от hook)
  const user = await User.create({ email, password, firstName, lastName, phone, address });

  // Генериране на JWT token
  const token = generateToken(user.id);

  res.status(201).json({ success: true, token, user: { ... } });
};
```

**Product Controller - Търсене и филтриране:**

```javascript
exports.getProducts = async (req, res) => {
  const { category, search, sort, order, page, limit } = req.query;
  const where = {};

  if (category) where.categoryId = category;
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { description: { [Op.like]: `%${search}%` } },
      { activeIngredient: { [Op.like]: `%${search}%` } }
    ];
  }

  const { count, rows: products } = await Product.findAndCountAll({
    where,
    include: [{ model: Category, as: 'category' }],
    order: orderClause,
    limit: limitNum,
    offset
  });

  res.json({ success: true, products, pagination: { total: count, page, pages } });
};
```

**Order Controller - Създаване на поръчка с проверка на наличност:**

```javascript
exports.createOrder = async (req, res) => {
  const { items, shippingAddress, paymentMethod, notes } = req.body;

  // Калкулиране на обща цена и валидация на продуктите
  let totalPrice = 0;
  for (const item of items) {
    const product = await Product.findByPk(item.productId);
    if (product.stock < item.quantity) {
      return res.status(400).json({
        message: `Недостатъчна наличност за ${product.name}`
      });
    }
    totalPrice += parseFloat(product.price) * item.quantity;
  }

  // Създаване на поръчка
  const order = await Order.create({ userId: req.user.id, totalPrice, shippingAddress });

  // Създаване на артикули и обновяване на наличност
  for (const item of orderItems) {
    await OrderItem.create({ orderId: order.id, ...item });
    await Product.decrement('stock', { by: item.quantity, where: { id: item.productId } });
  }
};
```

#### 2.3.1.4. Middleware слой

**JWT Auth Middleware:**

```javascript
const authMiddleware = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Не сте оторизирани' });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findByPk(decoded.id, {
    attributes: { exclude: ['password'] }
  });

  next();
};
```

**Admin Middleware:**

```javascript
const adminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      message: 'Достъп отказан. Необходими са администраторски права.'
    });
  }
};
```

#### 2.3.1.5. Express Server с Static File Serving

```javascript
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/categories', categoryRoutes);

// Serve React frontend в production
const clientBuildPath = path.join(__dirname, '..', 'frontend', 'build');
app.use(express.static(clientBuildPath));

// Client-side routing fallback
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(clientBuildPath, 'index.html'));
});
```

### 2.3.2. Frontend разработка

#### 2.3.2.1. React App структура с Routing

```jsx
function AppContent() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={
              <ProtectedRoute><CheckoutPage /></ProtectedRoute>
            } />
            <Route path="/admin" element={
              <AdminRoute><AdminPage /></AdminRoute>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </Router>
  );
}
```

**Protected Route компонент:**

```jsx
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Зареждане...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role !== 'admin') return <Navigate to="/" />;
  return children;
};
```

#### 2.3.2.2. Context API за State Management

**AuthContext - Автентикация:**

```jsx
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Възстановяване на сесия от localStorage
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      // Верифициране на token чрез API call
      authService.getMe().then(res => setUser(res.user));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    setUser(response.user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };
};
```

**CartContext - Количка с localStorage persistence:**

```jsx
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) =>
      total + (parseFloat(item.price) * item.quantity), 0);
  };
};
```

#### 2.3.2.3. Axios API Service с Interceptors

```javascript
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

// Автоматично добавяне на JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Обработка на 401 грешки (изтекъл token)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

#### 2.3.2.4. Tailwind CSS стилизация

**Responsive grid за продукти:**

```jsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {products.map(product => (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-emerald-600 font-bold">{product.price} лв.</p>
        <button className="w-full bg-emerald-600 text-white py-2 rounded-lg
                           hover:bg-emerald-700 transition-colors">
          Добави в количката
        </button>
      </div>
    </div>
  ))}
</div>
```

### 2.3.3. Интеграция и тестване

#### 2.3.3.1. API тестване

Всички API endpoints са тествани ръчно с Postman:

**Authentication tests:**
- POST /api/auth/register - Valid data -> 201 Created ✓
- POST /api/auth/register - Duplicate email -> 400 Bad Request ✓
- POST /api/auth/login - Valid credentials -> 200 OK + JWT ✓
- POST /api/auth/login - Invalid credentials -> 401 Unauthorized ✓
- GET /api/auth/me - With valid token -> 200 OK ✓
- GET /api/auth/me - Without token -> 401 Unauthorized ✓

**Product tests:**
- GET /api/products - Returns paginated products ✓
- GET /api/products?search=аспирин - Correct search results ✓
- GET /api/products?category=1 - Filter by category ✓
- POST /api/products - Admin only ✓
- PUT /api/products/:id - Admin only ✓
- DELETE /api/products/:id - Admin only ✓

**Order tests:**
- POST /api/orders - Create with valid cart -> 201 Created ✓
- POST /api/orders - Empty cart -> 400 Bad Request ✓
- POST /api/orders - Insufficient stock -> 400 Bad Request ✓
- GET /api/orders/my - Returns user's orders ✓
- GET /api/orders - Admin: returns all orders ✓
- PUT /api/orders/:id - Admin: update status ✓

#### 2.3.3.2. Integration testing

**Complete order flow test:**
1. Register new user -> ✓
2. Login и получаване на JWT token -> ✓
3. Browse products -> ✓
4. Add to cart (React state + localStorage) -> ✓
5. Update quantities -> ✓
6. Checkout с адрес за доставка -> ✓
7. Order created в базата данни -> ✓
8. Stock намалена -> ✓
9. View в order history -> ✓

**Admin flow test:**
1. Login as admin -> ✓
2. View all orders -> ✓
3. Update order status -> ✓
4. Create new product -> ✓
5. Edit product -> ✓
6. Delete product -> ✓

#### 2.3.3.3. Security testing

**JWT Token tests:**
- Expired token -> 401 Unauthorized ✓
- Invalid token -> 401 Unauthorized ✓
- Missing token -> 401 Unauthorized ✓
- Token with wrong secret -> 401 Unauthorized ✓

**Authorization tests:**
- User accessing /admin route -> Redirect to / ✓
- User calling admin API endpoint -> 403 Forbidden ✓

**Password security:**
- Passwords stored as bcrypt hashes в database -> ✓
- Password not returned в API responses -> ✓

#### 2.3.3.4. Деплоймент

Приложението е публикувано в Railway облачна платформа:

**Деплоймент процес:**
1. Nixpacks автоматично детектира Node.js проект
2. `npm run postinstall` инсталира зависимости за backend и frontend
3. `npm run build` компилира React frontend за production
4. Express сървърът сервира статичните файлове и API-то
5. Публичен URL: https://adorable-creation-production.up.railway.app

**Environment variables на Railway:**
- NODE_ENV=production
- JWT_SECRET=[secret key]
- JWT_EXPIRE=24h
- PORT=[автоматично зададен от Railway]

---

## 2.4. Резултати и Приноси

### 2.4.1. Постигнати функционалности

#### 2.4.1.1. Потребителски функционалности

**✓ Регистрация и JWT автентикация**
- Регистрация с email, парола, имена, телефон и адрес
- Login с JWT token генериране
- Автоматична сесия чрез localStorage
- Token верификация при зареждане на приложението

**✓ Каталог с продукти**
- 20 фармацевтични продукта в 6 категории
- Responsive grid layout с Tailwind CSS
- Детайлна страница за всеки продукт
- Pagination на продуктите

**✓ Търсене и филтриране**
- Търсене по име, описание и активна съставка
- Филтриране по категория
- Сортиране по цена и дата
- Филтриране по производител

**✓ Количка и поръчване**
- Add to cart с динамично обновяване
- Количката се запазва в localStorage
- Промяна на количество и премахване
- Проверка на наличност при checkout
- Автоматично обновяване на stock след поръчка
- История на поръчки

#### 2.4.1.2. Административни функционалности

**✓ Управление на поръчки**
- Преглед на всички поръчки с детайли
- Промяна на статус (pending, confirmed, shipped, delivered, cancelled)
- Информация за клиент и артикули

**✓ Управление на продукти**
- Създаване на нови продукти
- Редактиране на съществуващи
- Изтриване на продукти
- Пълен CRUD за каталога

**✓ Role-Based Access Control**
- Admin routes защитени на frontend ниво
- Admin endpoints защитени с middleware на backend ниво
- Каскадна верификация: JWT -> Role check

### 2.4.2. Тестване и валидация

#### 2.4.2.1. Functional testing резултати

**User Registration & Login: ✓ PASS**
- Регистрация работи коректно
- Duplicate emails се блокират
- bcrypt хеширане функционира
- JWT token се генерира правилно
- Login с valid credentials работи
- Invalid login се отхвърля

**Product Browsing & Search: ✓ PASS**
- Всички продукти се показват с pagination
- Search функционалност работи (по име, описание, активна съставка)
- Category filter работи
- Sort по цена работи

**Cart Functionality: ✓ PASS**
- Add to cart работи
- Quantity update работи
- Remove from cart работи
- Cart total се изчислява правилно
- Cart persists в localStorage между сесиите

**Order Placement: ✓ PASS**
- Checkout процес завършва успешно
- Stock се проверява преди поръчка
- Stock се обновява след поръчка
- Order history показва поръчките

**Admin Panel: ✓ PASS**
- Orders list работи
- Status update работи
- Product CRUD работи
- Protected от non-admin потребители

#### 2.4.2.2. Security testing резултати

**JWT Authentication: ✓ PROTECTED**
- Tokens expire след 24 часа
- Invalid tokens се отхвърлят
- Password не се връща в API responses

**Authorization: ✓ PROTECTED**
- Admin endpoints недостъпни за обикновени потребители
- Каскадна middleware верификация

**Password Security: ✓ PROTECTED**
- bcrypt хеширане с 10 salt rounds
- Пароли никога не се съхраняват в plain text

#### 2.4.2.3. Browser compatibility

Tested on:
- ✓ Chrome 120+
- ✓ Firefox 121+
- ✓ Edge 120+
- ✓ Safari 17+

#### 2.4.2.4. Responsive design

Tested on:
- ✓ Desktop (1920x1080)
- ✓ Laptop (1366x768)
- ✓ Tablet (768x1024)
- ✓ Mobile (375x667)

### 2.4.3. Снимки от работещото приложение

*(Забележка: В реален дипломен проект тук трябва да има screenshots)*

**Фигура 1: Начална страница с продукти**
- Hero section с информация за аптеката
- Product grid с карти
- Навигационна лента с количка badge

**Фигура 2: Каталог с продукти**
- Филтри по категория
- Търсене по ключова дума
- Pagination
- Responsive grid layout

**Фигура 3: Детайлна страница на продукт**
- Пълна информация: описание, активна съставка, производител
- Индикация дали изисква рецепта
- Бутон за добавяне в количката

**Фигура 4: Регистрационна форма**
- Form fields с валидация
- React Hook Form интеграция
- Error messages на български

**Фигура 5: Количка**
- Cart items с количество контроли
- Обща сума
- Бутон за поръчка

**Фигура 6: Checkout страница**
- Адрес за доставка
- Преглед на поръчка
- Потвърждение

**Фигура 7: Административен панел**
- Таблица с поръчки
- Status dropdown за промяна
- Product management секция

### 2.4.4. Приноси на проекта

Този дипломен проект успешно демонстрира:

**1. Модерна Full-Stack JavaScript разработка**
- Backend с Node.js/Express
- Frontend с React
- Единен език (JavaScript) на двата слоя

**2. REST API архитектура**
- Стандартни HTTP методи (GET, POST, PUT, DELETE)
- JSON формат за комуникация
- Stateless JWT автентикация
- Ясно разделение на frontend и backend

**3. React компонентна архитектура**
- Reusable компоненти
- Context API за state management
- React Router за SPA навигация
- React Hooks (useState, useEffect, useContext)

**4. ORM и Database дизайн**
- Sequelize модели с валидации
- Associations (hasMany, belongsTo)
- Hooks за автоматична обработка (bcrypt)
- Migration-ready архитектура

**5. Security best practices**
- JWT Bearer token автентикация
- bcrypt password хеширане
- Role-Based Access Control
- Input валидация на модел ниво
- Axios interceptors за автоматичен token management

**6. DevOps и деплоймент**
- Cloud deployment на Railway
- Environment variables за конфигурация
- Production build на React frontend
- Single-service архитектура за деплоймент

---

# ЗАКЛЮЧЕНИЕ

## Обобщение на постигнатото

В рамките на този дипломен проект беше успешно разработен функционален уебсайт за онлайн аптека, който използва модерен технологичен стек и отговаря на съвременните изисквания за сигурност, производителност и удобство на потребителя.

Системата имплементира всички планирани функционалности:
- RESTful API backend с Node.js/Express и Sequelize ORM
- Single Page Application frontend с React и Tailwind CSS
- JWT базирана автентикация и role-based авторизация
- Каталог с 20 фармацевтични продукта в 6 категории
- Функционална система за количка и поръчване с проверка на наличност
- Административен панел за управление на поръчки и продукти
- Публикувано и достъпно онлайн чрез Railway облачна платформа

Проектът успешно демонстрира практическото приложение на REST API архитектура с React SPA, работа с ORM и релационни бази данни, и имплементация на JWT security.

## Изводи от работата

**1. Предимствата на разделената архитектура**

Разделянето на frontend (React) и backend (Express API) позволява:
- Независимо развитие на двата слоя
- Лесно тестване на API-то отделно от UI-а
- Възможност за бъдещо добавяне на мобилно приложение, което използва същото API

**2. React и компонентна архитектура**

React компонентите и Context API осигуряват:
- Чист и организиран код
- Reusability на компоненти
- Ефективно управление на state без нужда от Redux

**3. JWT е подходящ за SPA приложения**

JSON Web Tokens са идеални за Single Page Applications:
- Stateless - не се нуждаят от server-side сесии
- Лесно управление чрез localStorage и Axios interceptors
- Скалируеми - подходящи за микросървис архитектура

**4. Sequelize ORM улеснява работата с бази данни**

ORM подходът осигурява:
- Type-safe дефиниции на модели
- Автоматично управление на associations
- Hooks за business logic (password hashing)
- Лесна миграция между различни RDBMS

**5. Tailwind CSS ускорява frontend разработката**

Utility-first подходът позволява:
- Бързо прототипиране без писане на CSS файлове
- Вграден responsive дизайн
- Малък production bundle чрез tree-shaking

## Предложения за доразвиване

**1. Интеграция с платежна система**
- Stripe или PayPal за онлайн плащания
- ePay.bg за български пазар

**2. Електронни рецепти**
- Система за качване и валидация на рецепти
- Интеграция с НЗОК

**3. Real-time нотификации**
- WebSockets за real-time обновяване на статус на поръчка
- Push notifications

**4. Rating и Review система**
- Оценки и отзиви за продукти
- Модерационен панел

**5. Миграция към PostgreSQL**
- За production-ready persistent data
- ACID транзакции и по-добра производителност

**6. Progressive Web App (PWA)**
- Offline functionality
- Add to home screen
- Push notifications

**7. Мобилно приложение**
- React Native за cross-platform mobile app
- Използване на същото REST API

**8. Advanced Analytics**
- Dashboard с графики за продажби
- Популярни продукти
- Revenue forecasting

**9. Chatbot интеграция**
- AI-powered фармацевтичен асистент
- Персонализирани препоръки

**10. Multi-language поддръжка**
- i18n система
- Английски и български интерфейс

## Заключителни думи

Разработката на този дипломен проект беше ценен опит, който позволи практическото приложение на съвременни уеб технологии за създаване на реално работещо приложение.

Използването на модерен JavaScript стек (Node.js + React) демонстрира как full-stack JavaScript разработката позволява ефективно създаване на пълнофункционални уеб приложения с единен програмен език.

Получените умения в областта на REST API разработка, React frontend, JWT автентикация, ORM и облачен деплоймент ще бъдат ценна основа за бъдещо професионално развитие в IT индустрията.

---

# СПИСЪК С ИЗПОЛЗВАНА ЛИТЕРАТУРА

1. Accomazzo, A., Murray, N., & Lerner, A. (2022). *Fullstack React: The Complete Guide to ReactJS and Friends*. Fullstack.io.

2. Brown, E. (2019). *Web Development with Node and Express* (2nd ed.). O'Reilly Media.

3. Express.js Documentation. (2024). *Express - Fast, unopinionated, minimalist web framework for Node.js*. Достъпно на: https://expressjs.com [Посетен: 10.01.2026]

4. Haverbeke, M. (2024). *Eloquent JavaScript: A Modern Introduction to Programming* (4th ed.). No Starch Press.

5. Mozilla Developer Network. (2024). *Web Development Documentation*. Достъпно на: https://developer.mozilla.org [Посетен: 15.01.2026]

6. Node.js Documentation. (2024). *Node.js Documentation*. Достъпно на: https://nodejs.org/docs [Посетен: 10.01.2026]

7. OWASP Foundation. (2024). *OWASP Top 10 Web Application Security Risks*. Достъпно на: https://owasp.org/www-project-top-ten/ [Посетен: 20.01.2026]

8. React Documentation. (2024). *React - A JavaScript library for building user interfaces*. Достъпно на: https://react.dev [Посетен: 12.01.2026]

9. RFC 7519. (2015). *JSON Web Token (JWT)*. Достъпно на: https://tools.ietf.org/html/rfc7519 [Посетен: 15.01.2026]

10. Sequelize Documentation. (2024). *Sequelize - Feature-rich ORM for Node.js*. Достъпно на: https://sequelize.org [Посетен: 10.01.2026]

11. Statista. (2025). *Online Pharmacy - Europe*. Достъпно на: https://www.statista.com/outlook/hmo/online-pharmacy/europe [Посетен: 05.01.2026]

12. Tailwind CSS Documentation. (2024). *Tailwind CSS - Rapidly build modern websites*. Достъпно на: https://tailwindcss.com/docs [Посетен: 12.01.2026]

13. Tilkov, S. & Vinoski, S. (2010). *Node.js: Using JavaScript to Build High-Performance Network Programs*. IEEE Internet Computing, 14(6), 80-83.

14. W3C. (2024). *Web Design and Applications*. Достъпно на: https://www.w3.org [Посетен: 12.01.2026]

---

**ПРИЛОЖЕНИЯ**

*(В реален дипломен проект тук могат да се добавят:)*

- Приложение А: API документация (Postman collection)
- Приложение Б: Database schema diagrams
- Приложение В: Screenshots от приложението
- Приложение Г: Инструкция за инсталация и стартиране
- Приложение Д: Source code excerpts

---

**Дата на защита:** ____________

**Оценка:** ____________

**Подпис на комисията:** ____________

---

*Край на дипломния проект*
