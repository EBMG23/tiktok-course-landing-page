import { useState } from "react";
import { ArrowUpRight, ChevronDown, Zap } from "lucide-react";
import {
  CONTACTS,
  MODULES,
  TOTAL_LESSONS,
  WHATSAPP_MESSAGES,
  makeWhatsAppLink,
} from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/utils/cn";

const enrollLink = makeWhatsAppLink(
  CONTACTS[0].phone,
  WHATSAPP_MESSAGES.enroll
);

export default function Curriculum() {
  const [openModule, setOpenModule] = useState<number | null>(1);

  return (
    <section
      id="temario"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#08080D] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[460px] w-[460px] translate-x-1/3 -translate-y-1/3 rounded-full bg-[#FE2C55]/[0.12] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#25F4EE]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Malla curricular"
          title={
            <>
              6 módulos,{" "}
              <span className="bg-gradient-to-r from-[#25F4EE] to-[#9AFBF7] bg-clip-text text-transparent">
                {TOTAL_LESSONS} lecciones
              </span>{" "}
              y 6 Quick Wins para ejecutar desde el día 1.
            </>
          }
          copy={
            <>
              Toca cada módulo para ver las lecciones y el Quick Win que te
              llevas. Un módulo por semana, una lección a la vez y una acción
              concreta antes de avanzar.
            </>
          }
          className="max-w-4xl"
          copyClassName="max-w-2xl"
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FE2C55]/20 bg-[#FE2C55]/[0.06] px-3 py-1.5 text-[11px] font-medium text-white/60">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#FE2C55]"
            />
            Módulos 1–4 · Crecimiento de seguidores
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#25F4EE]/20 bg-[#25F4EE]/[0.06] px-3 py-1.5 text-[11px] font-medium text-white/60">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#25F4EE]"
            />
            Módulos 5–6 · TikTok LIVE a fondo
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-white/50">
            {MODULES.length} módulos · {TOTAL_LESSONS} lecciones · 6 Quick Wins
          </span>
        </div>

        <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02]">
            {MODULES.map((courseModule) => {
              const isOpen = openModule === courseModule.number;
              const number = String(courseModule.number).padStart(2, "0");
              const panelId = `modulo-${courseModule.number}-panel`;
              const triggerId = `modulo-${courseModule.number}-trigger`;

              return (
                <div
                  key={courseModule.number}
                  id={`modulo-${courseModule.number}`}
                  className={cn(
                    "scroll-mt-24 border-b border-white/[0.07] transition-colors duration-300 last:border-b-0",
                    isOpen
                      ? "bg-white/[0.03]"
                      : "bg-transparent hover:bg-white/[0.015]"
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      id={triggerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenModule(isOpen ? null : courseModule.number)
                      }
                      className="group flex w-full items-start gap-4 p-5 text-left sm:items-center sm:gap-5 sm:p-6"
                    >
                      <span
                        className={cn(
                          "grid h-11 w-11 shrink-0 place-items-center rounded-2xl border font-display text-[14px] font-extrabold tracking-tight transition-all duration-300 sm:h-12 sm:w-12 sm:text-[15px]",
                          isOpen
                            ? "border-transparent bg-gradient-to-br from-[#FE2C55] to-[#FF0055] text-white shadow-[0_12px_32px_-12px_rgba(254,44,85,.95)]"
                            : "border-white/[0.08] bg-white/[0.03] text-white/40 group-hover:border-[#FE2C55]/40 group-hover:text-white"
                        )}
                      >
                        {number}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] sm:text-[10px]">
                          <span className="text-[#25F4EE]">
                            Módulo {courseModule.number}
                          </span>
                          <span aria-hidden="true" className="text-white/20">
                            ·
                          </span>
                          <span className="text-white/40">
                            Semana {courseModule.week}
                          </span>
                          <span aria-hidden="true" className="text-white/20">
                            ·
                          </span>
                          <span className="text-white/40">
                            {courseModule.lessons.length} lecciones
                          </span>
                          <span aria-hidden="true" className="text-white/20">
                            ·
                          </span>
                          <span className="text-white/40">
                            Quick Win #{courseModule.quickWin.number}
                          </span>
                        </span>
                        <span className="mt-1.5 block font-display text-[15.5px] font-bold leading-snug tracking-[-0.015em] text-white/90 transition-colors group-hover:text-white sm:text-[19px]">
                          {courseModule.title}
                        </span>
                      </span>

                      <span
                        className={cn(
                          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 sm:mt-0",
                          isOpen
                            ? "rotate-180 border-[#FE2C55]/50 bg-[#FE2C55]/15 text-white"
                            : "border-white/10 bg-white/[0.03] text-white/45 group-hover:border-white/25 group-hover:text-white"
                        )}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={cn(
                          "px-5 pb-6 transition-opacity duration-300 sm:px-6 sm:pb-7 sm:pl-[5.75rem] lg:pr-10",
                          isOpen ? "opacity-100" : "opacity-0"
                        )}
                      >
                        <p className="text-[13.5px] leading-relaxed text-white/50 sm:text-sm">
                          {courseModule.summary}
                        </p>

                        <ol className="mt-4">
                          {courseModule.lessons.map((lesson, index) => (
                            <li
                              key={lesson.number}
                              className={cn(
                                "flex gap-3 sm:gap-4",
                                index === 0
                                  ? "pb-3.5"
                                  : "border-t border-white/[0.055] py-3.5"
                              )}
                            >
                              <span className="mt-0.5 grid h-6 w-9 shrink-0 place-items-center rounded-md border border-[#25F4EE]/15 bg-black/25 font-mono text-[10.5px] font-semibold tracking-tight text-[#25F4EE]">
                                {lesson.number}
                              </span>
                              <div className="min-w-0">
                                <p className="text-[13.5px] font-semibold leading-snug text-white/90 sm:text-[14.5px]">
                                  {lesson.title}
                                </p>
                                <p className="mt-1 text-[12.5px] leading-relaxed text-white/45 sm:text-[13px]">
                                  {lesson.detail}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>

                        <div className="mt-4 rounded-2xl border border-[#25F4EE]/20 bg-[linear-gradient(120deg,rgba(37,244,238,.1),rgba(37,244,238,.02))] p-4 sm:mt-5 sm:p-5">
                          <div className="flex items-start gap-3 sm:gap-4">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#25F4EE]/15 text-[#25F4EE]">
                              <Zap className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#25F4EE]">
                                Quick Win #{courseModule.quickWin.number}
                              </p>
                              <p className="mt-1 font-display text-[15px] font-bold tracking-[-0.01em] text-white sm:text-base">
                                {courseModule.quickWin.name}
                              </p>
                              <p className="mt-1 text-[12.5px] leading-relaxed text-white/60 sm:text-[13px]">
                                {courseModule.quickWin.action}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-5 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 text-center sm:flex-row sm:p-6 sm:text-left">
          <div>
            <p className="font-display text-[16px] font-bold tracking-[-0.015em] text-white sm:text-lg">
              ¿Listo para empezar por el Módulo 1?
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-white/50">
              Escríbeme por WhatsApp y te ayudo a elegir la modalidad según tu
              punto de partida.
            </p>
          </div>
          <a
            href={enrollLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FE2C55] to-[#FF0055] px-5 py-3 text-[13.5px] font-semibold text-white shadow-[0_16px_40px_-18px_rgba(254,44,85,.95)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-[0.99] sm:w-auto"
          >
            Quiero mi acceso
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
