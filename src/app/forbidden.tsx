import { AccessDenied } from "@/components/errors/access-denied";

// requireRole() wrong role hole forbidden() throw kore - ei page render hoy (403).
export default function Forbidden() {
  return <AccessDenied />;
}
