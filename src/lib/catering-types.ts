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
  managerId?: string;
  visible?: boolean;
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

// Manager-er list/details-e customer-er nam/email o ashe.
export type BookingWithCustomer = Booking & {
  customer: { name: string; email: string } | null;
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
