import React from "react";
import { Settings, ShieldCheck, Star, ChevronRight, LogOut, User, CreditCard, Bell, HelpCircle, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import BottomNav from "../components/BottomNav";
import { useAuth } from "../App";
import { auth } from "../firebase";

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/auth");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-black mb-4">Please log in to view your profile</h2>
        <button onClick={() => navigate("/auth")} className="bg-primary text-white px-8 py-3 rounded-full font-bold">Login</button>
      </div>
    );
  }

  const menuItems = [
    { icon: User, label: "Personal Information", color: "text-primary", bg: "bg-primary/10" },
    { icon: CreditCard, label: "Payment Methods", color: "text-secondary", bg: "bg-secondary/10" },
    { icon: Heart, label: "Wishlist", color: "text-tertiary", bg: "bg-tertiary/10" },
    { icon: Bell, label: "Notifications", color: "text-primary", bg: "bg-primary/10" },
    { icon: ShieldCheck, label: "Security & Privacy", color: "text-secondary", bg: "bg-secondary/10" },
    { icon: HelpCircle, label: "Help Center", color: "text-tertiary", bg: "bg-tertiary/10" },
  ];

  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen pb-32">
      <TopBar title="My Profile" showNotifications={false} />
      
      <main className="pt-24 px-6 max-w-screen-md mx-auto">
        {/* Profile Header Card */}
        <section className="mb-10">
          <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-sm flex flex-col items-center text-center border border-outline-variant/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary-fixed-dim to-tertiary"></div>
            
            <div className="relative mb-6">
              <div className="w-28 h-28 rounded-full p-1.5 bg-gradient-to-tr from-primary to-secondary-fixed-dim">
                <img className="w-full h-full rounded-full object-cover border-4 border-surface-container-lowest" src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} alt={user.displayName || 'User'} />
              </div>
              <div className="absolute bottom-1 right-1 bg-secondary-container text-on-secondary-container w-8 h-8 rounded-full flex items-center justify-center border-4 border-surface-container-lowest shadow-md">
                <ShieldCheck className="w-4 h-4 fill-current" />
              </div>
            </div>

            <h2 className="font-headline text-3xl font-black text-on-surface mb-1">{user.displayName}</h2>
            <p className="text-on-surface-variant font-semibold text-sm mb-6 uppercase tracking-widest">{isAdmin ? 'Admin' : 'Client'} Member</p>
            
            <div className="flex gap-8 py-4 px-8 bg-surface-container-low rounded-2xl w-full">
              <div className="flex-1 text-center">
                <p className="text-xl font-black text-on-surface">5.0</p>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Rating</p>
              </div>
              <div className="w-px h-8 bg-outline-variant/30 self-center"></div>
              <div className="flex-1 text-center">
                <p className="text-xl font-black text-on-surface">0</p>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Rentals</p>
              </div>
              <div className="w-px h-8 bg-outline-variant/30 self-center"></div>
              <div className="flex-1 text-center">
                <p className="text-xl font-black text-on-surface">0</p>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Reviews</p>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section className="space-y-4 mb-12">
          <h3 className="font-headline text-lg font-bold ml-2">Account Settings</h3>
          <div className="bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-sm border border-outline-variant/10">
            {menuItems.map((item, i) => (
              <button 
                key={i}
                className={`w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors group ${
                  i !== menuItems.length - 1 ? "border-b border-outline-variant/5" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-on-surface">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-outline-variant" />
              </button>
            ))}
          </div>
        </section>

        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          className="w-full h-16 bg-surface-container-high text-on-surface-variant rounded-full font-headline font-bold text-lg flex items-center justify-center gap-3 hover:bg-destructive/10 hover:text-destructive transition-all active:scale-95"
        >
          <LogOut className="w-6 h-6" />
          Log Out
        </button>

        {/* Version Info */}
        <div className="mt-12 text-center">
          <p className="text-[10px] font-bold text-outline-variant uppercase tracking-widest">RentAI v1.0.4 (Stable)</p>
          <p className="text-[10px] font-bold text-outline-variant uppercase tracking-widest mt-1">Made with AI in India</p>
        </div>
      </main>
      
      <BottomNav />
    </div>
  );
}
