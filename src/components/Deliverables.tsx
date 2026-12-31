import {
  BarChart3,
  CalendarDays,
  Check,
  FileText,
  ListChecks,
  MonitorPlay,
  TrendingUp,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/utils/cn";

const CALENDAR_CELLS = [
  "none",
  "video",
  "none",
  "video",
  "live",
  "none",
  "video",
  "video",
  "none",
  "none",
  "video",
  "none",
  "live",
  "none",
  "none",
  "video",
  "none",
  "live",
  "video",
  "none",
  "video",
  "video",
  "none",
  "live",
  "none",
  "video",
  "none",
  "none",
] as const;

const CALENDAR_STYLES: Record<string, string> = {
  none: "border-white/[0.04] bg-white/[0.02]",
  video: "border-[#FE2C55]/25 bg-[#FE2C55]/25",
  live: "border-[#25F4EE]/35 bg-[#25F4EE]/35",
};

const GUIDE_PHASES = [
  {
    title: "Pre-Live",
    color: "text-[#FF5C86]",
    checkClass: "border-[#FE2C55]/30 bg-[#FE2C55]/10 text-[#FF5C86]",
    items: ["Título y tema", "Aviso a tu comunidad", "Checklist técnico"],
  },
  {
    title: "Durante",
    color: "text-white/75",
    checkClass: "border-white/15 bg-white/[0.06] text-white/70",
    items: ["Apertura de 30s", "Interacción", "Bloques de valor"],
  },
  {
    title: "Post-Live",
    color: "text-[#25F4EE]",
    checkClass: "border-[#25F4EE]/30 bg-[#25F4EE]/10 text-[#25F4EE]",
    items: ["Cierre y follow", "Revisa tus métricas", "Siguiente LIVE"],
  },
];

const SCRIPT_BLOCKS = [
  { time: "00–05", title: "Apertura y promesa", color: "bg-[#FE2C55]" },
  { time: "05–15", title: "Bloque de valor", color: "bg-[#25F4EE]" },
  { time: "15–25", title: "Interacción y preguntas", color: "bg-[#FE2C55]" },
  { time: "25–30", title: "Cierre y follow", color: "bg-white/40" },
];

const DASHBOARD_BARS = [26, 34, 30, 46, 42, 58, 54, 72, 68, 88, 100];

const TOP_HOOKS = [
  "Si tienes menos de 1.000 seguidores, deja de hacer esto...",
  "Nadie te dice lo que pasa en tus primeros 3 segundos...",
  "Este error hace que TikTok deje de mostrar tus videos...",
];

const cardBase =
  "group flex flex-col rounded-3xl border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,.015))] p-5 transition-colors duration-300 hover:border-white/[0.16] sm:p-6";

const iconBox =
  "grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/[0.08] bg-black/25 text-[#25F4EE] transition-colors duration-300 group-hover:text-white";

const previewBox =
  "rounded-2xl border border-white/[0.08] bg-[#07070C]/90 p-3.5";

const previewLabel =
  "text-[9px] font-semibold uppercase tracking-[0.18em] text-white/35";

export default function Deliverables() {
  return (
    <section
      id="plantillas"
      className="relative overflow-hidden bg-[#06060A] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-24 h-[520px] w-[520px] rounded-full bg-[#FE2C55]/[0.09] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-10 h-[420px] w-[420px] rounded-full bg-[#25F4EE]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionHeading
            eyebrow="Entregables y plantillas"
            title={
              <>
                No te llevas solo videos. Te llevas las{" "}
                <span className="bg-gradient-to-r from-[#FE2C55] via-[#FF4D7D] to-[#25F4EE] bg-clip-text text-transparent">
                  herramientas
                </span>{" "}
                para no frenar.
              </>
            }
            copy={
              <>
                5 entregables listos para usar: el banco de hooks, la guía de
                LIVE en una página, el calendario de 90 días, los guiones de
                30 y 60 minutos y el dashboard para medir lo que funciona.
              </>
            }
            className="max-w-3xl"
          />

          <div className="shrink-0 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-4 lg:text-right">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Valor de referencia total
            </p>
            <p className="mt-1.5 font-display text-[30px] font-extrabold leading-none tracking-[-0.035em] text-white">
              $485{" "}
              <span className="text-[13px] font-bold tracking-normal text-white/40">
                USD
              </span>
            </p>
            <p className="mt-1.5 text-[11.5px] font-medium text-[#25F4EE]">
              Incluido en tu inscripción
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-6">
          <article
            className={cn(cardBase, "md:col-span-2 lg:col-span-3")}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={iconBox}>
                <FileText className="h-[18px] w-[18px]" />
              </span>
              <span className="rounded-full border border-[#25F4EE]/20 bg-[#25F4EE]/[0.07] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#25F4EE]">
                PDF interactivo + Notion
              </span>
            </div>

            <h3 className="mt-4 font-display text-[18px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-xl">
              El Banco de 100 Hooks + 30 CTAs de Follow Probados
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">
              Cientos de aperturas y llamadas a la acción listas para adaptar.
              Encuentras el hook perfecto en segundos, sin quedarte mirando la
              pantalla en blanco.
            </p>

            <div className="mt-5 flex-1">
              <div className={previewBox}>
                <div className="flex items-center justify-between gap-3">
                  <span className={previewLabel}>Vista previa · hooks</span>
                  <span className="font-mono text-[9px] font-semibold text-white/25">
                    01 / 100
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {TOP_HOOKS.map((hook, index) => (
                    <li
                      key={hook}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.025] px-2.5 py-2 text-[11.5px] leading-snug text-white/65"
                    >
                      <span className="mt-px shrink-0 font-mono text-[9.5px] font-bold text-[#25F4EE]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{hook}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#FE2C55]/20 bg-[#FE2C55]/10 px-2.5 py-1 text-[9.5px] font-semibold text-[#FF5C86]">
                    100 hooks
                  </span>
                  <span className="rounded-full border border-[#25F4EE]/20 bg-[#25F4EE]/10 px-2.5 py-1 text-[9.5px] font-semibold text-[#25F4EE]">
                    30 CTAs de follow
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-[11.5px]">
              <span className="flex items-center gap-1.5 font-medium text-white/45">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
                Incluido
              </span>
              <span className="font-medium text-white/35">
                Valor de referencia{" "}
                <span className="font-semibold text-white/75">$147 USD</span>
              </span>
            </div>
          </article>

          <article
            className={cn(cardBase, "md:col-span-2 lg:col-span-3")}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={iconBox}>
                <ListChecks className="h-[18px] w-[18px]" />
              </span>
              <span className="rounded-full border border-[#FE2C55]/20 bg-[#FE2C55]/[0.07] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FF5C86]">
                PDF imprimible
              </span>
            </div>

            <h3 className="mt-4 font-display text-[18px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-xl">
              Guía de LIVE en 1 Página: Checklist Pre-Live, Durante y Post-Live
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/50">
              El checklist de una página para revisar antes, durante y después
              de cada LIVE. Imprímelo y tenlo al lado de la cámara.
            </p>

            <div className="mt-5 flex-1">
              <div className={previewBox}>
                <div className="flex items-center justify-between gap-3">
                  <span className={previewLabel}>1 página · 3 momentos</span>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#25F4EE]">
                    Checklist
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {GUIDE_PHASES.map((phase) => (
                    <div
                      key={phase.title}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-2.5"
                    >
                      <p
                        className={cn(
                          "text-[8.5px] font-bold uppercase tracking-[0.12em]",
                          phase.color
                        )}
                      >
                        {phase.title}
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {phase.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-1.5 text-[9.5px] leading-snug text-white/55"
                          >
                            <span
                              className={cn(
                                "mt-[2px] grid h-3 w-3 shrink-0 place-items-center rounded-[4px] border",
                                phase.checkClass
                              )}
                            >
                              <Check className="h-2 w-2" />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-[11.5px]">
              <span className="flex items-center gap-1.5 font-medium text-white/45">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
                Incluido
              </span>
              <span className="font-medium text-white/35">
                Valor de referencia{" "}
                <span className="font-semibold text-white/75">$47 USD</span>
              </span>
            </div>
          </article>

          <article
            className={cn(cardBase, "md:col-span-2 lg:col-span-2")}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={iconBox}>
                <CalendarDays className="h-[18px] w-[18px]" />
              </span>
              <span className="rounded-full border border-[#25F4EE]/20 bg-[#25F4EE]/[0.07] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#25F4EE]">
                Notion / Google Sheets
              </span>
            </div>

            <h3 className="mt-4 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[18px]">
              Calendario de Crecimiento de 90 Días (Videos + LIVEs)
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-white/50">
              Tu ruta de 90 días con videos y LIVEs organizados por semana.
              Sabes qué toca hoy sin improvisar.
            </p>

            <div className="mt-5 flex-1">
              <div className={previewBox}>
                <div className="flex items-center justify-between gap-3">
                  <span className={previewLabel}>Vista previa · 90 días</span>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#25F4EE]">
                    Videos + LIVEs
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-7 gap-1.5">
                  {CALENDAR_CELLS.map((type, index) => (
                    <span
                      key={index}
                      aria-hidden="true"
                      className={cn(
                        "aspect-square rounded-[5px] border",
                        CALENDAR_STYLES[type]
                      )}
                    />
                  ))}
                </div>

                <div className="mt-3 flex items-center gap-4 text-[9.5px] font-medium text-white/40">
                  <span className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-[2px] bg-[#FE2C55]"
                    />
                    Video
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-[2px] bg-[#25F4EE]"
                    />
                    LIVE
                  </span>
                  <span className="ml-auto font-mono text-[9px] text-white/25">
                    90 días
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-[11.5px]">
              <span className="flex items-center gap-1.5 font-medium text-white/45">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
                Incluido
              </span>
              <span className="font-medium text-white/35">
                Valor de referencia{" "}
                <span className="font-semibold text-white/75">$97 USD</span>
              </span>
            </div>
          </article>

          <article
            className={cn(cardBase, "md:col-span-2 lg:col-span-2")}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={iconBox}>
                <MonitorPlay className="h-[18px] w-[18px]" />
              </span>
              <span className="rounded-full border border-[#FE2C55]/20 bg-[#FE2C55]/[0.07] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FF5C86]">
                Google Docs
              </span>
            </div>

            <h3 className="mt-4 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[18px]">
              Plantilla de Guiones para LIVES de 30 y 60 Minutos
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-white/50">
              Dos estructuras minuto a minuto para LIVE de 30 y 60 minutos:
              apertura, bloques de valor, interacción y cierre.
            </p>

            <div className="mt-5 flex-1">
              <div className={previewBox}>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-gradient-to-r from-[#FE2C55] to-[#FF0055] px-2.5 py-1 text-[9px] font-bold text-white">
                    LIVE 30 min
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] font-semibold text-white/40">
                    LIVE 60 min
                  </span>
                </div>

                <ol className="mt-4 space-y-3 border-l border-white/[0.08] pl-3.5">
                  {SCRIPT_BLOCKS.map((block) => (
                    <li key={block.time} className="relative">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -left-[18px] top-1.5 h-2 w-2 rounded-full",
                          block.color
                        )}
                      />
                      <span className="font-mono text-[9px] font-semibold text-white/30">
                        {block.time}
                      </span>
                      <p className="mt-0.5 text-[11px] font-medium leading-snug text-white/65">
                        {block.title}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-[11.5px]">
              <span className="flex items-center gap-1.5 font-medium text-white/45">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
                Incluido
              </span>
              <span className="font-medium text-white/35">
                Valor de referencia{" "}
                <span className="font-semibold text-white/75">$97 USD</span>
              </span>
            </div>
          </article>

          <article
            className={cn(cardBase, "md:col-span-2 lg:col-span-2")}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={iconBox}>
                <BarChart3 className="h-[18px] w-[18px]" />
              </span>
              <span className="rounded-full border border-[#25F4EE]/20 bg-[#25F4EE]/[0.07] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#25F4EE]">
                Excel / Google Sheets
              </span>
            </div>

            <h3 className="mt-4 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[18px]">
              Dashboard de Analíticas: Tracker de Seguidores y LIVEs
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-white/50">
              Mide seguidores nuevos, espectadores pico, permanencia e
              interacción en una sola hoja. Detecta qué funcionó y repítelo.
            </p>

            <div className="mt-5 flex-1">
              <div className={previewBox}>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className={previewLabel}>Seguidores nuevos</p>
                    <p className="mt-1.5 font-display text-[22px] font-extrabold leading-none tracking-[-0.03em] text-white">
                      +2,480
                    </p>
                  </div>
                  <span className="flex items-center gap-1 rounded-full border border-[#25F4EE]/20 bg-[#25F4EE]/[0.07] px-2 py-1 text-[9px] font-semibold text-[#25F4EE]">
                    <TrendingUp className="h-3 w-3" />
                    90 días
                  </span>
                </div>

                <div className="mt-4 flex h-20 items-end gap-1.5">
                  {DASHBOARD_BARS.map((height, index) => (
                    <span
                      key={index}
                      aria-hidden="true"
                      style={{ height: `${height}%` }}
                      className={cn(
                        "min-h-[3px] flex-1 rounded-t-[3px]",
                        index < 4
                          ? "bg-gradient-to-t from-[#FE2C55]/20 to-[#FE2C55]/60"
                          : index === DASHBOARD_BARS.length - 1
                            ? "bg-gradient-to-t from-[#FE2C55] to-[#FFA5BC]"
                            : "bg-gradient-to-t from-[#25F4EE]/15 to-[#25F4EE]/70"
                      )}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between font-mono text-[9px] text-white/25">
                  <span>Semana 1</span>
                  <span>Semana 13</span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-[11.5px]">
              <span className="flex items-center gap-1.5 font-medium text-white/45">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
                Incluido
              </span>
              <span className="font-medium text-white/35">
                Valor de referencia{" "}
                <span className="font-semibold text-white/75">$97 USD</span>
              </span>
            </div>
          </article>
        </div>

        <p className="mt-5 text-[11.5px] leading-relaxed text-white/35">
          Los valores son de referencia estimada si se adquirieran por
          separado. Los 5 entregables están incluidos en tu inscripción, sin
          compras adicionales.
        </p>
      </div>
    </section>
  );
}
