import {
  CalendarDays,
  Check,
  CircleDollarSign,
  Clock,
  Quote,
  Radio,
  Timer,
  Users,
  X,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const LIVE_METRICS = [
  {
    number: "01",
    name: "Velocidad de entrada",
    description:
      "Cuántas personas nuevas entran a tu LIVE por minuto. Si llegan pocas, TikTok entiende que tu transmisión no atrae.",
  },
  {
    number: "02",
    name: "Permanencia promedio",
    description:
      "Cuánto tiempo se queda la gente viendo. Una media baja le indica a TikTok que tu contenido no retiene lo suficiente.",
  },
  {
    number: "03",
    name: "Interacción",
    description:
      "Comentarios, reacciones, preguntas, follows y regalos durante la transmisión. Es la señal de que tu LIVE está viva.",
  },
  {
    number: "04",
    name: "Retención a los 30s",
    description:
      "El porcentaje de personas que sigue contigo después de medio minuto. Es el primer filtro serio de tu transmisión.",
  },
  {
    number: "05",
    name: "Shares",
    description:
      "Cuántos espectadores comparten tu LIVE y atraen tráfico nuevo. Mientras más se comparte, más puertas se abren en 'Para Ti'.",
  },
];

const SUMMARY_METRICS = [
  {
    icon: CalendarDays,
    value: "6 semanas",
    label: "1 módulo por semana",
    hint: "Plan sugerido de avance",
  },
  {
    icon: Clock,
    value: "~14-18 horas",
    label: "de video",
    hint: "Contenido directo, sin relleno",
  },
  {
    icon: Timer,
    value: "4-6 horas",
    label: "semanales sugeridas",
    hint: "Para implementar el sistema",
  },
  {
    icon: CircleDollarSign,
    value: "$97–$247 USD",
    label: "Rango de inversión",
    hint: "Según modalidad y cupo",
  },
];

const TYPICAL_COURSE = [
  "Te enseñan a perseguir trends y bailes.",
  "Tocan TikTok LIVE por encima, sin profundidad.",
  "Te dejan solo con motivación y sin plan.",
];

const THIS_SYSTEM = [
  "4 módulos para crecer seguidores con contenido y SEO.",
  "2 módulos profundos dedicados a TikTok LIVE.",
  "Un plan de 90 días y plantillas para ejecutar hoy.",
];

const CONCLUSIONS = [
  "Tu LIVE no necesita suerte: necesita las 5 métricas a tu favor.",
  "El Módulo 5 convierte esas métricas en decisiones concretas.",
  "Aplicas el sistema, mides y repites lo que funciona.",
];

export default function Differentiator() {
  return (
    <section
      id="metodo"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#07070C] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-0 h-[520px] w-[520px] rounded-full bg-[#25F4EE]/[0.07] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-1/4 h-[480px] w-[480px] rounded-full bg-[#FE2C55]/[0.09] blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="El diferenciador"
          title={
            <>
              No es otro curso de trends. Es un sistema con{" "}
              <span className="bg-gradient-to-r from-[#FE2C55] via-[#FF4D7D] to-[#25F4EE] bg-clip-text text-transparent">
                dos motores
              </span>
              .
            </>
          }
          copy={
            <>
              No es un curso genérico de bailes o trends: combina 4 módulos
              de crecimiento de seguidores con 2 módulos profundos de TikTok
              LIVE (donde falla el 90% de los cursos). Un pilar alimenta al
              otro: los seguidores llenan tus LIVEs y tus LIVEs convierten
              visitantes en seguidores.
            </>
          }
          className="max-w-4xl"
          copyClassName="max-w-3xl"
        />

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7 lg:col-span-7 lg:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-black/25 text-[#25F4EE]">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  La combinación que marca la diferencia
                </p>
                <h3 className="mt-0.5 font-display text-[17px] font-bold tracking-[-0.015em] text-white sm:text-xl">
                  Dos pilares que se retroalimentan
                </h3>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#FE2C55]/20 bg-[linear-gradient(120deg,rgba(254,44,85,.12),rgba(254,44,85,.02))] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5C86]">
                  <Users className="h-3.5 w-3.5" />
                  Pilar 01
                </span>
                <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[10px] font-semibold text-white/60">
                  4 módulos
                </span>
              </div>
              <h4 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                Crecimiento de seguidores
              </h4>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/65 sm:text-sm">
                Perfil que convierte, hooks que frenan el scroll, retención,
                formatos que TikTok empuja y SEO para atraer visitas mientras
                duermes.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {["Módulo 1 · Perfil", "Módulo 2 · Hooks", "Módulo 3 · Formatos", "Módulo 4 · SEO"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.07] bg-black/20 px-2.5 py-1 text-[10.5px] font-medium text-white/45"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="relative my-3 flex items-center justify-center"
            >
              <span className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <span className="relative grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-[#0A0A12] font-display text-[15px] font-bold text-white/45">
                +
              </span>
            </div>

            <div className="rounded-2xl border border-[#25F4EE]/25 bg-[linear-gradient(120deg,rgba(37,244,238,.1),rgba(37,244,238,.02))] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#25F4EE]">
                  <Radio className="h-3.5 w-3.5" />
                  Pilar 02
                </span>
                <span className="rounded-full border border-[#25F4EE]/20 bg-[#25F4EE]/[0.07] px-2.5 py-1 text-[10px] font-semibold text-[#25F4EE]">
                  2 módulos a fondo
                </span>
              </div>
              <h4 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                Dominio de TikTok LIVE
              </h4>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/65 sm:text-sm">
                De tu primera transmisión a las LIVEs con miles de
                espectadores. Dos módulos para entender y activar el algoritmo
                de TikTok LIVE,{" "}
                <strong className="font-semibold text-white">
                  donde falla el 90% de los cursos.
                </strong>
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {["Módulo 5 · LIVE desde cero", "Módulo 6 · LIVEs avanzadas"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.07] bg-black/20 px-2.5 py-1 text-[10.5px] font-medium text-white/45"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
              <span className="h-px w-6 bg-gradient-to-r from-[#FE2C55] to-transparent" />
              Cara a cara
            </div>
            <h3 className="mt-3 font-display text-[22px] font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-[26px]">
              El 90% se queda en la superficie.
              <span className="mt-1 block text-white/40">
                Tú construyes el sistema completo.
              </span>
            </h3>

            <div className="mt-6 flex-1 space-y-3">
              <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-4">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Cursos típicos
                </p>
                <ul className="mt-3 space-y-2.5">
                  {TYPICAL_COURSE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/50"
                    >
                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/25" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#FE2C55]/25 bg-[#FE2C55]/[0.06] p-4">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#FF5C86]">
                  Con TikTok Sin Límites
                </p>
                <ul className="mt-3 space-y-2.5">
                  {THIS_SYSTEM.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/80"
                    >
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#25F4EE]/15 text-[#25F4EE]">
                        <Check className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 border-t border-white/[0.07] pt-4 text-[12px] leading-relaxed text-white/35">
              No es «otro curso de TikTok». Es un sistema con dos motores:
              crecimiento orgánico y LIVEs diseñadas para el algoritmo.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-12 lg:gap-5">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7 lg:col-span-5 lg:p-8">
            <Quote
              aria-hidden="true"
              className="h-6 w-6 text-[#FE2C55]"
            />
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
              La objeción que te está frenando
            </p>
            <p className="mt-3 font-display text-[clamp(1.65rem,3.4vw,2.35rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              «Ya hago LIVEs{" "}
              <span className="text-white/40">y no entra nadie</span>».
            </p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-white/65 sm:text-[15px]">
              No es mala suerte: el algoritmo de LIVE mide 5 métricas en
              tiempo real (velocidad de entrada, permanencia promedio,
              interacción, retención a los 30s y shares) y decide, segundo a
              segundo, si mereces o no más alcance.
            </p>
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#25F4EE]/20 bg-[#25F4EE]/[0.05] p-4">
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#25F4EE]" />
              <p className="text-[13.5px] leading-relaxed text-white/70">
                El{" "}
                <strong className="font-semibold text-white">Módulo 5</strong>{" "}
                te enseña cómo activarlas con ingeniería, no con suerte.
              </p>
            </div>

            <div className="mt-auto pt-7">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/35">
                Conclusiones
              </p>
              <ul className="mt-3 space-y-2">
                {CONCLUSIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/[0.06] bg-black/20 px-3.5 py-3 text-[13px] leading-relaxed text-white/65"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7 lg:col-span-7 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#25F4EE]/20 bg-[#25F4EE]/[0.08] text-[#25F4EE]">
                  <Radio className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                    Lo que mide TikTok mientras transmites
                  </p>
                  <h3 className="mt-0.5 font-display text-[17px] font-bold tracking-[-0.015em] text-white sm:text-xl">
                    Tu LIVE se juzga con estas 5 métricas
                  </h3>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FE2C55]/25 bg-[#FE2C55]/[0.08] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#FF5C86]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FE2C55]" />
                En tiempo real
              </span>
            </div>

            <div className="mt-5 space-y-2.5">
              {LIVE_METRICS.map((metric) => (
                <div
                  key={metric.number}
                  className="flex gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 sm:gap-4 sm:p-4"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#FE2C55]/25 bg-[#FE2C55]/[0.08] font-display text-[11px] font-extrabold tracking-tight text-[#FF5C86]">
                    {metric.number}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[14.5px] font-bold tracking-[-0.01em] text-white sm:text-[15px]">
                      {metric.name}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-white/50 sm:text-[13px]">
                      {metric.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#25F4EE]">
                Resumen ejecutivo
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                Lo que necesitas saber antes de empezar.
              </h3>
            </div>
            <p className="text-[12px] text-white/35">
              Un módulo por semana. Un Quick Win por módulo.
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SUMMARY_METRICS.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-black/25 text-[#25F4EE]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-white/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-[clamp(1.55rem,3vw,1.85rem)] font-extrabold leading-none tracking-[-0.035em] text-white">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[13px] font-medium leading-snug text-white/65">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-white/35">
                    {metric.hint}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
