import { Home, Map as MapIcon, PlusCircle, Receipt, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

export default function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: "Explore", path: "/" },
    { icon: MapIcon, label: "Map", path: "/map" },
    { icon: PlusCircle, label: "List", path: "/list", isCenter: true },
    { icon: Receipt, label: "Bookings", path: "/bookings" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full h-20 bg-white/80 backdrop-blur-xl z-50 rounded-t-[2rem] shadow-[0_-8px_24px_rgba(85,66,213,0.06)] flex justify-around items-center px-4 pb-4">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        
        if (item.isCenter) {
          return (
            <Link
              key={item.path}
              to={item.path}
              className="relative -top-8 bg-primary text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-primary/30 active:scale-90 transition-all duration-150"
            >
              <item.icon className="w-8 h-8" />
            </Link>
          );
        }

        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center transition-all duration-150 active:scale-90",
              isActive ? "text-primary scale-110" : "text-on-surface-variant opacity-60 hover:scale-105"
            )}
          >
            <item.icon className={cn("w-6 h-6", isActive && "fill-current")} />
            <span className="font-body text-[11px] font-semibold mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
