import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontal, Star, MapPin, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { MOCK_LISTINGS } from "../constants";
import TopBar from "../components/TopBar";
import BottomNav from "../components/BottomNav";
import { db, collection, getDocs, onSnapshot, query, orderBy, handleFirestoreError, OperationType, setDoc, doc, Timestamp } from "../firebase";

export default function ExploreScreen() {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const categories = ["Camera", "Drone", "Speaker", "Tools", "Lenses", "Lighting"];

  useEffect(() => {
    const path = 'listings';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (snapshot.empty) {
        // Seed data if empty
        MOCK_LISTINGS.forEach(async (listing) => {
          try {
            await setDoc(doc(db, 'listings', listing.id), {
              ...listing,
              createdAt: Timestamp.now()
            });
          } catch (e) {
            console.error("Error seeding listing:", e);
          }
        });
      } else {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setListings(items);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, []);

  const featured = listings.length > 0 ? listings[0] : null;

  return (
    <div className="bg-surface min-h-screen pb-32">
      <TopBar />
      
      <main className="pt-20 px-6 max-w-screen-xl mx-auto">
        {/* Search Bar Section */}
        <section className="mb-8">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-outline" />
            </div>
            <input 
              className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all placeholder:text-outline-variant font-medium" 
              placeholder="Search premium gear near you..." 
              type="text"
            />
            <div className="absolute inset-y-0 right-4 flex items-center">
              <button className="bg-primary-fixed text-on-primary-fixed p-2 rounded-xl active:scale-90 duration-150">
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Category Horizontal Scroll */}
        <section className="mb-10 -mx-6 px-6 overflow-x-auto no-scrollbar flex gap-3">
          {categories.map((cat, i) => (
            <button 
              key={cat}
              className={`flex-shrink-0 px-6 py-2.5 rounded-2xl font-semibold transition-all active:scale-95 ${
                i === 0 ? "bg-primary text-white shadow-md" : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
              }`}
            >
              {cat}
            </button>
          ))}
        </section>

        {/* Featured Listing (Hero Bento) */}
        {featured && (
          <section className="mb-12">
            <Link to={`/product/${featured.id}`} className="block group">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm">
                <div className="md:col-span-7 h-64 md:h-auto relative overflow-hidden">
                  <img 
                    alt={featured.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={featured.images[0]} 
                  />
                  <div className="absolute top-4 left-4 bg-primary-fixed/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2">
                    <Star className="w-3 h-3 fill-current text-on-primary-fixed" />
                    <span className="text-[11px] font-bold text-on-primary-fixed tracking-wide uppercase">Owner Verified</span>
                  </div>
                </div>
                <div className="md:col-span-5 p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-secondary-container text-on-secondary-container text-[10px] font-black px-2 py-0.5 rounded-lg tracking-widest uppercase">Premium Listing</span>
                  </div>
                  <h2 className="text-3xl font-black font-headline text-on-surface mb-2 leading-tight">{featured.title}</h2>
                  <p className="text-on-surface-variant mb-6 leading-relaxed">{featured.description.slice(0, 100)}...</p>
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <span className="text-2xl font-black text-secondary">₹{featured.pricePerDay}</span>
                      <span className="text-on-surface-variant text-sm font-semibold">/day</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current text-tertiary" />
                      <span className="font-bold">4.9</span>
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-primary to-primary-container text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                    Book Instant
                  </button>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Product Grid */}
        <div className="flex items-end justify-between mb-6">
          <h3 className="text-xl font-extrabold font-headline tracking-tight">Available Nearby</h3>
          <button className="text-primary font-bold text-sm">See all ({listings.length})</button>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/5] bg-surface-container-low rounded-3xl mb-4"></div>
                <div className="h-6 bg-surface-container-low rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-surface-container-low rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
              <Link key={listing.id} to={`/product/${listing.id}`} className="group">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-4 bg-surface-container-low">
                  <img 
                    alt={listing.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    src={listing.images[0]} 
                  />
                  <button className="absolute top-4 right-4 bg-surface-container-lowest/80 backdrop-blur-md p-2 rounded-full active:scale-90 transition-all">
                    <Heart className="w-5 h-5 text-on-surface-variant" />
                  </button>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <span className="bg-primary-fixed text-on-primary-fixed text-[10px] font-bold px-3 py-1 rounded-full backdrop-blur-md">{listing.category}</span>
                  </div>
                </div>
                <div className="px-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-lg text-on-surface">{listing.title}</h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current text-tertiary" />
                      <span className="font-bold text-sm">4.8</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3 text-on-surface-variant text-xs font-semibold">
                    <MapPin className="w-3 h-3" />
                    <span>{listing.location.distance} away</span>
                    <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                    <span className="text-secondary font-bold">Verified Owner</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-black text-secondary tracking-tight">₹{listing.pricePerDay}</span>
                      <span className="text-on-surface-variant text-xs font-medium">/day</span>
                    </div>
                    <button className="bg-surface-container-high text-on-surface px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary hover:text-white transition-all">Rent Now</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      
      <BottomNav />
    </div>
  );
}
