import { getSession } from '@/lib/auth';
import AdminDashboard from '@/components/admin/AdminDashboard';

export default async function YonetimPage() {
  const session = await getSession();

  // The layout already handles the redirect, so we just render the dashboard.
  return <AdminDashboard user={session} />;
}
