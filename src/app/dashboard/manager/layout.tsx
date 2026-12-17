import { requireRole } from "@/lib/session";

// Session check করার আগে পেজ render হবে না (blocking) - eta jene rakhe Next.js।
export const instant = false;

// শুধু Catering Manager এই ফোল্ডারের পেজ দেখতে পারবে।
export default async function ManagerLayout({ children }: { children: React.ReactNode }) {
  await requireRole("manager");
  return children;
}
