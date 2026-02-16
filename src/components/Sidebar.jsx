import { LayoutDashboard, Building2, Users, MessageSquare } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/logo.png"
const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Properties", url: "/properties", icon: Building2 },
  { title: "Agents", url: "/agents", icon: Users },
  { title: "Contacts", url: "/contacts", icon: MessageSquare },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="h-screen w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col border-r border-gray-700">

      {/* Logo Section */}
      <div className="px-6 py-4 border-b border-gray-700">
        <div className="flex items-center gap-2">
        <img src={Logo} className="w-[50px] h-[50px] rounded-full" />
        <h1 className="text-xl font-bold tracking-wide">
          RealEstate
        </h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {items.map((item) => {
            const isActive =
              item.url === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.url);

            return (
              <li key={item.title}>
                <Link
                  to={item.url}
                  className={`group relative flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-purple-600 text-white shadow-md"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <span className="absolute left-0 top-0 h-full w-1 bg-purple-400 rounded-r-md"></span>
                  )}

                  <item.icon className="h-5 w-5 shrink-0" />
                  <span>{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom User Section */}
      <div className="px-6 py-4 border-t border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-semibold">
            A
          </div>
          <div>
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>
      </div>

    </aside>
  );
}
