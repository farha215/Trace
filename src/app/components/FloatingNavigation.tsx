import { Home, Settings, Wallet } from "lucide-react";
import { useNavigate, useLocation } from "react-router";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Wallet, label: "Wallet", path: "/wallet" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function FloatingNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show navigation on send/receive pages
  if (location.pathname === "/send" || location.pathname === "/receive") {
    return null;
  }

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/80 backdrop-blur-xl rounded-full px-6 py-3 border border-[#C1BCB1] shadow-lg">
        <div className="flex items-center gap-2">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={index}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full transition-all ${
                  isActive
                    ? "bg-[#313216] text-white"
                    : "text-[#313216] hover:bg-[#C1BCB1]/20"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {isActive && (
                  <span className="text-sm">{item.label}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}