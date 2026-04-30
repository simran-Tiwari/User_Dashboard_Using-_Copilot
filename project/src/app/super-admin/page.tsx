"use client";

import { FormEvent, useEffect, useState } from "react";
import { validation } from "@/lib/validation";

type Admin = { id: string; name: string; email: string; phone: string };
type User = { id: string; name: string; email: string; phone: string; createdByAdminId: string };

export default function SuperAdminPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [message, setMessage] = useState<string>("");
  const [adminForm, setAdminForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [adminErrors, setAdminErrors] = useState({ name: "", email: "", phone: "", password: "" });
  const [userForm, setUserForm] = useState({ name: "", email: "", phone: "", password: "", createdByAdminId: "" });
  const [userErrors, setUserErrors] = useState({ name: "", email: "", phone: "", password: "" });
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  async function loadData() {
    const [adminsRes, usersRes] = await Promise.all([
      fetch("/api/admins"),
      fetch("/api/users"),
    ]);

    if (adminsRes.ok) setAdmins(await adminsRes.json());
    if (usersRes.ok) setUsers(await usersRes.json());
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreateAdmin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const nameErr = validation.name(adminForm.name);
    const emailErr = validation.email(adminForm.email);
    const phoneErr = validation.phone(adminForm.phone);
    const passwordErr = validation.password(adminForm.password);

    setAdminErrors({ name: nameErr || "", email: emailErr || "", phone: phoneErr || "", password: passwordErr || "" });

    if (nameErr || emailErr || phoneErr || passwordErr) {
      setMessage("Please fix validation errors.");
      return;
    }

    const response = await fetch("/api/admins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(adminForm),
    });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to create admin");
      return;
    }
    setAdminForm({ name: "", email: "", phone: "", password: "" });
    setMessage("Admin created successfully.");
    await loadData();
  }

  async function handleCreateUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const nameErr = validation.name(userForm.name);
    const emailErr = validation.email(userForm.email);
    const phoneErr = validation.phone(userForm.phone);
    const passwordErr = validation.password(userForm.password);

    setUserErrors({ name: nameErr || "", email: emailErr || "", phone: phoneErr || "", password: passwordErr || "" });

    if (nameErr || emailErr || phoneErr || passwordErr) {
      setMessage("Please fix validation errors.");
      return;
    }

    const response = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userForm),
    });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to create user");
      return;
    }
    setUserForm({ name: "", email: "", phone: "", password: "", createdByAdminId: "" });
    setMessage("User created successfully.");
    await loadData();
  }

  async function handleUpdateAdmin() {
    if (!editingAdmin) return;
    setMessage("");
    const response = await fetch("/api/admins", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editingAdmin.id, name: editingAdmin.name, email: editingAdmin.email, phone: editingAdmin.phone }),
    });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to update admin");
      return;
    }
    setEditingAdmin(null);
    setMessage("Admin updated successfully.");
    await loadData();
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
    await loadData();
  }

  async function handleDeleteAdmin(id: string) {
    setMessage("");
    const response = await fetch(`/api/admins?id=${id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to delete admin");
      return;
    }
    setMessage("Admin deleted successfully.");
    await loadData();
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
    await loadData();
  }

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold">Super Admin Dashboard</h1>
          <p className="mt-3 text-zinc-700">Manage Admins and Users across the system.</p>
          <p className="mt-2 text-sm text-zinc-500">Use the forms below to create accounts and the tables to edit or delete them.</p>
          {message ? <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{message}</div> : null}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold">Create Admin</h2>
              <form onSubmit={handleCreateAdmin} className="mt-5 space-y-4">
                <div>
                  <input value={adminForm.name} onChange={(event) => { setAdminForm({ ...adminForm, name: event.target.value }); setAdminErrors({ ...adminErrors, name: "" }); }} placeholder="Name" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                  {adminErrors.name ? <p className="mt-1 text-sm text-red-600">{adminErrors.name}</p> : null}
                </div>
                <div>
                  <input value={adminForm.email} onChange={(event) => { setAdminForm({ ...adminForm, email: event.target.value }); setAdminErrors({ ...adminErrors, email: "" }); }} placeholder="Email" type="email" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                  {adminErrors.email ? <p className="mt-1 text-sm text-red-600">{adminErrors.email}</p> : null}
                </div>
                <div>
                  <input value={adminForm.phone} onChange={(event) => { setAdminForm({ ...adminForm, phone: event.target.value }); setAdminErrors({ ...adminErrors, phone: "" }); }} placeholder="Phone (10 digits)" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                  {adminErrors.phone ? <p className="mt-1 text-sm text-red-600">{adminErrors.phone}</p> : null}
                </div>
                <div>
                  <input value={adminForm.password} onChange={(event) => { setAdminForm({ ...adminForm, password: event.target.value }); setAdminErrors({ ...adminErrors, password: "" }); }} placeholder="Password (min 6 chars)" type="password" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                  {adminErrors.password ? <p className="mt-1 text-sm text-red-600">{adminErrors.password}</p> : null}
                </div>
                <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">Create Admin</button>
              </form>
            </section>

            <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold">Create User</h2>
              <form onSubmit={handleCreateUser} className="mt-5 space-y-4">
                <div>
                  <input value={userForm.name} onChange={(event) => { setUserForm({ ...userForm, name: event.target.value }); setUserErrors({ ...userErrors, name: "" }); }} placeholder="Name" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                  {userErrors.name ? <p className="mt-1 text-sm text-red-600">{userErrors.name}</p> : null}
                </div>
                <div>
                  <input value={userForm.email} onChange={(event) => { setUserForm({ ...userForm, email: event.target.value }); setUserErrors({ ...userErrors, email: "" }); }} placeholder="Email" type="email" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                  {userErrors.email ? <p className="mt-1 text-sm text-red-600">{userErrors.email}</p> : null}
                </div>
                <div>
                  <input value={userForm.phone} onChange={(event) => { setUserForm({ ...userForm, phone: event.target.value }); setUserErrors({ ...userErrors, phone: "" }); }} placeholder="Phone (10 digits)" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                  {userErrors.phone ? <p className="mt-1 text-sm text-red-600">{userErrors.phone}</p> : null}
                </div>
                <div>
                  <input value={userForm.password} onChange={(event) => { setUserForm({ ...userForm, password: event.target.value }); setUserErrors({ ...userErrors, password: "" }); }} placeholder="Password (min 6 chars)" type="password" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                  {userErrors.password ? <p className="mt-1 text-sm text-red-600">{userErrors.password}</p> : null}
                </div>
                <select value={userForm.createdByAdminId} onChange={(event) => setUserForm({ ...userForm, createdByAdminId: event.target.value })} className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3" required>
                  <option value="">Select admin</option>
                  {admins.map((admin) => (
                    <option key={admin.id} value={admin.id}>{admin.name} ({admin.email})</option>
                  ))}
                </select>
                <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">Create User</button>
              </form>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Admins</h2>
                <button onClick={loadData} className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700">Refresh</button>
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
                    {admins.map((admin) => (
                      <tr key={admin.id}>
                        <td className="px-3 py-3">{admin.name}</td>
                        <td className="px-3 py-3">{admin.email}</td>
                        <td className="px-3 py-3">{admin.phone}</td>
                        <td className="px-3 py-3 space-x-2">
                          <button onClick={() => setEditingAdmin(admin)} className="rounded-xl border border-slate-300 px-3 py-1 text-sm">Edit</button>
                          <button onClick={() => handleDeleteAdmin(admin.id)} className="rounded-xl bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold">Users</h2>
              <div className="mt-5 overflow-x-auto">
                <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
                  <thead className="bg-zinc-50 text-zinc-700">
                    <tr>
                      <th className="px-3 py-3">Name</th>
                      <th className="px-3 py-3">Email</th>
                      <th className="px-3 py-3">Phone</th>
                      <th className="px-3 py-3">Admin</th>
                      <th className="px-3 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td className="px-3 py-3">{user.name}</td>
                        <td className="px-3 py-3">{user.email}</td>
                        <td className="px-3 py-3">{user.phone}</td>
                        <td className="px-3 py-3">{user.createdByAdminId}</td>
                        <td className="px-3 py-3 space-x-2">
                          <button onClick={() => setEditingUser(user)} className="rounded-xl border border-slate-300 px-3 py-1 text-sm">Edit</button>
                          <button onClick={() => handleDeleteUser(user.id)} className="rounded-xl bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>

        {editingAdmin ? (
          <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Edit Admin</h2>
            <div className="mt-5 space-y-4">
              <input value={editingAdmin.name} onChange={(event) => setEditingAdmin({ ...editingAdmin, name: event.target.value })} placeholder="Name" className="w-full rounded-xl border border-zinc-300 px-4 py-3" />
              <input value={editingAdmin.email} onChange={(event) => setEditingAdmin({ ...editingAdmin, email: event.target.value })} placeholder="Email" type="email" className="w-full rounded-xl border border-zinc-300 px-4 py-3" />
              <input value={editingAdmin.phone} onChange={(event) => setEditingAdmin({ ...editingAdmin, phone: event.target.value })} placeholder="Phone" className="w-full rounded-xl border border-zinc-300 px-4 py-3" />
              <div className="flex gap-3">
                <button onClick={handleUpdateAdmin} className="rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">Save Admin</button>
                <button onClick={() => setEditingAdmin(null)} className="rounded-xl border border-zinc-300 px-5 py-3">Cancel</button>
              </div>
            </div>
          </section>
        ) : null}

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
