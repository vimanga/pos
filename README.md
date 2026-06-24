# NextStack — Production-Ready Next.js 15 Full-Stack Application

A complete, secure, and scalable Next.js 15 application featuring authentication, role-based authorization, MySQL + Prisma, and a modern Tailwind CSS UI.

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── (auth)/                  # Auth route group (no Navbar)
│   │   ├── layout.tsx           # Auth layout
│   │   ├── login/page.tsx       # /login
│   │   └── register/page.tsx    # /register
│   ├── (protected)/             # Authenticated route group
│   │   ├── layout.tsx           # Server-side auth guard
│   │   ├── dashboard/page.tsx   # /dashboard
│   │   └── admin/page.tsx       # /admin (ADMIN only)
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts   # NextAuth handler
│   │   └── products/route.ts             # Products REST API
│   ├── page.tsx                 # / (public landing)
│   ├── layout.tsx               # Root layout + SessionProvider
│   └── globals.css
├── actions/
│   ├── auth.ts                  # registerUser, loginUser, logoutUser
│   └── products.ts              # getProducts
├── components/
│   ├── forms/
│   │   ├── LoginForm.tsx        # RHF + Zod login form
│   │   └── RegisterForm.tsx     # RHF + Zod registration form
│   ├── layout/
│   │   └── Navbar.tsx           # Responsive sticky navbar
│   └── ui/
│       ├── Button.tsx           # Reusable button variants
│       ├── Card.tsx             # Card, Badge, Spinner, EmptyState
│       ├── Input.tsx            # Accessible input with error states
│       └── ProductCard.tsx      # Product card + skeleton
├── hooks/
│   └── useAuth.ts               # Client-side auth hook
├── lib/
│   ├── prisma.ts                # Singleton Prisma client
│   ├── utils.ts                 # cn(), formatPrice(), getInitials()
│   └── validations.ts           # Shared Zod schemas
├── types/
│   └── index.ts                 # SafeUser, SafeProduct, etc.
├── auth.ts                      # NextAuth configuration
└── middleware.ts                # Route protection + security headers
prisma/
├── schema.prisma                # User + Product models
└── seed.ts                      # Sample data seeder
```

---

## ⚡ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Database | MySQL 8 |
| ORM | Prisma 5 |
| Auth | Auth.js (NextAuth) v5 beta |
| Styling | Tailwind CSS 3 |
| Validation | Zod |
| Forms | React Hook Form + @hookform/resolvers |
| Password | bcryptjs |
| Toasts | react-hot-toast |

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js 18.17+ or 20+
- MySQL 8.0+
- npm / yarn / pnpm

---

### 1. Clone & Install

```bash
git clone <repo-url> nextjs-app
cd nextjs-app
npm install
```

---

### 2. Configure MySQL

```sql
-- Connect to MySQL as root
mysql -u root -p

-- Create database and user
CREATE DATABASE nextjs_auth_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'nextstack'@'localhost' IDENTIFIED BY 'StrongPassword123!';
GRANT ALL PRIVILEGES ON nextjs_auth_db.* TO 'nextstack'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

### 3. Environment Variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

```env
DATABASE_URL="mysql://nextstack:StrongPassword123!@localhost:3306/nextjs_auth_db"
AUTH_SECRET="run: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
```

Generate a secure `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

---

### 4. Database Setup

```bash
# Push schema to MySQL (creates tables)
npm run db:push

# OR use migrations (recommended for production)
npm run db:migrate

# Seed with sample data
npm run db:seed
```

---

### 5. Run the Application

```bash
# Development
npm run dev

# Production build
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Test Credentials

After seeding, use these accounts:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@example.com | Admin@123456 |
| **User** | user@example.com | User@123456 |

---

## 🗺️ Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Landing page |
| `/register` | Public (unauthenticated) | Create account |
| `/login` | Public (unauthenticated) | Sign in |
| `/dashboard` | Authenticated | User dashboard + products |
| `/admin` | ADMIN only | User management panel |
| `/api/products` | Authenticated | Products REST API |
| `/api/auth/[...nextauth]` | Public | NextAuth handlers |

---

## 🔒 Security Implementation

### Password Hashing
- bcryptjs with **cost factor 12** (recommended for 2024+)
- Passwords are NEVER stored in plain text
- Comparison uses `bcrypt.compare()` to prevent timing attacks

### Session Security
- **JWT strategy** — sessions are stateless and signed with `AUTH_SECRET`
- Session max age: 30 days
- HttpOnly cookies set by Auth.js automatically
- `Secure` flag enabled in production

### CSRF Protection
- Auth.js includes built-in CSRF token validation for all POST requests

### SQL Injection Prevention
- All database queries go through **Prisma's parameterized queries**
- No raw SQL strings anywhere

### Input Validation
- All form data validated with **Zod** before processing
- Validation runs on both client (UX) and server (security)
- Type-safe: schema inference gives TypeScript types automatically

### Route Protection (Three Layers)
1. **Middleware** (`src/middleware.ts`) — Edge runtime, fastest check
2. **Layout server components** — Server-side auth() call
3. **Page server components** — Role-based double-check

### Security Headers
Set in both middleware and `next.config.ts`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security` (HSTS)

### Rate Limiting
The middleware includes an in-memory rate limiter on auth endpoints (30 req/min per IP).

> ⚠️ **For production**, replace the in-memory store with **Redis** (e.g. Upstash) for distributed rate limiting.

---

## 🛠️ Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint
npm run db:push      # Push Prisma schema to DB
npm run db:migrate   # Create & run migrations
npm run db:studio    # Open Prisma Studio (GUI)
npm run db:seed      # Seed sample data
npm run db:generate  # Regenerate Prisma client
```

---

## 🐳 Docker (Optional)

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t nextstack .
docker run -p 3000:3000 --env-file .env.local nextstack
```

---

## 📦 Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use a strong, random `AUTH_SECRET`
- [ ] Enable `NEXTAUTH_URL` to your actual domain
- [ ] Replace in-memory rate limiter with Redis
- [ ] Run `npm run db:migrate` instead of `db:push`
- [ ] Set up database connection pooling (PlanetScale, RDS, etc.)
- [ ] Enable HSTS and verify security headers
- [ ] Configure proper CORS for API routes
- [ ] Set up logging and monitoring (Sentry, etc.)
- [ ] Use environment-specific `.env` files

---

## 📄 License

MIT
