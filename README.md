# Role-Based Dashboard Application

A Next.js app implementing role-based authentication and CRUD functionality with MongoDB.

## What’s included
- Authentication with email/password and JWT
- Password hashing using `bcryptjs`
- Role-based access control for Super Admin, Admin, and User
- Next.js route handlers in `src/app/api`
- Protected dashboards for each role
- User-level CRUD module under `/api/user-items`
- Middleware to protect role-specific pages and API routes

## Setup
1. Copy `.env.example` to `.env.local`
2. Set `MONGODB_URI` and `JWT_SECRET`
3. Run:

```bash
npm install
```

4. Seed the first Super Admin account:

```bash
npm run seed-super-admin
```

5. Start the app:

```bash
npm run dev
```

6. Open `http://localhost:3000`

The default seeded admin login is `super@admin.com` / `SuperAdmin123!` unless you override values in your environment.

## Folder layout
- `src/app/login/page.tsx` - login page
- `src/app/super-admin/page.tsx` - Super Admin dashboard
- `src/app/admin/page.tsx` - Admin dashboard
- `src/app/user/page.tsx` - User dashboard
- `src/app/api/auth/login/route.ts` - login API
- `src/app/api/admins/route.ts` - Admin management APIs
- `src/app/api/users/route.ts` - User management APIs
- `src/app/api/user-items/route.ts` - User personal CRUD module
- `src/lib/mongodb.ts` - MongoDB connection helper
- `src/lib/auth.ts` - JWT and password utilities
- `middleware.ts` - route protection logic

## Notes
This project is scaffolded in the `project/` folder inside the workspace. Use the login page to authenticate and redirect users to the correct dashboard.
