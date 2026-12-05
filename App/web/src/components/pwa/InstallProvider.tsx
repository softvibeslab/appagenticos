"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
type InstallState = { ready: boolean; standalone: boolean; snoozed: boolean; canInstall: boolean; busy: boolean; message: string; platform: "ios" | "mac" | "android" | "other"; install: () => Promise<void>; dismiss: () => void };
const InstallContext = createContext<InstallState | null>(null);
const STORAGE_KEY = "agenticos:install-snoozed-until";
const WEEK = 7 * 24 * 60 * 60 * 1000;

export function InstallProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [standalone, setStandalone] = useState(false);
  const [snoozed, setSnoozed] = useState(false);
  const [available, setAvailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [platform, setPlatform] = useState<InstallState["platform"]>("other");
  const deferred = useRef<InstallEvent | null>(null);
  const prompting = useRef(false);
  function dismiss() {
    setSnoozed(true);
    try { localStorage.setItem(STORAGE_KEY, String(Date.now() + WEEK)); } catch { /* Dismiss still works for this visit. */ }
  }
  useEffect(() => {
    const media = window.matchMedia("(display-mode: standalone)");
    const detectStandalone = () => setStandalone(media.matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    const beforeInstall = (event: Event) => {
      event.preventDefault(); deferred.current = event as InstallEvent; setAvailable(true);
    };
    const installed = () => {
      deferred.current = null; setAvailable(false); setStandalone(true); dismiss();
      setMessage("La instalación se completó. Abre AgenticOS desde el icono de tu dispositivo.");
    };
    window.addEventListener("beforeinstallprompt", beforeInstall);
    window.addEventListener("appinstalled", installed);
    media.addEventListener?.("change", detectStandalone);
    // A short delay avoids covering first paint and keeps SSR identical to the initial client render.
    const timer = window.setTimeout(() => {
      detectStandalone();
      const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      setPlatform(ios ? "ios" : /Android/.test(navigator.userAgent) ? "android" : /Mac/.test(navigator.platform) ? "mac" : "other");
      try { setSnoozed(Number(localStorage.getItem(STORAGE_KEY)) > Date.now()); } catch { /* Storage can be unavailable in private browsing. */ }
      setReady(true);
    }, 1000);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator && window.isSecureContext) {
      void navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
        // Manual install guidance remains available even when registration is blocked.
      });
    }
    return () => {
      clearTimeout(timer); window.removeEventListener("beforeinstallprompt", beforeInstall);
      window.removeEventListener("appinstalled", installed); media.removeEventListener?.("change", detectStandalone);
    };
  }, []);

  async function install() {
    const event = deferred.current;
    if (!event || prompting.current) return;
    prompting.current = true; setBusy(true); setMessage("");
    try {
      await event.prompt();
      const choice = await event.userChoice;
      dismiss();
      if (choice.outcome === "accepted") setMessage("Completa la instalación en el cuadro de tu navegador.");
      else setMessage("Puedes instalarla después desde esta página o desde el menú de tu navegador.");
    } catch {
      setMessage("El navegador no pudo abrir el instalador. Usa los pasos de instalación manual.");
    } finally {
      deferred.current = null; setAvailable(false); prompting.current = false; setBusy(false);
    }
  }
  return <InstallContext.Provider value={{ ready, standalone, snoozed, canInstall: available, busy, message, platform, install, dismiss }}>{children}</InstallContext.Provider>;
}

export function useInstall() {
  const value = useContext(InstallContext);
  if (!value) throw new Error("InstallProvider is required");
  return value;
}
