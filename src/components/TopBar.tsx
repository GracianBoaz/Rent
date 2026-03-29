import { Menu, Bell, ArrowLeft, Share2, Heart, MoreVertical } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  showActions?: boolean;
  showMenu?: boolean;
  showNotifications?: boolean;
  showPoweredBy?: boolean;
}

export default function TopBar({
  title = "RentAI",
  showBack = false,
  showActions = false,
  showMenu = true,
  showNotifications = true,
  showPoweredBy = false,
}: TopBarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm">
      <div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-xl mx-auto">
        <div className="flex items-center gap-4">
          {showBack ? (
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95"
            >
              <ArrowLeft className="w-6 h-6 text-primary" />
            </button>
          ) : showMenu ? (
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95">
              <Menu className="w-6 h-6 text-on-surface-variant" />
            </button>
          ) : null}
          
          <h1 className={cn(
            "font-headline font-bold tracking-tight text-xl bg-gradient-to-r from-primary to-secondary-fixed-dim bg-clip-text text-transparent",
            !showBack && !showMenu && "ml-0"
          )}>
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {showPoweredBy && (
            <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded-full mr-2">
              <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant/60">Powered by</span>
              <span className="font-headline font-black text-on-surface text-sm">Razorpay</span>
            </div>
          )}
          
          {showActions ? (
            <div className="flex gap-4">
              <button className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95">
                <Share2 className="w-6 h-6 text-on-surface-variant" />
              </button>
              <button className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95">
                <Heart className="w-6 h-6 text-on-surface-variant" />
              </button>
            </div>
          ) : showNotifications ? (
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95">
              <Bell className="w-6 h-6 text-on-surface-variant" />
            </button>
          ) : location.pathname === "/chat" ? (
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95">
              <MoreVertical className="w-6 h-6 text-on-surface-variant" />
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
