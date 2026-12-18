// Backend API theke asha data-r type gulo.

export type MenuItem = {
  name: string;
  description?: string;
  category?: string;
  image?: string;
};

export type CateringPackage = {
  _id: string;
  name: string;
  description: string;
  category: string;
  image?: string;
  pricePerPerson: number;
  minGuests: number;
  menuItems: MenuItem[];
  additionalInfo?: string;
  businessName?: string;
};

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "preparation"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "rejected";

export type Booking = {
  _id: string;
  packageId: string;
  packageName: string;
  packageImage?: string;
  packagePricePerPerson: number;
  businessName?: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  guestCount: number;
  specialRequirements?: string;
  totalAmount: number;
  status: BookingStatus;
  paymentStatus: "unpaid" | "paid";
  createdAt: string;
};

export type CustomerStats = {
  totalBookings: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  rejected: number;
  recentBookings: Booking[];
};
