# Role-Based Dashboard Application - Project Specification

## Objective
Build a role-based dashboard application with authentication and CRUD functionality. The system must support three roles: **Super Admin**, **Admin**, and **User**, with clearly defined access permissions. The frontend UI is a secondary concern; focus primarily on secure backend logic, role-based access control, and clean implementation.

## Scope
- Authentication with email and password
- Secure password hashing
- Role-based redirects after login
- CRUD operations for Admins and Users
- A personal User dashboard with one CRUD module
- Next.js route handlers for API implementation
- MongoDB for data storage
- Role-based access control on all APIs
- Simple role-specific dashboards and forms

## Roles and Permissions

### Super Admin
- Full access to manage Admins and Users across the system.
- Can create, view, update, and delete Admin accounts.
- Can create, view, update, and delete Users under any Admin.
- Admin and User entities must include:
  - Name
  - Email
  - Phone
  - Password

### Admin
- Can manage Users that they created.
- Cannot access other Admin accounts or Users owned by other Admins.
- Can create, view, update, and delete their own Users.

### User
- Can log in and access a personal dashboard.
- Has a personal CRUD module within their dashboard.
- Example CRUD module options:
  - Notes
  - Tasks
  - Contacts
  - Personal settings

## Backend Requirements

### Platform
- Next.js for application framework
- Next.js route handlers for API endpoints
- MongoDB for persistent storage
- JWT-based authentication preferred for bonus
- Middleware for route protection preferred for bonus

### Data Models

#### UserAccount
- id
- name
- email
- phone
- passwordHash
- role (`super-admin`, `admin`, `user`)
- createdByAdminId (for `user` records)
- createdAt
- updatedAt

#### UserDashboardItem (example: notes/tasks)
- id
- ownerUserId
- title
- description
- status
- createdAt
- updatedAt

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
- `GET /api/user-dashboard-items`
- `POST /api/user-dashboard-items`
- `PUT /api/user-dashboard-items/:id`
- `DELETE /api/user-dashboard-items/:id`

### Access Control
- Super Admin: access to all Admin and User APIs
- Admin: access only to their Owned Users
- User: access only to personal dashboard items
- All API responses must enforce role validation and ownership checks

## Frontend Requirements

### Pages
- Login page
- Super Admin dashboard
- Admin dashboard
- User dashboard
- Admin/User create & edit forms
- User CRUD module pages (e.g. Notes)

### UI Behavior
- Redirect users after login based on role
- Only show permitted actions for each role
- Use tables or lists for displaying records
- Keep UI simple and functional

## Bonus Features
- JWT-based authentication with secure refresh/expiration handling
- Route protection with Next.js middleware
- Pagination or search support for listings
- Clean folder structure and reusable components

## Implementation Approach
1. Set up a Next.js application with MongoDB connectivity.
2. Implement authentication using secure password hashing.
3. Define role-based models and route handler permissions.
4. Build API routes using Next.js route handlers.
5. Add JWT authentication and middleware for route protection.
6. Create simple dashboards and forms for each role.
7. Add a user-specific CRUD module (e.g. notes) inside the User dashboard.
8. Document setup and approach in `README.md`.

## Deliverables
- GitHub repository containing the full source code
- `README.md` with setup instructions and architecture overview
- `PROJECT_SPEC.md` describing the functional requirements and design plan

## Evaluation Criteria
- Clear and enforced role-based access control
- Secure authentication and password handling
- Clean, maintainable project structure
- Functional end-to-end role-based flow
- Minimal but usable UI for dashboards and forms

## Conversation / Thread Reference
- Development assistance provided by **GitHub Copilot** in this VS Code session.
- No external thread link is available; this specification was generated inside the current Copilot chat session.
