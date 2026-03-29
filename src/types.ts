export interface User {
  id: string;
  name: string;
  email: string;
  photoURL?: string;
  rating: number;
  rentalsCompleted: number;
  role: 'renter' | 'owner';
}

export interface Listing {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  category: string;
  pricePerDay: number;
  images: string[];
  location: {
    name: string;
    lat: number;
    lng: number;
    distance?: string;
  };
  specs: {
    label: string;
    value: string;
    icon: string;
  }[];
  condition: 'Excellent' | 'Good' | 'Fair';
  isPremium?: boolean;
  isVerified?: boolean;
}

export interface Booking {
  id: string;
  listingId: string;
  renterId: string;
  ownerId: string;
  startDate: string;
  endDate: string;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Message {
  id: string;
  bookingId: string;
  senderId: string;
  text: string;
  timestamp: string;
}
