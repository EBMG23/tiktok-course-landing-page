import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  Timer,
  TrendingUp,
} from "lucide-react";
import {
  CONTACTS,
  WHATSAPP_MESSAGES,
  makeWhatsAppLink,
} from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/Icons";
import { cn } from "@/utils/cn";

const INCLUDED = [
  "6 módulos y 31 lecciones en video",
  "4 módulos de crecimiento + 2 módulos profundos de TikTok LIVE",
  "6 Quick Wins para aplicar lo aprendido",
  "5 entregables y plantillas listas para usar",
  "Garantía de 21 días para aplicar el sistema de LIVEs",
];

const GUARANTEE_STEPS = [
  {
    icon: Timer,
    title: "Aplica 21 días",
    copy: "3 LIVEs por semana con el sistema del Módulo 5.",
  },
  {
    icon: TrendingUp,
    title: "Mide tu pico",
    copy: "Compara tus espectadores máximos antes y después.",
  },
  {
    icon: ShieldCheck,
    title: "Si no duplicas, te devolvemos",
    copy: "El 100% de tu dinero. Sin preguntas.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Escríbenos por WhatsApp",
    description:
      "Elige cualquiera de los dos números. Te respondemos para confirmar modalidad y cupo.",
  },
  {
    number: "02",
    title: "Confirma tu modalidad",
    description:
      "Te compartimos las opciones disponibles dentro del rango de inversión.",
  },
  {
    number: "03",
    title: "Empieza por el Módulo 1",
    description:
      "Se activa tu acceso y aplicas el primer Quick Win desde el día 1.",
  },
];

