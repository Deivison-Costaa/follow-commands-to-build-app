import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Trophy, User, Bell } from "lucide-react";
import { USER_PROFILE } from "./data";

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/home", icon: Home, label: "Home" },
    { path: "/ranking", icon: Trophy, label: "Ranking" },
    { path: "/profile", icon: User, label: "Perfil" },
    { path: "/notifications", icon: Bell, label: "Avisos" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="h-full w-full flex flex-col bg-background">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#1a4a2e] text-white">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-xl">{USER_PROFILE.avatar}</span>
          </div>
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 600 }} className="leading-tight">
              {USER_PROFILE.name}
            </p>
            <p style={{ fontSize: "0.65rem" }} className="text-white/60 leading-tight">
              Nível {USER_PROFILE.level}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
          <span style={{ fontSize: "0.9rem" }}>🪙</span>
          <span style={{ fontSize: "0.85rem", fontWeight: 700 }}>{USER_PROFILE.ecoCoins}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>

      {/* Bottom nav */}
      <div className="flex items-center justify-around py-2 pb-3 bg-white border-t border-[#1a4a2e]/10 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                active ? "text-[#1a4a2e]" : "text-gray-400"
              }`}
            >
              <div className={`p-1.5 rounded-lg ${active ? "bg-[#e8f5e9]" : ""}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span style={{ fontSize: "0.65rem", fontWeight: active ? 700 : 500 }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
