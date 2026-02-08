import { requireSession } from "@/lib/auth-server";
import DashboardPage from "@/components/DashboardPage";

export default async function Home() {
  await requireSession("/");
  return <DashboardPage />;
}
