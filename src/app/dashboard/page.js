import DashboardClient from "@/components/DashboardClient";
import { loadTrack } from "@/lib/data";
import { requireSession } from "@/lib/auth-server";

export default async function DashboardPage() {
  await requireSession("/dashboard");
  const curriculum = await loadTrack();
  return <DashboardClient curriculum={curriculum} />;
}
