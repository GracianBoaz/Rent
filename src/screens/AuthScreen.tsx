import React from "react";
import { Eye, Bot } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider, signInWithPopup } from "../firebase";

export default function AuthScreen() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just navigate to home as a fallback
    navigate("/");
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/");
    } catch (error) {
      console.error("Google Login Error:", error);
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen flex flex-col items-center justify-center p-6">
      {/* Login Container */}
      <div className="w-full max-w-sm flex flex-col space-y-10">
        {/* Logo Section */}
        <header className="flex flex-col items-center text-center space-y-2">
          <div className="w-16 h-16 bg-primary-container/10 rounded-2xl flex items-center justify-center mb-4">
            <Bot className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-headline font-black text-4xl tracking-tight text-on-surface">RentAI</h1>
          <p className="text-on-surface-variant font-medium text-sm">Your premium rental concierge.</p>
        </header>

        {/* Form Section */}
        <main className="space-y-6">
          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1" htmlFor="email">Email</label>
              <div className="relative group">
                <input 
                  className="w-full h-14 px-4 bg-surface-container-lowest border-none rounded-xl text-on-surface placeholder:text-outline/50 focus:ring-0 transition-all border-b-2 border-transparent focus:border-primary" 
                  id="email" 
                  placeholder="name@company.com" 
                  type="email" 
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="password">Password</label>
                <a className="text-xs font-bold text-primary hover:opacity-80 transition-opacity" href="#">Forgot password?</a>
              </div>
              <div className="relative group">
                <input 
                  className="w-full h-14 px-4 bg-surface-container-lowest border-none rounded-xl text-on-surface placeholder:text-outline/50 focus:ring-0 transition-all border-b-2 border-transparent focus:border-primary" 
                  id="password" 
                  placeholder="••••••••" 
                  type="password" 
                  required
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant" type="button">
                  <Eye className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Primary Login Button */}
            <button className="w-full h-14 rounded-full signature-gradient text-white font-bold text-lg shadow-[0_8px_24px_rgba(85,66,213,0.15)] hover:scale-[1.02] active:scale-[0.98] transition-all" type="submit">
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center space-x-4 py-2">
            <div className="flex-1 h-[2px] bg-surface-variant rounded-full"></div>
            <span className="text-xs font-bold text-outline uppercase tracking-widest whitespace-nowrap">Or continue with</span>
            <div className="flex-1 h-[2px] bg-surface-variant rounded-full"></div>
          </div>

          {/* Social Login */}
          <button 
            onClick={handleGoogleLogin}
            className="w-full h-14 border-2 border-outline-variant/30 rounded-full bg-surface-container-lowest flex items-center justify-center space-x-3 hover:bg-surface-container-low transition-colors group"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
            </div>
            <span className="font-bold text-on-surface group-hover:opacity-80 transition-opacity">Google</span>
          </button>
        </main>

        {/* Footer */}
        <footer className="text-center">
          <p className="text-on-surface-variant font-medium">
            Don't have an account? 
            <a className="text-primary font-bold hover:underline decoration-2 underline-offset-4 ml-1" href="#">Sign up</a>
          </p>
        </footer>
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-0 right-0 -z-10 w-64 h-64 bg-primary-fixed/30 rounded-full blur-[100px] -mr-32 -mt-32 opacity-50"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-80 h-80 bg-secondary-fixed/20 rounded-full blur-[120px] -ml-40 -mb-40 opacity-40"></div>
    </div>
  );
}
