import { useState } from "react";
import { Plus, Search, Trash2, Pencil, Eye } from "lucide-react";
import { properties as initialProperties } from "../data/data";

const statusColors = {
  available: "bg-green-100 text-green-800",
  sold: "bg-red-100 text-red-800",
  rented: "bg-blue-100 text-blue-800",
};

const emptyProperty = {
  title: "",
  type: "house",
  price: 0,
  location: "",
  beds: 0,
  baths: 0,
  area: 0,
  description: "",
  status: "available",
};

export default function Properties() {
  const [data, setData] = useState(initialProperties);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editProperty, setEditProperty] = useState(null);
  const [viewProperty, setViewProperty] = useState(null);
  const [form, setForm] = useState(emptyProperty);

  const filtered = data.filter((p) => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchType =
      typeFilter === "all" || p.type === typeFilter;
    return matchSearch && matchType;
  });

  const openAdd = () => {
    setEditProperty(null);
    setForm(emptyProperty);
    setFormOpen(true);
  };

  const openEdit = (p) => {
    setEditProperty(p);
    setForm(p);
    setFormOpen(true);
  };

  const handleSave = () => {
    if (editProperty) {
      setData((prev) =>
        prev.map((p) =>
          p.id === editProperty.id ? { ...p, ...form } : p
        )
      );
    } else {
      setData((prev) => [
        ...prev,
        {
          ...form,
          id: `p${Date.now()}`,
          createdAt: new Date().toISOString().split("T")[0],
        },
      ]);
    }
    setFormOpen(false);
  };

  const handleDelete = () => {
    setData((prev) => prev.filter((p) => p.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Properties</h1>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          <Plus size={16} /> Add Property
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search properties..."
            className="w-full border rounded-md pl-9 pr-3 py-2"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="border rounded-md px-3 py-2"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="house">House</option>
          <option value="apartment">Apartment</option>
          <option value="plot">Plot</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Type</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Location</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">
                  {p.title}
                </td>
                <td className="px-4 py-3 capitalize">
                  {p.type}
                </td>
                <td className="px-4 py-3">
                  PKR {p.price.toLocaleString()}
                </td>
                <td className="px-4 py-3">{p.location}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[p.status]}`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        setViewProperty(p);
                        setViewOpen(true);
                      }}
                    >
                      <Eye size={16} />
                    </button>

                    <button onClick={() => openEdit(p)}>
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => setDeleteId(p.id)}
                      className="text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Simple Add/Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold">
              {editProperty ? "Edit Property" : "Add Property"}
            </h2>

            <input
              className="w-full border rounded-md p-2"
              placeholder="Title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <input
              className="w-full border rounded-md p-2"
              placeholder="Location"
              value={form.location}
              onChange={(e) =>
                setForm({ ...form, location: e.target.value })
              }
            />

            <input
              type="number"
              className="w-full border rounded-md p-2"
              placeholder="Price"
              value={form.price}
              onChange={(e) =>
                setForm({
                  ...form,
                  price: Number(e.target.value),
                })
              }
            />

            <textarea
              className="w-full border rounded-md p-2"
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-md"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg space-y-4">
            <p>Are you sure you want to delete?</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md"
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
