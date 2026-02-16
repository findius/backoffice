import { auth } from "@/lib/auth";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DashboardContent } from "@/components/DashboardContent";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <DashboardLayout>
      <DashboardContent userName={session?.user?.name || "Nutzer"} />
    </DashboardLayout>
  );
}
