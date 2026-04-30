# GitHub Copilot Instruction File

## Project Reference
See `PROJECT_SPEC.md` for complete project requirements, roles, permissions, APIs, and data models.

## Project Overview
Build a role-based dashboard application with three user roles (Super Admin, Admin, User) using Next.js, MongoDB with Mongoose, JWT authentication, and Tailwind CSS. Focus on secure backend logic and role-based access control.

## Key Implementation Focus
- Use Mongoose models for all database operations
- Implement JWT authentication with httpOnly cookies
- Add input validation on all forms and APIs
- Enforce role-based access control strictly
- Keep UI simple and functional with Tailwind CSS

## Copilot Guidance
- **Prioritize Security**: Always validate user roles and ownership before database operations
- **Use Mongoose**: Leverage models for all CRUD operations instead of raw MongoDB queries
- **Consistent Validation**: Apply validation.ts rules on both client and server sides
- **Error Handling**: Return descriptive error messages for validation failures
- **Clean Code**: Use TypeScript interfaces, separate utilities, and maintainable folder structure
- **Testing**: Verify role permissions and data isolation for each endpoint
- **Documentation**: Update README.md with setup and architecture details

## Development Priorities
1. Secure authentication and authorization logic
2. Role-based access control on all APIs
3. Input validation and error handling
4. Clean, maintainable code with Mongoose
5. Functional UI with proper form validation
6. End-to-end testing of all role flows

## Submission Notes
Include code, setup instructions, and implementation approach. Reference PROJECT_SPEC.md for detailed requirements.
