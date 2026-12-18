import { NotFoundContent } from "@/components/errors/not-found-content";

// Route na mile ba notFound() call hole ei page render hoy (404).
export default function NotFound() {
  return <NotFoundContent />;
}
