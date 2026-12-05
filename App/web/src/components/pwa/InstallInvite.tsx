"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, X } from "lucide-react";
import { Isotipo } from "@/components/brand/Logo";
import { useInstall } from "./InstallProvider";

export function InstallInvite() {
  const pathname = usePathname();
  const { ready, standalone, snoozed, canInstall, busy, message, install, dismiss } = useInstall();
  // No interruption while editing project context or reading legal documents.
  if (!ready || standalone || snoozed || !["/", "/login", "/inicio"].includes(pathname)) return null;
  return <aside aria-labelledby="install-title" className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 rounded-[20px] border border-acero-fuerte bg-grafito p-4 shadow-xl sm:left-auto sm:right-5 sm:w-96 md:bottom-5">
    <button type="button" onClick={dismiss} aria-label="Cerrar invitación de instalación" className="absolute right-1 top-1 grid size-11 place-items-center rounded-xl text-niebla hover:text-blanco"><X aria-hidden className="size-5" /></button>
    <div className="flex items-center gap-3 pr-8"><Isotipo size={36} /><h2 id="install-title" className="font-display text-lg font-bold">¿Instalar AgenticOS?</h2></div>
    <p className="mt-3 text-sm text-niebla">Ábrela desde tu pantalla de inicio o escritorio, sin buscar la dirección. Requiere conexión a internet.</p>
    {message && <p role="status" aria-live="polite" className="mt-2 text-sm text-aviso">{message}</p>}
    <div className="mt-4 flex flex-wrap items-center gap-3">
      {canInstall ? <button type="button" disabled={busy} onClick={() => void install()} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-verde px-4 font-semibold text-negro disabled:opacity-50"><Download aria-hidden className="size-4" />{busy ? "Abriendo…" : "Instalar"}</button> : <Link href="/instalar" className="inline-flex min-h-11 items-center rounded-xl bg-verde px-4 font-semibold text-negro">Ver cómo instalar</Link>}
      <button type="button" onClick={dismiss} className="min-h-11 px-2 text-sm text-niebla hover:text-blanco">Ahora no</button>
    </div>
    {canInstall && <Link href="/instalar" className="mt-2 inline-flex min-h-11 items-center text-xs text-cristal underline">Ayuda para iPhone, Android, Mac y Windows</Link>}
  </aside>;
}
