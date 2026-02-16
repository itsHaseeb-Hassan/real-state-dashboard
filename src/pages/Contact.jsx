import { useState } from "react";
import { Search } from "lucide-react";
import { inquiries as initialInquiries } from "../data/data";

const statusStyles = {
  new: "bg-yellow-100 text-yellow-800",
  read: "bg-blue-100 text-blue-800",
  replied: "bg-green-100 text-green-800",
};

export default function Contacts() {
  const [data, setData] = useState(initialInquiries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = data.filter((i) => {
    const matchSearch =
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.propertyTitle.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      statusFilter === "all" || i.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const updateStatus = (id, status) => {
    setData((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status } : i))
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Contact & Inquiries</h1>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search inquiries..."
              className="w-full border rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <select
            className="border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="new">New</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3 hidden md:table-cell">Email</th>
              <th className="px-4 py-3 hidden lg:table-cell">Phone</th>
              <th className="px-4 py-3">Property</th>
              <th className="px-4 py-3 hidden xl:table-cell">Message</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((i) => (
              <tr key={i.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{i.name}</td>
                <td className="px-4 py-3 hidden md:table-cell">{i.email}</td>
                <td className="px-4 py-3 hidden lg:table-cell">{i.phone}</td>
                <td className="px-4 py-3">{i.propertyTitle}</td>
                <td className="px-4 py-3 hidden xl:table-cell max-w-[200px] truncate">
                  {i.message}
                </td>
                <td className="px-4 py-3">{i.date}</td>

                {/* Status */}
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[i.status]}`}
                  >
                    {i.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-4 py-3 text-right">
                  {i.status === "new" && (
                    <button
                      onClick={() => updateStatus(i.id, "read")}
                      className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                    >
                      Mark Read
                    </button>
                  )}

                  {i.status === "read" && (
                    <button
                      onClick={() => updateStatus(i.id, "replied")}
                      className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                    >
                      Mark Replied
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan="8"
                  className="text-center py-8 text-gray-500"
                >
                  No inquiries found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
