import { ErrorPageActions } from "@/components/errors/error-page-actions";
import { ErrorPageLayout } from "@/components/errors/error-page-layout";

export function NotFoundContent() {
  return (
    <ErrorPageLayout
      code="404"
      title="Page Not Found"
      description="Sorry, the page you're looking for doesn't exist or may have been moved."
    >
      <ErrorPageActions primaryLabel="Go to Home" primaryHref="/" />
    </ErrorPageLayout>
  );
}
