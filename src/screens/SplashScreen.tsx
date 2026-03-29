import { motion } from "motion/react";
import { Bot } from "lucide-react";

export default function SplashScreen() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 overflow-hidden bg-surface-container-lowest">
      {/* Subtle Ambient Background Element */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary-container/10 rounded-full blur-[100px]"></div>

      {/* Central Branding Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo Icon Representation */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex items-center justify-center w-24 h-24"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary-container opacity-10 rounded-[2.5rem] rotate-12 scale-110"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary-container rounded-[2rem] -rotate-6"></div>
          <div className="relative z-20 text-surface-container-lowest">
            <Bot className="w-12 h-12" />
          </div>
        </motion.div>

        {/* Typography Branding */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center space-y-2"
        >
          <h1 className="font-logo text-6xl md:text-7xl font-extrabold tracking-tighter logo-gradient leading-none">
            RentAI
          </h1>
          <p className="font-label text-on-surface-variant font-semibold tracking-[0.2em] uppercase text-xs md:text-sm">
            Editorial Intelligence
          </p>
        </motion.div>

        {/* Minimalist Loading Indicator */}
        <div className="mt-12 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary/20"></div>
        </div>
      </div>

      {/* Bottom Accents (Digital Concierge Vibe) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-0 right-0 px-12 flex flex-col items-center text-center"
      >
        <div className="w-12 h-[2px] bg-surface-variant mb-6"></div>
        <p className="text-on-surface-variant/60 font-medium text-sm max-w-xs">
          Your high-end rental experience, curated by artificial intelligence.
        </p>
      </motion.div>
    </main>
  );
}
