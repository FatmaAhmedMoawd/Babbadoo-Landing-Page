import { BrandDashboardPage } from '@/features/brand-dashboard/pages/BrandDashboardPage';

export default async function Page({ params }: { params: Promise<{ view?: string[] }> }) {
  const { view } = await params;
  return <BrandDashboardPage view={view?.[0]} />;
}
