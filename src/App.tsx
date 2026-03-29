import React, { useState, useEffect, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { auth, onAuthStateChanged, FirebaseUser, db, doc, getDoc, setDoc, Timestamp } from "./firebase";
import SplashScreen from "./screens/SplashScreen";
import AuthScreen from "./screens/AuthScreen";
import ExploreScreen from "./screens/ExploreScreen";
import MapScreen from "./screens/MapScreen";
import ProductDetailScreen from "./screens/ProductDetailScreen";
import BookingScreen from "./screens/BookingScreen";
import ChatScreen from "./screens/ChatScreen";
import ProfileScreen from "./screens/ProfileScreen";
import ErrorBoundary from "./components/ErrorBoundary";

interface AuthContextType {
  user: FirebaseUser | null;
  loading: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true, isAdmin: false });

export const useAuth = () => useContext(AuthContext);

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [splashLoading, setSplashLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        // Check if user document exists, if not create it
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (!userDoc.exists()) {
          await setDoc(userDocRef, {
            uid: user.uid,
            name: user.displayName || 'Anonymous User',
            email: user.email,
            photoURL: user.photoURL,
            role: 'client',
            rating: 5.0,
            rentalsCompleted: 0,
            createdAt: Timestamp.now()
          });
        } else {
          setIsAdmin(userDoc.data()?.role === 'admin');
        }
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    const splashTimer = setTimeout(() => {
      setSplashLoading(false);
    }, 2500);

    return () => {
      unsubscribe();
      clearTimeout(splashTimer);
    };
  }, []);

  if (splashLoading || loading) {
    return <SplashScreen />;
  }

  return (
    <ErrorBoundary>
      <AuthContext.Provider value={{ user, loading, isAdmin }}>
        <Router>
          <div className="min-h-screen bg-surface selection:bg-primary/20">
            <Routes>
              {/* Main App Routes */}
              <Route path="/" element={<ExploreScreen />} />
              <Route path="/map" element={<MapScreen />} />
              <Route path="/product/:id" element={<ProductDetailScreen />} />
              <Route path="/booking/:id" element={<BookingScreen />} />
              <Route path="/chat" element={<ChatScreen />} />
              <Route path="/profile" element={<ProfileScreen />} />
              
              {/* Auth Routes */}
              <Route path="/auth" element={<AuthScreen />} />
              
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </AuthContext.Provider>
    </ErrorBoundary>
  );
}
