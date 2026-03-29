import React, { useState, useEffect } from "react";
import { ArrowLeft, Share2, Heart, Camera, Video, Cpu, Star, ShieldCheck, Zap, MessageCircle, ArrowRight, MapPin } from "lucide-react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { MOCK_USERS } from "../constants";
import { cn } from "../lib/utils";
import { db, doc, onSnapshot, handleFirestoreError, OperationType } from "../firebase";

export default function ProductDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const path = `listings/${id}`;
    const unsubscribe = onSnapshot(doc(db, 'listings', id), (snapshot) => {
      if (snapshot.exists()) {
        setListing({ id: snapshot.id, ...snapshot.data() });
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    });

    return () => unsubscribe();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-black mb-4">Listing Not Found</h2>
        <button onClick={() => navigate("/")} className="text-primary font-bold">Go back home</button>
      </div>
    );
  }

  const owner = MOCK_USERS[0]; // In a real app, we'd fetch this from Firestore

  const specIcons: Record<string, any> = {
    Camera: Camera,
    Video: Video,
    Cpu: Cpu,
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      {/* Top AppBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-sm">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-xl mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95">
              <ArrowLeft className="w-6 h-6 text-on-surface-variant" />
            </button>
            <span className="font-headline font-bold tracking-tight text-2xl font-black bg-gradient-to-r from-primary to-secondary-fixed-dim bg-clip-text text-transparent">RentAI</span>
          </div>
          <div className="flex gap-4">
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95">
              <Share2 className="w-6 h-6 text-on-surface-variant" />
            </button>
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-all active:scale-95">
              <Heart className="w-6 h-6 text-on-surface-variant" />
            </button>
          </div>
        </div>
      </nav>

      <main className="pb-32 pt-16">
        {/* Hero Image Gallery */}
        <section className="relative w-full aspect-[4/5] md:aspect-video overflow-hidden">
          <div className="flex h-full w-full overflow-x-auto snap-x snap-mandatory no-scrollbar">
            {listing.images.map((img: string, i: number) => (
              <div key={i} className="shrink-0 w-full h-full snap-center">
                <img className="w-full h-full object-cover" src={img} alt={`${listing.title} ${i + 1}`} />
              </div>
            ))}
          </div>
          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            <div className="w-8 h-1.5 rounded-full bg-surface-container-lowest"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-surface-container-lowest/40"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-surface-container-lowest/40"></div>
          </div>
        </section>

        {/* Product Header Info */}
        <section className="px-6 -mt-8 relative z-20">
          <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0_8px_24px_rgba(85,66,213,0.04)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="inline-block px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant rounded-lg text-xs font-bold tracking-wider mb-3 uppercase">
                  {listing.category}
                </span>
                <h1 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface leading-tight">
                  {listing.title}
                </h1>
              </div>
              <div className="text-right">
                <div className="text-primary font-headline text-2xl font-black">₹{listing.pricePerDay}</div>
                <div className="text-on-surface-variant text-sm font-medium">per day</div>
              </div>
            </div>
            <div className="flex gap-6 py-4 overflow-x-auto no-scrollbar border-y border-outline-variant/10">
              {listing.specs?.map((spec: any, i: number) => {
                const Icon = specIcons[spec.icon] || Camera;
                return (
                  <div key={i} className="flex items-center gap-2 shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                    <span className="text-sm font-semibold text-on-surface-variant">{spec.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Editorial Description */}
        <section className="px-6 mt-10">
          <div className="max-w-screen-md">
            <h3 className="font-headline text-lg font-bold mb-4 ml-2">Experience Pro Quality</h3>
            <p className="text-on-surface-variant leading-relaxed text-lg font-normal tracking-tight">
              {listing.description}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-4 rounded-2xl">
                <ShieldCheck className="w-6 h-6 text-secondary mb-2" />
                <p className="text-sm font-bold">Includes Insurance</p>
                <p className="text-xs text-on-surface-variant">Covered against theft & accidents</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-2xl">
                <Zap className="w-6 h-6 text-tertiary mb-2" />
                <p className="text-sm font-bold">Instant Booking</p>
                <p className="text-xs text-on-surface-variant">Get confirmation in minutes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Owner Profile Card */}
        <section className="px-6 mt-12">
          <div className="bg-surface-container-high/40 p-6 rounded-[2rem] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img className="w-16 h-16 rounded-full object-cover" src={owner.photoURL} alt={owner.name} />
                <div className="absolute -bottom-1 -right-1 bg-secondary-container text-on-secondary-container w-6 h-6 rounded-full flex items-center justify-center border-2 border-surface">
                  <ShieldCheck className="w-3.5 h-3.5 fill-current" />
                </div>
              </div>
              <div>
                <h4 className="font-bold text-on-surface">{owner.name}</h4>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star className="w-3.5 h-3.5 fill-current text-tertiary" />
                  <span className="text-sm font-bold">{owner.rating}</span>
                  <span className="text-xs text-on-surface-variant ml-1 font-medium">({owner.rentalsCompleted} Rentals)</span>
                </div>
              </div>
            </div>
            <button className="px-5 py-2.5 bg-surface-container-lowest text-primary rounded-full text-sm font-bold shadow-sm hover:scale-105 transition-transform active:scale-95">
              View Profile
            </button>
          </div>
        </section>

        {/* Location Section */}
        <section className="px-6 mt-12">
          <h3 className="font-headline text-lg font-bold mb-6 ml-2">Pickup Location</h3>
          <div className="relative h-48 w-full rounded-[2rem] overflow-hidden group">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 grayscale" 
              src="https://picsum.photos/seed/location/800/400" 
              alt="Location Map"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div>
                <p className="text-white font-bold text-lg">{listing.location?.name}</p>
                <p className="text-white/80 text-xs">{listing.location?.distance} from your location</p>
              </div>
              <button className="bg-surface-container-lowest/20 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-sm font-bold border border-white/20 hover:bg-white/30 transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-white/80 backdrop-blur-xl px-6 py-4 shadow-[0_-8px_24px_rgba(85,66,213,0.06)] md:max-w-screen-md md:left-1/2 md:-translate-x-1/2 md:mb-6 md:rounded-full md:bottom-4">
        <div className="flex items-center gap-4">
          <button className="w-14 h-14 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant hover:scale-105 active:scale-95 transition-transform">
            <MessageCircle className="w-6 h-6" />
          </button>
          <Link 
            to={`/booking/${listing.id}`}
            className="flex-1 h-14 bg-gradient-to-r from-secondary to-secondary-fixed-dim text-white rounded-full font-headline font-bold text-lg flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(0,108,77,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Book Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
