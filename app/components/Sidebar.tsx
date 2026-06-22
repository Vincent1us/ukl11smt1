"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Briefcase, Menu, X } from "lucide-react";

const menuItems = [
  { name: "Home", path: "/", icon: <Home size={20} /> },
  { name: "Competencies", path: "/competencies", icon: <BookOpen size={20} /> },
  { name: "Profession", path: "/profession", icon: <Briefcase size={20} /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-50 p-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg shadow-lg"
      >
        <Menu size={24} />
      </button>

     
      <div
        className={`
          fixed inset-y-0 left-0 z-40
          w-64 h-screen
          bg-gradient-to-b from-gray-900 to-gray-800
          border-r border-gray-700
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          transition-transform duration-300
          flex flex-col
        `}
      >
       
        <div className="flex justify-end p-4">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 text-gray-400"
          >
            <X size={24} />
          </button>
        </div>


        <div className="px-6 py-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl">🔥</span>
            </div>
            
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">SEMANGAT</h1>
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                UKL
              </div>
            </div>
          </div>
        </div>

        
        <nav className="flex-1 px-4">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    ${isActive 
                      ? "bg-gradient-to-r from-orange-600 to-amber-600 text-white"
                      : "text-gray-300 hover:bg-gray-800"
                    }
                  `}
                >
                  <div className={isActive ? "text-white" : "text-gray-400"}>
                    {item.icon}
                  </div>
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-30"
        />
      )}
    </>
  );
}