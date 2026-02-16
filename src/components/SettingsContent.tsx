"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Save, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function SettingsContent() {
  const [siteName, setSiteName] = useState("findius.io");
  const [marketplace, setMarketplace] = useState("amazon.de");
  const [model, setModel] = useState("gpt-4o");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSaving(false);
    toast.success("Einstellungen gespeichert", {
      description: "Deine Änderungen wurden erfolgreich übernommen.",
    });
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Einstellungen</h1>
        <p className="text-slate-500 mt-1">
          Allgemeine Konfiguration für findius.io
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm">
        {/* General */}
        <div className="p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Allgemein
          </h2>
          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="siteName">Seitenname</Label>
              <Input
                id="siteName"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="z.B. findius.io"
                className="max-w-md h-11"
              />
              <p className="text-xs text-slate-400">
                Der Name wird im Dashboard und in E-Mails verwendet.
              </p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Marketplace */}
        <div className="p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Marktplatz
          </h2>
          <div className="space-y-2">
            <Label htmlFor="marketplace">Standard-Marktplatz</Label>
            <Select value={marketplace} onValueChange={setMarketplace}>
              <SelectTrigger className="max-w-md h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="amazon.de">Amazon.de</SelectItem>
                <SelectItem value="amazon.com">Amazon.com</SelectItem>
                <SelectItem value="amazon.co.uk">Amazon.co.uk</SelectItem>
                <SelectItem value="amazon.fr">Amazon.fr</SelectItem>
                <SelectItem value="amazon.it">Amazon.it</SelectItem>
                <SelectItem value="amazon.es">Amazon.es</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-slate-400">
              Wird für Produktsuchen und Affiliate-Links als Standard verwendet.
            </p>
          </div>
        </div>

        <Separator />

        {/* AI Model */}
        <div className="p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            KI-Modell
          </h2>
          <div className="space-y-2">
            <Label htmlFor="model">OpenAI Modell</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger className="max-w-md h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4o">GPT-4o</SelectItem>
                <SelectItem value="gpt-4o-mini">GPT-4o Mini</SelectItem>
                <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-slate-400">
              Das Modell wird für Content-Generierung und Produktbeschreibungen
              verwendet.
            </p>
          </div>
        </div>

        <Separator />

        {/* Save */}
        <div className="p-6 bg-slate-50/50 rounded-b-xl">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Änderungen werden sofort wirksam.
            </p>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="bg-[#1a1a2e] hover:bg-[#2d2d44] text-white h-10 px-6"
            >
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Speichern...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Speichern
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
