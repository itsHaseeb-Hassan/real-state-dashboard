import { useState } from "react";
import { Menu } from "lucide-react";
import { Sidebar } from "./Sidebar";

export function DashboardLayout({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <div
        className={`bg-gray-900 text-white transition-all duration-300 ease-in-out
        ${isOpen ? "w-64" : "w-0 overflow-hidden"}`}
      >
        <Sidebar />
      </div>

      {/* Main Section */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-white px-6 border-b shadow-sm">
          
          <div className="flex items-center gap-4">
            
            {/* Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-gray-100 transition"
            >
              <Menu size={20} />
            </button>

            <h2 className="text-lg font-semibold text-gray-800 tracking-wide">
              Real Estate Dashboard
            </h2>
          </div>

          {/* Right Side (Profile Section Placeholder) */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-sm text-gray-600">
              Welcome Back 👋
            </div>
            <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-semibold">
              A
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 bg-gray-50">
          <div className="max-w-full ">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}
