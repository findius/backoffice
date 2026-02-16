"use client";

import { KPICard } from "./KPICard";
import {
  Users,
  Search,
  MousePointerClick,
  Euro,
  ArrowRight,
  ExternalLink,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const kpis = [
  {
    title: "Besucher heute",
    value: "1.234",
    change: "+12,5%",
    changeType: "positive" as const,
    icon: Users,
    iconColor: "bg-blue-50 text-blue-600",
  },
  {
    title: "Produktsuchen",
    value: "456",
    change: "+8,3%",
    changeType: "positive" as const,
    icon: Search,
    iconColor: "bg-purple-50 text-purple-600",
  },
  {
    title: "Affiliate Klicks",
    value: "89",
    change: "-2,1%",
    changeType: "negative" as const,
    icon: MousePointerClick,
    iconColor: "bg-amber-50 text-amber-600",
  },
  {
    title: "Umsatz (geschätzt)",
    value: "12,50 €",
    change: "+5,7%",
    changeType: "positive" as const,
    icon: Euro,
    iconColor: "bg-emerald-50 text-emerald-600",
  },
];

const recentActivity = [
  {
    action: "Neues Produkt indexiert",
    detail: "Sony WH-1000XM5",
    time: "vor 5 Min.",
    type: "success",
  },
  {
    action: "Affiliate Link geklickt",
    detail: "Amazon.de — Kaffeemaschine",
    time: "vor 12 Min.",
    type: "info",
  },
  {
    action: "Content generiert",
    detail: "Kaufberatung: Gaming Monitore",
    time: "vor 23 Min.",
    type: "success",
  },
  {
    action: "API Fehler",
    detail: "OpenAI Rate Limit erreicht",
    time: "vor 1 Std.",
    type: "warning",
  },
  {
    action: "Neuer Nutzer registriert",
    detail: "über Google — München",
    time: "vor 2 Std.",
    type: "info",
  },
];

export function DashboardContent({ userName }: { userName: string }) {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Willkommen zurück, {userName}
        </h1>
        <p className="text-slate-500 mt-1">
          Hier ist dein Überblick für heute.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-slate-200/60 p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Schnellaktionen
          </h2>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-between h-11 text-left font-normal"
            >
              <span className="flex items-center gap-2">
                <Search className="h-4 w-4 text-slate-400" />
                Produkt suchen
              </span>
              <ArrowRight className="h-4 w-4 text-slate-300" />
            </Button>
            <Button
              variant="outline"
              className="w-full justify-between h-11 text-left font-normal"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="h-4 w-4 text-slate-400" />
                findius.io öffnen
              </span>
              <ArrowRight className="h-4 w-4 text-slate-300" />
            </Button>
            <Button
              variant="outline"
              className="w-full justify-between h-11 text-left font-normal"
            >
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-400" />
                Logs anzeigen
              </span>
              <ArrowRight className="h-4 w-4 text-slate-300" />
            </Button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/60 p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Letzte Aktivitäten
          </h2>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 py-2.5 border-b border-slate-100 last:border-0"
              >
                <div
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    item.type === "success"
                      ? "bg-emerald-400"
                      : item.type === "warning"
                      ? "bg-amber-400"
                      : "bg-blue-400"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700">
                    {item.action}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {item.detail}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="text-xs text-slate-400 font-normal shrink-0"
                >
                  {item.time}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
