"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { deleteMaschine } from "@/app/actions/maschinen";

export function MaschineLoeschenButton({ id, titel }: { id: string; titel: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm(`„${titel}“ wirklich löschen? Bilder werden ebenfalls gelöscht.`)) return;
    setLoading(true);
    const result = await deleteMaschine(id);
    setLoading(false);
    if (result.success) {
      toast.success("Maschine gelöscht.");
      router.refresh();
    } else {
      toast.error(`Löschen fehlgeschlagen: ${result.error ?? "Unbekannter Fehler"}`);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-40"
      title="Löschen"
      aria-label={`${titel} löschen`}
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
