"use client";

import { FormEvent, useEffect, useState } from "react";
import { validation } from "@/lib/validation";

type User = { id: string; name: string; email: string; phone: string };

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState({ name: "", email: "", phone: "", password: "" });
  const [editingUser, setEditingUser] = useState<User | null>(null);

  async function loadUsers() {
    const response = await fetch("/api/users");
    if (response.ok) {
      setUsers(await response.json());
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleCreateUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const nameErr = validation.name(form.name);
    const emailErr = validation.email(form.email);
    const phoneErr = validation.phone(form.phone);
    const passwordErr = validation.password(form.password);

    setErrors({ name: nameErr || "", email: emailErr || "", phone: phoneErr || "", password: passwordErr || "" });

    if (nameErr || emailErr || phoneErr || passwordErr) {
      setMessage("Please fix validation errors.");
      return;
    }

    const response = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to create user");
      return;
    }
    setForm({ name: "", email: "", phone: "", password: "" });
    setMessage("User created successfully.");
    await loadUsers();
  }

  async function handleUpdateUser() {
    if (!editingUser) return;
    setMessage("");
    const response = await fetch("/api/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editingUser.id, name: editingUser.name, email: editingUser.email, phone: editingUser.phone }),
    });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to update user");
      return;
    }
    setEditingUser(null);
    setMessage("User updated successfully.");
    await loadUsers();
  }

  async function handleDeleteUser(id: string) {
    setMessage("");
    const response = await fetch(`/api/users?id=${id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to delete user");
      return;
    }
    setMessage("User deleted successfully.");
    await loadUsers();
  }

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
          <p className="mt-3 text-zinc-700">Create and manage Users that belong to your admin account.</p>
          {message ? <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{message}</div> : null}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Create User</h2>
            <form onSubmit={handleCreateUser} className="mt-5 space-y-4">
              <div>
                <input value={form.name} onChange={(event) => { setForm({ ...form, name: event.target.value }); setErrors({ ...errors, name: "" }); }} placeholder="Name" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                {errors.name ? <p className="mt-1 text-sm text-red-600">{errors.name}</p> : null}
              </div>
              <div>
                <input value={form.email} onChange={(event) => { setForm({ ...form, email: event.target.value }); setErrors({ ...errors, email: "" }); }} placeholder="Email" type="email" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                {errors.email ? <p className="mt-1 text-sm text-red-600">{errors.email}</p> : null}
              </div>
              <div>
                <input value={form.phone} onChange={(event) => { setForm({ ...form, phone: event.target.value }); setErrors({ ...errors, phone: "" }); }} placeholder="Phone (10 digits)" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                {errors.phone ? <p className="mt-1 text-sm text-red-600">{errors.phone}</p> : null}
              </div>
              <div>
                <input value={form.password} onChange={(event) => { setForm({ ...form, password: event.target.value }); setErrors({ ...errors, password: "" }); }} placeholder="Password (min 6 chars)" type="password" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                {errors.password ? <p className="mt-1 text-sm text-red-600">{errors.password}</p> : null}
              </div>
              <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">Create User</button>
            </form>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">My Users</h2>
              <button onClick={loadUsers} className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700">Refresh</button>
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
                <thead className="bg-zinc-50 text-zinc-700">
                  <tr>
                    <th className="px-3 py-3">Name</th>
                    <th className="px-3 py-3">Email</th>
                    <th className="px-3 py-3">Phone</th>
                    <th className="px-3 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className="px-3 py-3">{user.name}</td>
                      <td className="px-3 py-3">{user.email}</td>
                      <td className="px-3 py-3">{user.phone}</td>
                      <td className="px-3 py-3 space-x-2">
                        <button onClick={() => setEditingUser(user)} className="rounded-xl border border-slate-300 px-3 py-1 text-sm">Edit</button>
                        <button onClick={() => handleDeleteUser(user.id)} className="rounded-xl bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {editingUser ? (
          <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Edit User</h2>
            <div className="mt-5 space-y-4">
              <input value={editingUser.name} onChange={(event) => setEditingUser({ ...editingUser, name: event.target.value })} placeholder="Name" className="w-full rounded-xl border border-zinc-300 px-4 py-3" />
              <input value={editingUser.email} onChange={(event) => setEditingUser({ ...editingUser, email: event.target.value })} placeholder="Email" type="email" className="w-full rounded-xl border border-zinc-300 px-4 py-3" />
              <input value={editingUser.phone} onChange={(event) => setEditingUser({ ...editingUser, phone: event.target.value })} placeholder="Phone" className="w-full rounded-xl border border-zinc-300 px-4 py-3" />
              <div className="flex gap-3">
                <button onClick={handleUpdateUser} className="rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">Save User</button>
                <button onClick={() => setEditingUser(null)} className="rounded-xl border border-zinc-300 px-5 py-3">Cancel</button>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
