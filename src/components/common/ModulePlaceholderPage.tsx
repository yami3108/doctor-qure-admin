import { EmptyState } from "@/components/common/StateFeedback";
import { PageHeader } from "@/components/common/PageHeader";
import { AdminLayout } from "@/layouts/AdminLayout";

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
}

export function ModulePlaceholderPage({
  title,
  description,
}: ModulePlaceholderPageProps) {
  return (
    <AdminLayout>
      <PageHeader title={title} />
      <EmptyState title={title} description={description} />
    </AdminLayout>
  );
}
