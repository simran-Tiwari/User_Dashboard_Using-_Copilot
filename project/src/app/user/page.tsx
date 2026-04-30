"use client";

import { FormEvent, useEffect, useState } from "react";
import { validation } from "@/lib/validation";

type Item = { id: string; title: string; description: string; status: string };

export default function UserPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ title: "", description: "", status: "active" });
  const [errors, setErrors] = useState({ title: "", description: "" });
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  async function loadItems() {
    const response = await fetch("/api/user-items");
    if (response.ok) {
      setItems(await response.json());
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleCreateItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const titleErr = validation.title(form.title);
    const descriptionErr = validation.description(form.description);

    setErrors({ title: titleErr || "", description: descriptionErr || "" });

    if (titleErr || descriptionErr) {
      setMessage("Please fix validation errors.");
      return;
    }

    const response = await fetch("/api/user-items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to create item");
      return;
    }
    setForm({ title: "", description: "", status: "active" });
    setMessage("Item created successfully.");
    await loadItems();
  }

  async function handleUpdateItem() {
    if (!editingItem) return;
    setMessage("");
    const response = await fetch("/api/user-items", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editingItem.id, title: editingItem.title, description: editingItem.description, status: editingItem.status }),
    });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to update item");
      return;
    }
    setEditingItem(null);
    setMessage("Item updated successfully.");
    await loadItems();
  }

  async function handleDeleteItem(id: string) {
    setMessage("");
    const response = await fetch(`/api/user-items?id=${id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.error || "Unable to delete item");
      return;
    }
    setMessage("Item deleted successfully.");
    await loadItems();
  }

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold">User Dashboard</h1>
          <p className="mt-3 text-zinc-700">Manage your personal items in this user-only section.</p>
          {message ? <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{message}</div> : null}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Create Item</h2>
            <form onSubmit={handleCreateItem} className="mt-5 space-y-4">
              <div>
                <input value={form.title} onChange={(event) => { setForm({ ...form, title: event.target.value }); setErrors({ ...errors, title: "" }); }} placeholder="Title" className="w-full rounded-xl border border-zinc-300 px-4 py-3" required />
                {errors.title ? <p className="mt-1 text-sm text-red-600">{errors.title}</p> : null}
              </div>
              <div>
                <textarea value={form.description} onChange={(event) => { setForm({ ...form, description: event.target.value }); setErrors({ ...errors, description: "" }); }} placeholder="Description" className="w-full rounded-xl border border-zinc-300 px-4 py-3" rows={4} required />
                {errors.description ? <p className="mt-1 text-sm text-red-600">{errors.description}</p> : null}
              </div>
              <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3">
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
              <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">Create Item</button>
            </form>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">My Items</h2>
              <button onClick={loadItems} className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700">Refresh</button>
            </div>
            <div className="mt-5 overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
                <thead className="bg-zinc-50 text-zinc-700">
                  <tr>
                    <th className="px-3 py-3">Title</th>
                    <th className="px-3 py-3">Status</th>
                    <th className="px-3 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-3 py-3">{item.title}</td>
                      <td className="px-3 py-3 capitalize">{item.status}</td>
                      <td className="px-3 py-3 space-x-2">
                        <button onClick={() => setEditingItem(item)} className="rounded-xl border border-slate-300 px-3 py-1 text-sm">Edit</button>
                        <button onClick={() => handleDeleteItem(item.id)} className="rounded-xl bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {editingItem ? (
          <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Edit Item</h2>
            <div className="mt-5 space-y-4">
              <input value={editingItem.title} onChange={(event) => setEditingItem({ ...editingItem, title: event.target.value })} placeholder="Title" className="w-full rounded-xl border border-zinc-300 px-4 py-3" />
              <textarea value={editingItem.description} onChange={(event) => setEditingItem({ ...editingItem, description: event.target.value })} placeholder="Description" className="w-full rounded-xl border border-zinc-300 px-4 py-3" rows={4} />
              <select value={editingItem.status} onChange={(event) => setEditingItem({ ...editingItem, status: event.target.value })} className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3">
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
              <div className="flex gap-3">
                <button onClick={handleUpdateItem} className="rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">Save Item</button>
                <button onClick={() => setEditingItem(null)} className="rounded-xl border border-zinc-300 px-5 py-3">Cancel</button>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
