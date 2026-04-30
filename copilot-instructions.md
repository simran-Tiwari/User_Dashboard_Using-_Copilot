# GitHub Copilot Instruction File

## Project Overview
Build a role-based dashboard application with authentication and CRUD functionality. The application should support three roles — **Super Admin**, **Admin**, and **User** — with clearly defined access permissions. The backend is the primary focus, using Next.js route handlers and MongoDB. The frontend should be simple and functional, not overly styled.

## Key Requirements
- Authentication with email and password
- Secure password hashing
- Role-based redirects after login
- CRUD operations for Admin and User entities
- Personal User dashboard with one CRUD module (notes, tasks, contacts, etc.)
- Next.js route handlers for APIs
- MongoDB for data storage
- Proper role-based access control on all APIs
- Separate dashboards for each role
- Minimal UI with forms and tables/lists for data display

## Roles and Permissions
- **Super Admin**
  - Manage Admins and Users across the system
  - Can create, view, update, and delete Admins
  - Can create, view, update, and delete Users under any Admin
- **Admin**
  - Manage only Users created by that Admin
  - Cannot access other Admins or their Users
- **User**
  - Log in and access personal dashboard
  - Use a personal CRUD module inside the dashboard

## Required APIs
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

## Bonus Features
- JWT-based authentication
- Route protection with middleware
- Pagination or search in listings
- Clean folder structure and reusable components

## Copilot Guidance
- Prioritize secure authentication and authorization logic
- Keep backend APIs organized and maintainable
- Implement security best practices for password storage and token handling
- Keep the UI simple and functional; avoid unnecessary complexity
- Ensure each role only has access to authorized actions and data
- Document setup and architecture in `README.md`

## Submission Notes
Include code, setup instructions, and a brief explanation of the implementation approach. This document is a reference for the project requirements and should guide Copilot suggestions throughout development.
