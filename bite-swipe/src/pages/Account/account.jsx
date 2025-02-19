import { useState } from "react";
import { LogOut, User, ArrowDownToLine, Shield, Settings } from "lucide-react";

export default function Account() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="mx-auto p-6 flex flex-col gap-4 bg-gray-100 min-h-screen">
      {/* Profile Section */}
      <div className="bg-white rounded-xl p-4 flex items-center shadow-md">
        <img src="/avatar.png" alt="Profile" className="w-12 h-12 rounded-full object-cover" />
        <div className="ml-4">
          <h2 className="text-lg font-semibold">Bruce Wayne</h2>
          <p className="text-sm text-gray-500">iamnotbatman@gmail.com</p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="bg-white rounded-xl p-4 shadow-md">
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-gray-600" />
              <span>Personal Information</span>
            </div>
            <button className="text-blue-500 hover:underline">Edit</button>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-gray-600" />
              <span>Security Settings</span>
            </div>
            <button className="text-blue-500 hover:underline">Manage</button>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <ArrowDownToLine className="w-5 h-5 text-gray-600" />
              <span>Saved Meals</span>
            </div>
            <button className="text-blue-500 hover:underline">View</button>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-xl p-4 shadow-md">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-gray-600" />
            <span>Dark Mode</span>
          </div>
          <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} className="toggle" />
        </div>
      </div>

      {/* Logout Button */}
      <button className="w-full bg-red-500 text-white py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-red-600">
        <LogOut className="w-5 h-5" /> Logout
      </button>
    </div>
  );
}
