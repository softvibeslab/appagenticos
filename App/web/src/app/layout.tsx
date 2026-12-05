import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { InstallProvider } from "@/components/pwa/InstallProvider";
import { InstallInvite } from "@/components/pwa/InstallInvite";
import "./globals.css";

const inter = localFont({
  src: "../fonts/Inter.ttf",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const interTight = localFont({
  src: "../fonts/InterTight.ttf",
  variable: "--font-inter-tight",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: { default: "AgenticOS by Softvibes", template: "%s · AgenticOS" },
  description: "Menos prompts, más sistemas. Tu centro de mando para convertir trabajo real en flujos con IA.",
  icons: { icon: "/brand/favicon.svg", apple: "/brand/apple-touch-icon.png" },
  applicationName: "AgenticOS",
  appleWebApp: { capable: true, title: "AgenticOS", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#070B0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${interTight.variable}`}>
      <body className="min-h-dvh bg-negro text-blanco"><InstallProvider>{children}<InstallInvite /></InstallProvider></body>
    </html>
  );
}
