import {
  ArrowUpRight,
  Check,
  ListChecks,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACTS,
  WHATSAPP_MESSAGES,
  makeWhatsAppLink,
} from "@/data/content";
import { WhatsAppIcon } from "@/components/Icons";

const primaryChecklistLink = makeWhatsAppLink(
  CONTACTS[0].phone,
  WHATSAPP_MESSAGES.lead
);
const secondaryChecklistLink = makeWhatsAppLink(
  CONTACTS[1].phone,
  WHATSAPP_MESSAGES.lead
);

const CHECKLIST_POINTS = [
  "Antes de pulsar 'En vivo'",
  "Los primeros 30 segundos",
  "La señal que activa 'Para Ti'",
  "Interacción que retiene",
  "El cierre que convierte en seguidores",
];

export default function LeadMagnet() {
  return (
    <section
      id="checklist"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#07070C] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#FE2C55]/[0.12] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#25F4EE]/[0.08] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#FE2C55]/70 via-white/10 to-[#25F4EE]/70 p-px shadow-[0_45px_130px_-60px_rgba(254,44,85,.7)]">
          <div className="relative overflow-hidden rounded-[31px] bg-[#0A0A12] p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(254,44,85,.16)_0%,rgba(10,10,18,0)_55%),radial-gradient(70%_60%_at_100%_100%,rgba(37,244,238,.12)_0%,rgba(10,10,18,0)_60%)]"
            />
            <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" />

            <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#25F4EE] sm:text-[11px]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FE2C55] shadow-[0_0_12px_#FE2C55]"
                  />
                  Regalo gratuito
                </p>

                <h2 className="mt-4 font-display text-[clamp(1.75rem,4.1vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-balance text-white">
                  El Checklist de 5 Puntos que Hace que TikTok Empuje Tu LIVE a
                  la Página{" "}
                  <span className="text-[#25F4EE]">'Para Ti'</span>{" "}
                  <span className="text-white/45">(Gratis)</span>
                </h2>

                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/60 text-pretty sm:text-base">
                  Los 5 ajustes que separan una LIVE invisible de una
                  transmisión que el algoritmo entiende y empieza a empujar a
                  'Para Ti'. Te lo envío directo por WhatsApp, sin costo y sin
                  compromiso.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={primaryChecklistLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-white px-5 py-3.5 text-center text-[14px] font-bold leading-tight text-[#08080E] shadow-[0_18px_45px_-22px_rgba(255,255,255,.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#25F4EE] active:translate-y-0 active:scale-[0.99] sm:w-auto sm:rounded-full sm:px-6 sm:text-[15px]"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    Recibir Checklist Gratis
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href={secondaryChecklistLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-3 text-center text-[12.5px] font-semibold leading-tight text-white/80 transition-all duration-300 hover:border-[#25F4EE]/45 hover:bg-[#25F4EE]/[0.07] hover:text-white active:scale-[0.99] sm:w-auto sm:rounded-full sm:text-[13px]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25F4EE]" />
                    Pedirlo al +58 424-7418161
                  </a>
                </div>

                <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-white/40">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#25F4EE]" />
                  <span>
                    Se abre WhatsApp con el mensaje{" "}
                    <span className="font-medium text-white/65">
                      "Hola, quiero el checklist gratis de LIVE"
                    </span>{" "}
                    listo para enviar. Sin spam y sin costo.
                  </span>
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto w-full max-w-[350px] lg:ml-auto">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-5 rounded-[2.25rem] bg-gradient-to-br from-[#FE2C55]/25 to-[#25F4EE]/20 blur-2xl"
                  />

                  <div className="relative -rotate-1 rounded-3xl border border-white/10 bg-[#0C0C14] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,.95)] transition-transform duration-500 hover:rotate-0 lg:-rotate-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-[#25F4EE]/20 bg-[#25F4EE]/[0.08] text-[#25F4EE]">
                          <ListChecks className="h-[18px] w-[18px]" />
                        </span>
                        <div className="min-w-0">
                          <p className="whitespace-nowrap text-[8.5px] font-semibold uppercase tracking-[0.18em] text-white/35">
                            Checklist gratuito
                          </p>
                          <p className="mt-0.5 whitespace-nowrap font-display text-[12.5px] font-bold tracking-[-0.01em] text-white min-[380px]:text-[14px]">
                            LIVE · 5 puntos clave
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#FE2C55]/25 bg-[#FE2C55]/[0.08] px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-[#FF5C86] min-[380px]:px-2.5 min-[380px]:text-[8.5px] min-[380px]:tracking-[0.14em]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FE2C55]" />
                        En vivo
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {CHECKLIST_POINTS.map((point, index) => (
                        <li
                          key={point}
                          className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-3 py-2.5"
                        >
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-[#25F4EE]/25 bg-[#25F4EE]/10 text-[#25F4EE]">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-[12px] font-medium leading-snug text-white/75">
                            <span className="mr-1.5 font-mono text-[10px] text-[#FF5C86]">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 rounded-2xl border border-white/[0.06] bg-[linear-gradient(120deg,rgba(254,44,85,.1),rgba(37,244,238,.06))] px-3.5 py-3">
                      <p className="text-[10.5px] font-medium leading-relaxed text-white/55">
                        El detalle de cada punto te llega por WhatsApp. Sin
                        costo y sin compromiso.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
