import { requireRole } from "@/lib/session";

// Session check করার আগে পেজ render হবে না (blocking) - eta jene rakhe Next.js।
export const instant = false;

// Admin ছাড়া কেউ এই ফোল্ডারের কোনো পেজ দেখতে পারবে না।
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  return children;
}
