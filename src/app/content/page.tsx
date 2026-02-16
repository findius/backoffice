import { DashboardLayout } from "@/components/DashboardLayout";
import { FileText } from "lucide-react";

export default function ContentPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Content</h1>
          <p className="text-slate-500 mt-1">
            Content-Verwaltung und Generierung
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm p-12 text-center">
          <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-slate-700">
            Kommt bald
          </h2>
          <p className="text-slate-400 mt-1 text-sm">
            Content-Management wird hier in Kürze verfügbar sein.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
