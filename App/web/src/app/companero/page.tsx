import type { Metadata } from "next";
import { PublicFooter, PublicHeader } from "@/components/site/PublicChrome";
import { CompanionDemo } from "./CompanionDemo";

export const metadata: Metadata = {
  title: "Compañero",
  description: "Referencia del avatar 3D de Compañero AgenticOS: saludo, expresiones y visemas.",
};

/** Public review route. Inicio is behind the session, so this page is the place to look at the mascot without signing in. */
export default function CompaneroPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <CompanionDemo />
      </main>
      <PublicFooter />
    </div>
  );
}
