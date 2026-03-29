import { Listing, User } from "./types";

export const MOCK_USERS: User[] = [
  {
    id: "user1",
    name: "Sarah J.",
    email: "sarah@example.com",
    photoURL: "https://picsum.photos/seed/sarah/200/200",
    rating: 4.8,
    rentalsCompleted: 42,
    role: "owner",
  },
  {
    id: "user2",
    name: "Arjun Sharma",
    email: "arjun@example.com",
    photoURL: "https://picsum.photos/seed/arjun/200/200",
    rating: 4.9,
    rentalsCompleted: 124,
    role: "owner",
  },
  {
    id: "user3",
    name: "Alex",
    email: "alex@example.com",
    photoURL: "https://picsum.photos/seed/alex/200/200",
    rating: 5.0,
    rentalsCompleted: 12,
    role: "renter",
  },
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: "listing1",
    ownerId: "user2",
    title: "Sony Alpha A7 IV",
    description: "The Sony Alpha A7 IV is the ultimate hybrid camera, offering breathtaking 33MP resolution and cinematic 4K video. Perfect for wedding photography, indie filmmaking, or high-end travel content. This kit includes the FE 28-70mm lens and 2 extra batteries.",
    category: "Camera",
    pricePerDay: 1200,
    images: [
      "https://picsum.photos/seed/camera1/800/1000",
      "https://picsum.photos/seed/camera2/800/1000",
    ],
    location: {
      name: "Indiranagar, Bangalore",
      lat: 12.9716,
      lng: 77.6412,
      distance: "2.4 km",
    },
    specs: [
      { label: "Resolution", value: "33.0 MP", icon: "Camera" },
      { label: "Video", value: "4K 60p", icon: "Video" },
      { label: "Storage", value: "Dual Slot", icon: "Cpu" },
    ],
    condition: "Excellent",
    isPremium: true,
    isVerified: true,
  },
  {
    id: "listing2",
    ownerId: "user1",
    title: "DJI Mini 4 Pro",
    description: "Ultimate portable drone with 4K HDR, 34-min flight time, and omnidirectional obstacle sensing.",
    category: "Drone",
    pricePerDay: 1250,
    images: ["https://picsum.photos/seed/drone1/800/1000"],
    location: {
      name: "Koramangala, Bangalore",
      lat: 12.9352,
      lng: 77.6245,
      distance: "4.1 km",
    },
    specs: [
      { label: "Flight Time", value: "34 min", icon: "Wind" },
      { label: "Camera", value: "4K HDR", icon: "Camera" },
    ],
    condition: "Excellent",
    isPremium: true,
    isVerified: true,
  },
  {
    id: "listing3",
    ownerId: "user1",
    title: "JBL Boombox 3",
    description: "Large portable black JBL speaker sitting on a poolside deck at dusk with vibrant ambient lighting and water reflections.",
    category: "Speaker",
    pricePerDay: 400,
    images: ["https://picsum.photos/seed/speaker1/800/1000"],
    location: {
      name: "HSR Layout, Bangalore",
      lat: 12.9103,
      lng: 77.645,
      distance: "5.2 km",
    },
    specs: [
      { label: "Battery", value: "24 hrs", icon: "Battery" },
      { label: "Waterproof", value: "IP67", icon: "Droplets" },
    ],
    condition: "Good",
    isVerified: true,
  },
];
