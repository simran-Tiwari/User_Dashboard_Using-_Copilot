export const validation = {
  name: (value: string) => {
    if (!value || value.trim().length === 0) return "Name is required";
    if (value.length < 2) return "Name must be at least 2 characters";
    if (value.length > 100) return "Name must not exceed 100 characters";
    return null;
  },

  email: (value: string) => {
    if (!value || value.trim().length === 0) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Invalid email format";
    return null;
  },

  phone: (value: string) => {
    if (!value || value.trim().length === 0) return "Phone is required";
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(value.replace(/\D/g, ""))) return "Phone must be exactly 10 digits";
    return null;
  },

  password: (value: string) => {
    if (!value || value.length === 0) return "Password is required";
    if (value.length < 6) return "Password must be at least 6 characters";
    if (value.length > 128) return "Password must not exceed 128 characters";
    return null;
  },

  title: (value: string) => {
    if (!value || value.trim().length === 0) return "Title is required";
    if (value.length < 2) return "Title must be at least 2 characters";
    if (value.length > 200) return "Title must not exceed 200 characters";
    return null;
  },

  description: (value: string) => {
    if (!value || value.trim().length === 0) return "Description is required";
    if (value.length < 5) return "Description must be at least 5 characters";
    if (value.length > 2000) return "Description must not exceed 2000 characters";
    return null;
  },
};
