export interface OwnerInfo {
  name: string;
  avatar: string;
  trustScore: number;
  ownerRating: number;
  ownerReviews: number;
  verified: boolean;
  responseTime: string;
  member: string;
}

export interface ReviewItem {
  name: string;
  rating: number;
  text: string;
  time: string;
}

export interface Listing {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  location: string;
  trustScore: number;
  badge: string;
  image: string;
  images: string[];
  condition: string;
  demand: string;
  deposit: number;
  description: string;
  included: string[];
  rules: string[];
  ownerInfo: OwnerInfo;
  reviewsList: ReviewItem[];
  ownedByUser: boolean;
  views: number;
  bookings: number;
  status: "active" | "inactive";
  autoPricing: boolean;
}

export interface Rental {
  id: string;
  listingId: number;
  item: string;
  owner: string;
  dates: string;
  total: number;
  status: "upcoming" | "active" | "completed" | "disputed";
  image: string;
}

export interface Message {
  id: number;
  from: string;
  item: string;
  message: string;
  time: string;
  unread: boolean;
}

export interface EarningsPoint {
  month: string;
  earnings: number;
}

export interface Verification {
  label: string;
  done: boolean;
  points: string;
}

export interface User {
  firstName: string;
  lastName: string;
  trustScore: number;
  topRank: string;
  verifications: Verification[];
}

export interface Notification {
  id: number;
  type: "booking" | "message" | "review" | "system";
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface Store {
  listings: Listing[];
  rentals: Rental[];
  messages: Message[];
  earningsData: EarningsPoint[];
  user: User;
  favorites: number[];
  notifications: Notification[];
}
