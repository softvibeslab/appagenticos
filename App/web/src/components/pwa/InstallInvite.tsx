"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Download, X } from "lucide-react";
import { useInstall } from "./InstallProvider";

/** Compact welcome strip in document flow: never overlays content or navigation. */
export function InstallInvite() {
  const { ready, standalone, installed, showWelcome, canInstall, busy, message, install, dismiss, markWelcomeSeen } = useInstall();
  const visible = ready && !standalone && !installed && showWelcome;
  useEffect(() => { if (visible) markWelcomeSeen(); }, [visible, markWelcomeSeen]);
  if (!visible) return null;
  return <aside aria-label="Instalar AgenticOS" data-install-invite className="border-y border-acero bg-grafito/60 px-3 sm:px-5">
    <div className="mx-auto flex min-h-11 max-w-6xl items-center gap-2 text-xs sm:text-sm">
      <Download aria-hidden className="hidden size-4 shrink-0 text-niebla sm:block" />
      <p className="flex-1 text-niebla">AgenticOS, a un toque</p>
      {canInstall ? <button type="button" disabled={busy} onClick={() => void install()} className="min-h-11 px-2 font-semibold text-cristal hover:text-verde disabled:opacity-50">{busy ? "Abriendo…" : "Instalar"}</button> : <Link href="/instalar" className="inline-flex min-h-11 items-center px-2 font-semibold text-cristal hover:text-verde">Cómo instalar</Link>}
      <button type="button" onClick={dismiss} aria-label="Cerrar invitación de instalación" className="grid size-11 shrink-0 place-items-center rounded-lg text-niebla hover:text-blanco"><X aria-hidden className="size-4" /></button>
    </div>
    {message && <p role="status" className="mx-auto max-w-6xl pb-2 text-xs text-aviso">{message}</p>}
  </aside>;
}

/** Profile remains actionable after dismissing the welcome, unless installation is detected. */
export function ProfileInstall() {
  const { ready, standalone, installed, canInstall, busy, message, install } = useInstall();
  if (!ready || standalone || installed) return null;
  return <section data-profile-install aria-labelledby="profile-install-title" className="rounded-[20px] border border-acero bg-grafito px-5 py-3">
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <div><h2 id="profile-install-title" className="font-display font-semibold">Instalar AgenticOS</h2><p className="mt-1 text-xs text-niebla">Acceso desde tu pantalla de inicio o escritorio.</p></div>
      {canInstall ? <button type="button" disabled={busy} onClick={() => void install()} className="min-h-11 font-semibold text-cristal hover:text-verde disabled:opacity-50">{busy ? "Abriendo…" : "Instalar"}</button> : <Link href="/instalar" className="inline-flex min-h-11 items-center text-sm font-semibold text-cristal hover:text-verde">Ver instrucciones</Link>}
    </div>
    {canInstall && <Link href="/instalar" className="inline-flex min-h-11 items-center text-xs text-niebla underline">Ayuda para tu dispositivo</Link>}
    {message && <p role="status" className="text-xs text-aviso">{message}</p>}
  </section>;
}
