import { PageHeader } from "@/components/common/PageHeader";
import { AdminLayout } from "@/layouts/AdminLayout";

export function DashboardPage() {
  return (
    <AdminLayout>
      <PageHeader title="Dashboard" />
      <section
        aria-label="Dashboard content"
        className="min-h-[calc(100vh-10rem)] w-full rounded-xl bg-[var(--brand-background)]"
      />
    </AdminLayout>
  );
}
