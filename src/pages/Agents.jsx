import { useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { agents as initialAgents } from "../data/data";

const emptyAgent = { name: "", email: "", phone: "", propertiesCount: 0 };

export default function Agents() {
  const [data, setData] = useState(initialAgents);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editAgent, setEditAgent] = useState(null);
  const [form, setForm] = useState(emptyAgent);

  const openAdd = () => {
    setEditAgent(null);
    setForm(emptyAgent);
    setFormOpen(true);
  };

  const openEdit = (agent) => {
    setEditAgent(agent);
    setForm(agent);
    setFormOpen(true);
  };

  const handleSave = () => {
    if (editAgent) {
      setData((prev) =>
        prev.map((a) => (a.id === editAgent.id ? { ...a, ...form } : a))
      );
    } else {
      setData((prev) => [
        ...prev,
        { ...form, id: `a${Date.now()}` },
      ]);
    }
    setFormOpen(false);
  };

  const handleDelete = () => {
    setData((prev) => prev.filter((a) => a.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Agents</h1>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition"
        >
          <Plus className="h-4 w-4" />
          Add Agent
        </button>
      </div>

      {/* Agents Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((a) => (
          <div
            key={a.id}
            className="bg-white rounded-lg shadow p-5 flex justify-between"
          >
            <div>
              <h3 className="font-semibold">{a.name}</h3>
              <p className="text-sm text-gray-500">{a.email}</p>
              <p className="text-sm text-gray-500">{a.phone}</p>
              <p className="text-xs mt-2 text-purple-600 font-medium">
                {a.propertiesCount} Properties Assigned
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => openEdit(a)}
                className="p-2 rounded hover:bg-gray-100"
              >
                <Pencil className="h-4 w-4 text-blue-600" />
              </button>
              <button
                onClick={() => setDeleteId(a.id)}
                className="p-2 rounded hover:bg-gray-100"
              >
                <Trash2 className="h-4 w-4 text-red-600" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md space-y-4">
            <h2 className="text-lg font-semibold">
              {editAgent ? "Edit Agent" : "Add Agent"}
            </h2>

            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
            />

            <input
              type="text"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-purple-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-sm space-y-4">
            <h2 className="font-semibold">Delete Agent</h2>
            <p className="text-sm text-gray-600">
              Are you sure? This action cannot be undone.
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
