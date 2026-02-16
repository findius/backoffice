import { DashboardLayout } from "@/components/DashboardLayout";
import { BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-500 mt-1">
            Traffic- und Nutzungsstatistiken
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm p-12 text-center">
          <BarChart3 className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-slate-700">
            Kommt bald
          </h2>
          <p className="text-slate-400 mt-1 text-sm">
            Analytics werden hier in Kürze verfügbar sein.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
