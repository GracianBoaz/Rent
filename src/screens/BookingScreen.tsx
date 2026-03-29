import React, { useState, useEffect } from "react";
import { Calendar, Clock, CreditCard, ShieldCheck, ChevronRight, ArrowLeft } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { MOCK_LISTINGS } from "../constants";
import TopBar from "../components/TopBar";
import { db, doc, onSnapshot, handleFirestoreError, OperationType, addDoc, collection, Timestamp } from "../firebase";
import { useAuth } from "../App";

export default function BookingScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [listing, setListing] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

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

  const subtotal = listing.pricePerDay * 2;
  const serviceFee = 150;
  const total = subtotal + serviceFee;

  const handleConfirmBooking = async () => {
    if (!user) {
      navigate("/auth");
      return;
    }

    setBookingLoading(true);
    const path = 'bookings';
    try {
      await addDoc(collection(db, path), {
        listingId: listing.id,
        renterId: user.uid,
        ownerId: listing.ownerId,
        startDate: Timestamp.now(), // In a real app, use selected dates
        endDate: Timestamp.fromDate(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)),
        totalAmount: total,
        status: 'pending',
        createdAt: Timestamp.now()
      });
      navigate("/");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen pb-32">
      <TopBar title="Confirm Booking" showBack={true} showPoweredBy={true} />
      
      <main className="pt-24 px-6 max-w-screen-md mx-auto">
        {/* Product Summary Card */}
        <section className="mb-10">
          <div className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm flex items-center gap-6 border border-outline-variant/10">
            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
              <img className="w-full h-full object-cover" src={listing.images[0]} alt={listing.title} />
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-1 block">{listing.category}</span>
              <h2 className="font-headline text-xl font-extrabold text-on-surface mb-1">{listing.title}</h2>
              <p className="text-secondary font-black text-lg">₹{listing.pricePerDay} <span className="text-xs font-normal text-on-surface-variant">/ day</span></p>
            </div>
          </div>
        </section>

        {/* Date & Time Selection */}
        <section className="mb-10 space-y-6">
          <h3 className="font-headline text-lg font-bold ml-2">Rental Period</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="bg-surface-container-low p-5 rounded-2xl flex items-center justify-between group hover:bg-primary-fixed transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface-container-lowest rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Calendar className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Start Date</p>
                  <p className="font-bold text-on-surface">Oct 12, 2023</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-outline-variant" />
            </button>
            <button className="bg-surface-container-low p-5 rounded-2xl flex items-center justify-between group hover:bg-primary-fixed transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface-container-lowest rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Calendar className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">End Date</p>
                  <p className="font-bold text-on-surface">Oct 14, 2023</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-outline-variant" />
            </button>
          </div>
        </section>

        {/* Payment Method */}
        <section className="mb-10 space-y-6">
          <div className="flex justify-between items-center px-2">
            <h3 className="font-headline text-lg font-bold">Payment Method</h3>
            <button className="text-primary font-bold text-sm">Change</button>
          </div>
          <div className="bg-surface-container-low p-5 rounded-2xl flex items-center justify-between border-2 border-primary/20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-surface-container-lowest rounded-xl flex items-center justify-center text-primary">
                <CreditCard className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Visa Card</p>
                <p className="font-bold text-on-surface">•••• •••• •••• 4242</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
            </div>
          </div>
        </section>

        {/* Order Summary */}
        <section className="mb-12 space-y-6">
          <h3 className="font-headline text-lg font-bold ml-2">Order Summary</h3>
          <div className="bg-surface-container-low p-6 rounded-[2rem] space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant font-medium">₹{listing.pricePerDay} x 2 days</span>
              <span className="font-bold">₹{subtotal}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant font-medium">Service Fee</span>
              <span className="font-bold">₹{serviceFee}</span>
            </div>
            <div className="h-px bg-outline-variant/20 my-2"></div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-black font-headline">Total Amount</span>
              <span className="text-xl font-black text-secondary">₹{total}</span>
            </div>
          </div>
        </section>

        {/* Trust Badge */}
        <div className="flex items-center gap-3 px-6 py-4 bg-secondary-container/10 rounded-2xl mb-12">
          <ShieldCheck className="w-6 h-6 text-secondary" />
          <p className="text-xs font-semibold text-on-secondary-container leading-tight">
            Protected by RentAI Guarantee. Your money is held securely until you confirm pickup.
          </p>
        </div>

        {/* Confirm Button */}
        <button 
          onClick={handleConfirmBooking}
          disabled={bookingLoading}
          className="w-full h-16 bg-gradient-to-r from-primary to-primary-container text-white rounded-full font-headline font-bold text-xl shadow-[0_8px_24px_rgba(85,66,213,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
        >
          {bookingLoading ? "Processing..." : `Confirm & Pay ₹${total}`}
        </button>
      </main>
    </div>
  );
}