export default function Offer() {
  return (
    <section
      id="garantia"
      className="relative overflow-hidden bg-[#06060A] pb-44 pt-20 sm:pb-32 sm:pt-28 lg:pb-36 lg:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[860px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#FE2C55]/[0.1] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[440px] w-[440px] rounded-full bg-[#25F4EE]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Inversión y garantía"
          title={
            <>
              Empieza con{" "}
              <span className="bg-gradient-to-r from-[#FE2C55] via-[#FF4D7D] to-[#25F4EE] bg-clip-text text-transparent">
                el riesgo de tu lado
              </span>
              .
            </>
          }
          copy={
            <>
              Tienes 21 días para aplicar el sistema de LIVEs y comprobarlo. Si
              no duplicas tu pico de espectadores, te devolvemos el 100%. Así de
              claro.
            </>
          }
          className="max-w-4xl"
          copyClassName="max-w-2xl"
        />

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          <div className="h-full rounded-3xl bg-gradient-to-br from-[#25F4EE]/60 via-white/10 to-[#FE2C55]/60 p-px lg:col-span-7">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[23px] bg-[#0A0A12] p-6 sm:p-8 lg:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#25F4EE]/[0.09] blur-3xl"
              />

              <div className="relative flex items-start gap-3 sm:items-center">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#25F4EE] to-[#0EA5A3] text-[#041014] shadow-[0_12px_35px_-12px_rgba(37,244,238,.8)]">
                  <ShieldCheck className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#25F4EE]">
                    Garantía de 21 días
                  </p>
                  <p className="mt-1 font-display text-[16px] font-bold leading-snug tracking-[-0.015em] text-white sm:text-lg">
                    O duplicas tu pico de espectadores, o te devolvemos tu
                    inversión.
                  </p>
                </div>
              </div>

              <blockquote className="relative mt-7 border-l-2 border-[#25F4EE]/60 pl-4 font-display text-[clamp(1.3rem,2.3vw,1.9rem)] font-bold leading-[1.32] tracking-[-0.02em] text-white sm:pl-5">
                «Si después de aplicar el sistema de LIVEs durante 21 días (3
                lives por semana) no duplicas tu pico de espectadores, te
                devuelvo el 100% de tu dinero. Sin preguntas.»
              </blockquote>

              <div className="relative mt-7 grid gap-3 border-t border-white/[0.07] pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#25F4EE]" />
                  <p className="text-[13px] leading-relaxed text-white/55">
                    Aplica a quienes completan 3 LIVEs por semana durante 21
                    días.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#25F4EE]" />
                  <p className="text-[13px] leading-relaxed text-white/55">
                    Si no duplicas tu pico, nos escribes por WhatsApp y
                    gestionamos la devolución.
                  </p>
                </div>
              </div>

              <div className="relative mt-auto pt-8">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/35">
                  Cómo funciona la garantía
                </p>
                <ol className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {GUARANTEE_STEPS.map((step) => {
                    const Icon = step.icon;

                    return (
                      <li
                        key={step.title}
                        className="rounded-2xl border border-white/[0.06] bg-black/25 p-3.5"
                      >
                        <span className="grid h-8 w-8 place-items-center rounded-xl border border-[#25F4EE]/20 bg-[#25F4EE]/[0.08] text-[#25F4EE]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <p className="mt-3 text-[12.5px] font-semibold leading-snug text-white">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-white/45">
                          {step.copy}
                        </p>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-5 text-[12px] leading-relaxed text-white/35">
                  Tú pones la constancia. El sistema y la garantía hacen el
                  resto.
                </p>
              </div>
            </article>
          </div>

          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#FE2C55]/30 bg-[linear-gradient(180deg,rgba(254,44,85,.12),rgba(10,10,18,.4)_32%,rgba(10,10,18,.65))] p-6 shadow-[0_35px_100px_-55px_rgba(254,44,85,.9)] sm:p-8 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#FE2C55]/[0.14] blur-3xl"
            />

            <div className="relative flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/55">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25F4EE]" />
                Inversión
              </span>
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/30">
                Curso completo
              </span>
            </div>

            <h3 className="relative mt-5 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
              Tu inversión
            </h3>

            <div className="relative mt-2 flex flex-wrap items-end gap-x-2.5 gap-y-1">
              <span className="font-display text-[clamp(2.3rem,5vw,3.15rem)] font-extrabold leading-none tracking-[-0.045em] text-white">
                $97–$247
              </span>
              <span className="pb-1.5 text-[13px] font-bold uppercase tracking-[0.16em] text-white/40">
                USD
              </span>
            </div>

            <p className="relative mt-3 text-[13px] leading-relaxed text-white/50">
              Inversión: $97–$247 USD según modalidad/cupo. Te confirmamos el
              valor final por WhatsApp antes de que pagues.
            </p>

            <ul className="relative mt-6 space-y-2.5">
              {INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/70"
                >
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#25F4EE]/15 text-[#25F4EE]">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="relative mt-auto pt-7">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/35">
                Elige tu número e inscríbete
              </p>

              <div className="mt-3 space-y-2.5">
                {CONTACTS.map((contact, index) => (
                  <a
                    key={contact.id}
                    href={makeWhatsAppLink(
                      contact.phone,
                      WHATSAPP_MESSAGES.offer
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-all duration-300 active:scale-[0.99]",
                      index === 0
                        ? "bg-gradient-to-r from-[#FE2C55] to-[#FF0055] text-white shadow-[0_18px_45px_-18px_rgba(254,44,85,.95)] hover:brightness-110"
                        : "border border-[#25F4EE]/30 bg-[#25F4EE]/[0.07] text-white hover:border-[#25F4EE]/55 hover:bg-[#25F4EE]/[0.13]"
                    )}
                  >
                    <WhatsAppIcon
                      className={cn(
                        "h-5 w-5 shrink-0",
                        index === 1 && "text-[#25F4EE]"
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block text-[9px] font-bold uppercase tracking-[0.16em]",
                          index === 0
                            ? "text-white/70"
                            : "text-[#25F4EE]/80"
                        )}
                      >
                        Inscribirme por WhatsApp
                      </span>
                      <span className="mt-0.5 block font-display text-[15px] font-bold tracking-[-0.01em] sm:text-base">
                        {contact.display}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                        index === 0 ? "text-white/70" : "text-[#25F4EE]/80"
                      )}
                    />
                  </a>
                ))}
              </div>

              <p className="mt-3 text-center text-[11px] leading-relaxed text-white/35">
                Se abre WhatsApp con tu mensaje listo. Modalidad y cupo se
                confirman antes del pago.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:mt-5">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5"
            >
              <p className="font-mono text-[10.5px] font-semibold tracking-wide text-[#FF5C86]">
                {step.number}
              </p>
              <p className="mt-2 font-display text-[15px] font-bold tracking-[-0.015em] text-white">
                {step.title}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-white/50">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
