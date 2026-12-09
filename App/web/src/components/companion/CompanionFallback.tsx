/** Shown while the three.js chunk or the GLB is still loading. No WebGL. */
export function CompanionFallback({ label = "Cargando a Compañero…" }: { label?: string }) {
  return (
    <div className="grid h-full w-full place-items-center px-4 text-center" role="status">
      <span className="inline-flex items-center gap-2 text-sm text-niebla">
        <span aria-hidden className="size-2 rounded-full bg-verde" />
        {label}
      </span>
    </div>
  );
}

export function CompanionError({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="grid h-full w-full place-items-center px-4 text-center" role="alert">
      <div className="max-w-xs space-y-3">
        <p className="text-sm text-blanco">No pude mostrar a Compañero.</p>
        <p className="text-xs text-niebla">
          {onRetry ? "Hace falta WebGL, o el modelo no se pudo cargar." : "Este navegador no ofrece WebGL, así que Compañero no puede mostrarse."}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-11 items-center justify-center rounded-[12px] bg-verde px-4 font-display text-sm font-semibold text-negro hover:bg-menta"
          >
            Reintentar
          </button>
        )}
      </div>
    </div>
  );
}
