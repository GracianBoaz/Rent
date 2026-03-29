import { ArrowLeft, MoreVertical, Send, Mic, Paperclip, CheckCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MOCK_USERS } from "../constants";
import TopBar from "../components/TopBar";

export default function ChatScreen() {
  const navigate = useNavigate();
  const user = MOCK_USERS[0]; // Rahul Sharma

  const messages = [
    { id: 1, text: "Hey Rahul, is the Sony A7IV available for tomorrow?", sender: "me", time: "10:24 AM", status: "read" },
    { id: 2, text: "Yes, it's available. I just finished a shoot with it today.", sender: "them", time: "10:26 AM" },
    { id: 3, text: "Awesome! Does it come with the 24-70mm lens as well?", sender: "me", time: "10:27 AM", status: "read" },
    { id: 4, text: "Yes, the full kit includes the lens, 2 batteries, and a 128GB SD card.", sender: "them", time: "10:30 AM" },
    { id: 5, text: "Perfect. I'll book it right away through the app.", sender: "me", time: "10:32 AM", status: "sent" },
  ];

  return (
    <div className="bg-surface font-body text-on-surface antialiased h-screen flex flex-col">
      <TopBar title={user.name} showBack={true} showNotifications={false} />
      
      <main className="flex-1 pt-20 pb-24 px-6 overflow-y-auto no-scrollbar space-y-6">
        {/* Date Divider */}
        <div className="flex justify-center my-8">
          <span className="bg-surface-container-high text-on-surface-variant text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">Today</span>
        </div>

        {/* Message List */}
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === "me" ? "items-end" : "items-start"}`}>
            <div className={`max-w-[80%] px-5 py-3.5 rounded-2xl shadow-sm text-sm font-medium leading-relaxed ${
              msg.sender === "me" 
                ? "bg-primary text-white rounded-tr-none" 
                : "bg-surface-container-lowest text-on-surface rounded-tl-none border border-outline-variant/10"
            }`}>
              {msg.text}
            </div>
            <div className="flex items-center gap-1.5 mt-1.5 px-1">
              <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase">{msg.time}</span>
              {msg.sender === "me" && (
                <CheckCheck className={`w-3.5 h-3.5 ${msg.status === "read" ? "text-primary" : "text-outline-variant"}`} />
              )}
            </div>
          </div>
        ))}
      </main>

      {/* Message Input Bar */}
      <footer className="fixed bottom-0 left-0 w-full z-40 bg-white/80 backdrop-blur-xl px-6 py-4 shadow-[0_-8px_24px_rgba(85,66,213,0.06)] md:max-w-screen-md md:left-1/2 md:-translate-x-1/2 md:mb-6 md:rounded-full md:bottom-4">
        <div className="flex items-center gap-3">
          <button className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-colors">
            <Paperclip className="w-5 h-5" />
          </button>
          <div className="flex-1 relative">
            <input 
              className="w-full h-12 bg-surface-container-low border-none rounded-full px-6 text-sm font-medium focus:ring-2 focus:ring-primary transition-all placeholder:text-outline-variant" 
              placeholder="Type your message..." 
              type="text"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary transition-colors">
              <Mic className="w-5 h-5" />
            </button>
          </div>
          <button className="w-12 h-12 flex items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
