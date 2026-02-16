import { Building2, Users, MessageSquare, Home } from "lucide-react";
import {
  properties,
  agents,
  inquiries,
  recentActivity,
  monthlyInquiries,
  propertyTypeData,
} from "../data/data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  {
    label: "Total Properties",
    value: properties.length,
    icon: Building2,
  },
  {
    label: "Active Listings",
    value: properties.filter((p) => p.status === "available").length,
    icon: Home,
  },
  {
    label: "Total Agents",
    value: agents.length,
    icon: Users,
  },
  {
    label: "New Inquiries",
    value: inquiries.filter((i) => i.status === "new").length,
    icon: MessageSquare,
  },
];

const COLORS = [
  "hsl(222 47% 11%)",
  "hsl(210 70% 55%)",
  "hsl(150 60% 45%)",
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white shadow rounded-lg p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-gray-500">{s.label}</p>
              <h3 className="text-3xl font-bold">{s.value}</h3>
            </div>
            <s.icon className="h-6 w-6 text-blue-600" />
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Inquiries */}
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-base font-semibold mb-4">
            Monthly Inquiries
          </h2>

          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyInquiries}>
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar
                dataKey="count"
                fill="hsl(222 47% 11%)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Property Types */}
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-base font-semibold mb-4">
            Property Types
          </h2>

          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={propertyTypeData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) =>
                  `${name}: ${value}`
                }
              >
                {propertyTypeData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-base font-semibold mb-4">
          Recent Activity
        </h2>

        <ul className="space-y-3">
          {recentActivity.map((a) => (
            <li
              key={a.id}
              className="flex items-center justify-between border-b pb-2 last:border-0"
            >
              <span className="text-sm">{a.text}</span>
              <span className="text-xs text-gray-500">
                {a.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
