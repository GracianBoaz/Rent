import { Search, SlidersHorizontal, MapPin, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { MOCK_LISTINGS } from "../constants";
import TopBar from "../components/TopBar";
import BottomNav from "../components/BottomNav";

export default function MapScreen() {
  const selected = MOCK_LISTINGS[0];

  return (
    <div className="bg-surface font-body text-on-surface antialiased overflow-hidden h-screen">
      <TopBar title="Map Search" />
      
      <main className="relative h-full w-full pt-16 pb-20 overflow-hidden">
        {/* Full Screen Map View Simulation */}
        <div className="absolute inset-0 z-0 bg-surface-dim">
          <img 
            src="https://picsum.photos/seed/map/1200/1200" 
            className="w-full h-full object-cover opacity-40 grayscale" 
            alt="Map"
          />
          <div className="w-full h-full bg-primary/5 absolute inset-0"></div>

          {/* Map Markers */}
          {/* Marker 1 */}
          <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2">
            <div className="bg-primary text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-1 scale-95 hover:scale-105 transition-transform cursor-pointer">
              <span className="text-xs">₹</span>
              <span>1200</span>
            </div>
            <div className="w-2 h-2 bg-primary rotate-45 mx-auto -mt-1 shadow-lg"></div>
          </div>

          {/* Marker 2: Selected */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="bg-secondary-fixed-dim text-on-secondary-container px-5 py-2.5 rounded-full font-bold shadow-[0_8px_24px_rgba(13,225,164,0.3)] flex items-center gap-1 scale-110 transition-transform cursor-pointer border-2 border-white">
              <span className="text-xs">₹</span>
              <span>500</span>
            </div>
            <div className="w-3 h-3 bg-secondary-fixed-dim rotate-45 mx-auto -mt-1.5 border-r-2 border-b-2 border-white"></div>
          </div>

          {/* Marker 3 */}
          <div className="absolute top-[60%] right-[15%] -translate-x-1/2 -translate-y-1/2">
            <div className="bg-primary text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-1 scale-95 hover:scale-105 transition-transform cursor-pointer">
              <span className="text-xs">₹</span>
              <span>2400</span>
            </div>
            <div className="w-2 h-2 bg-primary rotate-45 mx-auto -mt-1 shadow-lg"></div>
          </div>
        </div>

        {/* Top Search Overlay */}
        <div className="relative z-10 px-4 pt-6 max-w-lg mx-auto pointer-events-none">
          <div className="pointer-events-auto space-y-4">
            {/* Search Bar */}
            <div className="bg-surface-container-lowest/90 backdrop-blur-xl rounded-2xl shadow-xl flex items-center px-4 h-14 border border-outline-variant/10">
              <Search className="w-5 h-5 text-primary" />
              <input 
                className="bg-transparent border-none focus:ring-0 w-full font-medium placeholder:text-on-surface-variant/60 ml-2" 
                placeholder="Search premium rentals..." 
                type="text"
              />
              <div className="w-px h-6 bg-outline-variant/30 mx-2"></div>
              <SlidersHorizontal className="w-5 h-5 text-on-surface-variant" />
            </div>

            {/* Radius Slider Overlay */}
            <div className="bg-surface-container-lowest/90 backdrop-blur-xl rounded-2xl shadow-lg p-4 border border-outline-variant/10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-on-surface">Search Radius</span>
                <span className="text-sm font-bold text-primary">12 km</span>
              </div>
              <input 
                className="w-full h-1.5 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary" 
                max="20" 
                min="1" 
                type="range" 
                defaultValue="12"
              />
              <div className="flex justify-between text-[10px] text-on-surface-variant mt-1 font-semibold">
                <span>1km</span>
                <span>20km</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Bottom Sheet (Selected State) */}
        <div className="absolute bottom-4 left-4 right-4 z-20 max-w-md mx-auto">
          <div className="bg-surface-container-lowest rounded-[2rem] shadow-[0_24px_48px_rgba(0,0,0,0.15)] overflow-hidden flex p-3 gap-4 border border-outline-variant/5">
            {/* Image Container */}
            <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
              <img className="w-full h-full object-cover" src={selected.images[0]} alt={selected.title} />
            </div>
            {/* Content Container */}
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">AVAILABLE NOW</span>
                  <Bookmark className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-headline text-lg text-on-surface leading-tight mb-1">{selected.title} Kit</h3>
                <p className="text-xl font-black text-on-surface">₹{selected.pricePerDay} <span className="text-xs font-normal text-on-surface-variant">/ day</span></p>
              </div>
              <Link 
                to={`/product/${selected.id}`}
                className="w-full bg-gradient-to-r from-primary to-primary-container text-white py-2.5 rounded-full text-sm font-bold shadow-md hover:scale-[1.02] text-center transition-transform active:scale-95"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </main>
      
      <BottomNav />
    </div>
  );
}
