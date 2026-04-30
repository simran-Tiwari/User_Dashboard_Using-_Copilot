# Role-Based Dashboard Application - Project Specification

## Objective
Build a role-based dashboard application with authentication and CRUD functionality. The system must support three roles: **Super Admin**, **Admin**, and **User**, with clearly defined access permissions. The frontend UI is a secondary concern; focus primarily on secure backend logic, role-based access control, and clean implementation.

## Scope
- Authentication with email and password
- Secure password hashing using bcryptjs
- Role-based redirects after login
- CRUD operations for Admins and Users
- A personal User dashboard with one CRUD module (user-items)
- Next.js route handlers for API implementation
- MongoDB with Mongoose ODM for data storage
- JWT-based authentication with httpOnly cookies
- Role-based access control on all APIs
- Input validation on all forms and APIs
- Simple role-specific dashboards and forms with Tailwind CSS styling

## Roles and Permissions

### Super Admin
- Full access to manage Admins and Users across the system.
- Can create, view, update, and delete Admin accounts.
- Can create, view, update, and delete Users under any Admin.
- Admin and User entities must include:
  - Name (2-100 characters)
  - Email (valid format)
  - Phone (exactly 10 digits)
  - Password (6-128 characters)

### Admin
- Can manage Users that they created.
- Cannot access other Admin accounts or Users owned by other Admins.
- Can create, view, update, and delete their own Users.

### User
- Can log in and access a personal dashboard.
- Has a personal CRUD module within their dashboard (user-items with title, description, status).

## Backend Requirements

### Platform
- Next.js 16.2.4 with App Router
- Next.js route handlers for API endpoints
- MongoDB with Mongoose ODM for persistent storage
- JWT-based authentication with jsonwebtoken
- Middleware for route protection
- Input validation utility for all forms

### Data Models (Mongoose Schemas)

#### UserAccount (User Model)
- id (ObjectId)
- name (String, required)
- email (String, required, unique)
- phone (String, required)
- passwordHash (String, required)
- role (String, enum: ['super-admin', 'admin', 'user'], required)
- createdByAdminId (String, for 'user' records)
- createdAt (Date)
- updatedAt (Date)

#### UserItem (Item Model)
- id (ObjectId)
- title (String, required)
- description (String, required)
- status (String, enum: ['active', 'completed', 'archived'], required)
- ownerUserId (String, required)
- createdAt (Date)
- updatedAt (Date)

### Required APIs
- `POST /api/auth/login`
- `GET /api/admins`
- `POST /api/admins`
- `PUT /api/admins/:id`
- `DELETE /api/admins/:id`
- `GET /api/users`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `GET /api/user-items`
- `POST /api/user-items`
- `PUT /api/user-items/:id`
- `DELETE /api/user-items/:id`

### Access Control
- Super Admin: access to all Admin and User APIs
- Admin: access only to their Owned Users
- User: access only to personal dashboard items
- All API responses must enforce role validation and ownership checks
- Input validation on all POST/PUT operations

## Frontend Requirements

### Pages
- Login page (/login)
- Super Admin dashboard (/super-admin)
- Admin dashboard (/admin)
- User dashboard (/user)
- Admin/User create & edit forms
- User CRUD module pages (user-items)

### UI Behavior
- Redirect users after login based on role
- Only show permitted actions for each role
- Use tables or lists for displaying records
- Form validation with error messages
- Tailwind CSS styling for modern UI
- Responsive design

## Bonus Features (Implemented)
- JWT-based authentication with secure refresh/expiration handling
- Route protection with Next.js middleware
- Input validation with client and server-side checks
- Clean folder structure with separate models, auth, validation utilities
- Seed script for initial Super Admin user

## Implementation Approach
1. Set up a Next.js application with MongoDB connectivity using Mongoose.
2. Implement authentication using secure password hashing with bcryptjs.
3. Define Mongoose models and route handler permissions.
4. Build API routes using Next.js route handlers with validation.
5. Add JWT authentication and middleware for route protection.
6. Create dashboards and forms for each role with validation.
7. Add a user-specific CRUD module (user-items) inside the User dashboard.
8. Document setup and approach in `README.md`.

## Deliverables
- GitHub repository containing the full source code
- `README.md` with setup instructions and architecture overview
- `PROJECT_SPEC.md` describing the functional requirements and design plan
- `.env.local` example and seed script

## Evaluation Criteria
- Clear and enforced role-based access control
- Secure authentication and password handling
- Clean, maintainable project structure with Mongoose models
- Functional end-to-end role-based flow
- Input validation on all forms and APIs
- Minimal but usable UI for dashboards and forms

## Conversation / Thread Reference
- Development assistance provided by **GitHub Copilot** in this VS Code session.
- No external thread link is available; this specification was generated inside the current Copilot chat session.
