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
  // Admin approval workflow (missing = purono package, approved dhora hoy)।
  approvalStatus?: "pending" | "approved" | "rejected";
  // Admin list-e manager-er info.
  manager?: { name: string; email: string } | null;
  createdAt?: string;
  updatedAt?: string;
};

export type AdminBooking = Booking & {
  customer: { name: string; email: string } | null;
  manager: { name: string; email: string } | null;
};

export type AdminTransaction = Transaction & {
  id: string;
  customer: { name: string; email: string } | null;
  manager: { name: string; email: string } | null;
  packageName: string | null;
  bookingRef: string | null;
};

export type CurrencyRevenue = {
  currency: string;
  total: number;
  count: number;
};

export type AdminCategory = {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  packageCount: number;
  createdAt: string;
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

export type ReviewItem = {
  _id: string;
  bookingId: string;
  packageId: string;
  customerName: string;
  packageName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  emailVerified: boolean;
  createdAt: string | null;
};

export type AdminUserDetails = AdminUser & {
  disabled: boolean;
  packageCount: number;
  bookingCount: number;
};

export type AdminOverview = {
  totalCustomers: number;
  totalManagers: number;
  totalAdmins: number;
  totalPackages: number;
  totalBookings: number;
  pendingBookings: number;
  completedBookings: number;
  totalRevenue: number;
  successfulTransactions: number;
  bookingStatusCounts?: Record<string, number>;
  recentBookings: BookingWithCustomer[];
};

export type ManagerOverview = {
  totalPackages: number;
  totalBookings: number;
  pending: number;
  confirmed: number;
  ongoing: number;
  completed: number;
  rejected: number;
  cancelled: number;
  recentBookings: BookingWithCustomer[];
};

// Payment module pore transaction collection-e ei shape-e data likhbe।
export type Transaction = {
  _id: string;
  bookingId: string;
  transactionId: string;
  paymentIntentId?: string;
  amount: number;
  currency: string;
  method: string;
  status: "pending" | "paid" | "failed" | "refunded";
  createdAt: string;
};

export type TransactionSummary = {
  totalRevenue: number;
  successfulTransactions: number;
};

export type CustomerStats = {
  totalBookings: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  rejected: number;
  // Status onujai count (filter tab-e dekhai)।
  statusCounts?: Record<string, number>;
  recentBookings: Booking[];
};
