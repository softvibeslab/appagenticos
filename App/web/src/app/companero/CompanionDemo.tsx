"use client";

import { useEffect, useState } from "react";
import { CompanionSlot } from "@/components/companion/CompanionSlot";
import { VISEMES, type VisemeId } from "@/components/companion/expressions";
import type { CompanionLod } from "@/components/companion/lod";
import { Button } from "@/components/ui";

export function CompanionDemo() {
  const [waves, setWaves] = useState(0);
  const [loopWave, setLoopWave] = useState(false);
  const [autoSmile, setAutoSmile] = useState(true);
  const [smile, setSmile] = useState(0.8);
  const [autoBlink, setAutoBlink] = useState(true);
  const [blink, setBlink] = useState(0);
  const [viseme, setViseme] = useState<VisemeId | "">("");
  const [audioLevel, setAudioLevel] = useState(0);
  const [voice, setVoice] = useState(false);
  const [lod, setLod] = useState<CompanionLod | null>(null);

  useEffect(() => {
    if (!voice) return;
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const t = (now - started) / 1000;
      const syllable = 0.5 + 0.5 * Math.sin(t * 8);
      const phrase = 0.35 + 0.65 * Math.max(0, Math.sin(t * 1.6));
      setAudioLevel(Math.round(syllable * phrase * 100) / 100);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [voice]);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)]">
      <div className="mx-auto h-[28rem] w-full max-w-md">
        <CompanionSlot
          greet
          label="Compañero AgenticOS saludando"
          animation={loopWave ? "wave" : "idle"}
          waveSignal={waves}
          expression={{
            smile: autoSmile ? undefined : smile,
            blink: autoBlink ? undefined : blink,
          }}
          viseme={viseme ? { id: viseme, weight: 1 } : null}
          audioLevel={voice || audioLevel > 0 ? audioLevel : undefined}
          onReady={({ lod: readyLod }) => setLod(readyLod)}
        />
      </div>

      <div className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-medium text-verde">Referencia · no requiere sesión</p>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Hola, soy Compañero</h1>
          <p className="max-w-xl text-niebla">
            Mascota de AgenticOS. En Inicio saluda junto a tu nombre. Aquí puedes probar el saludo, la cara y un nivel de voz
            antes de conectar un agente.
          </p>
          <p className="text-sm text-niebla">Detalle: {lod ?? "eligiendo…"}</p>
        </header>

        <section className="space-y-4 rounded-[24px] border border-acero bg-grafito p-5">
          <div className="flex flex-wrap gap-3">
            <Button type="button" onClick={() => { setLoopWave(false); setWaves((value) => value + 1); }}>
              Saludar
            </Button>
            <Button type="button" variant={loopWave ? "primary" : "secondary"} onClick={() => setLoopWave((value) => !value)}>
              {loopWave ? "Volver a Idle" : "Repetir el saludo"}
            </Button>
            <Button type="button" variant={voice ? "primary" : "secondary"} onClick={() => setVoice((value) => !value)}>
              {voice ? "Detener voz de prueba" : "Simular voz"}
            </Button>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={autoSmile} onChange={(event) => setAutoSmile(event.target.checked)} />
            Sonrisa de la animación
          </label>
          <Range label="Sonrisa" value={smile} disabled={autoSmile} onChange={setSmile} />

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={autoBlink} onChange={(event) => setAutoBlink(event.target.checked)} />
            Parpadeo de la animación
          </label>
          <Range label="Parpadeo" value={blink} disabled={autoBlink} onChange={setBlink} />

          <label className="block text-sm">
            <span className="mb-1.5 block text-niebla">Visema</span>
            <select
              value={viseme}
              onChange={(event) => setViseme(event.target.value as VisemeId | "")}
              className="min-h-11 w-full rounded-[12px] border border-acero bg-grafito-alto px-3 text-blanco"
            >
              <option value="">Ninguno (usa el nivel de voz)</option>
              {VISEMES.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </label>

          <Range
            label="Nivel de voz"
            value={audioLevel}
            disabled={voice || viseme !== ""}
            onChange={(value) => {
              setVoice(false);
              setAudioLevel(value);
            }}
          />
          <p className="text-xs text-niebla">
            El visema gana al nivel de voz. <code>jawOpen</code> en la prop <code>expression</code> gana a los dos. Con movimiento reducido, Compañero se queda quieto y sin bloom.
          </p>
        </section>
      </div>
    </div>
  );
}

function Range({ label, value, disabled, onChange }: { label: string; value: number; disabled?: boolean; onChange: (value: number) => void }) {
  return (
    <label className={`block text-sm ${disabled ? "opacity-50" : ""}`}>
      <span className="mb-1.5 flex justify-between text-niebla">
        <span>{label}</span>
        <span className="tabular-nums text-blanco">{value.toFixed(2)}</span>
      </span>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-verde"
      />
    </label>
  );
}
