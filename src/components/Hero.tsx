import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Eye,
  Heart,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  CONTACTS,
  WHATSAPP_MESSAGES,
  makeWhatsAppLink,
} from "@/data/content";
import { WhatsAppIcon } from "@/components/Icons";
import { cn } from "@/utils/cn";

const primaryLink = makeWhatsAppLink(
  CONTACTS[0].phone,
  WHATSAPP_MESSAGES.enroll
);
const checklistLink = makeWhatsAppLink(
  CONTACTS[0].phone,
  WHATSAPP_MESSAGES.lead
);

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#06060A] pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0 opacity-80" />
        <div className="absolute -right-40 -top-32 h-[560px] w-[560px] rounded-full bg-[#FE2C55]/25 blur-[140px]" />
        <div className="absolute -left-44 top-1/3 h-[460px] w-[460px] rounded-full bg-[#25F4EE]/[0.14] blur-[140px]" />
        <div className="absolute bottom-0 left-1/2 h-[420px] w-[900px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#FF0055]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          <div className="lg:col-span-7">
            <p className="inline-flex max-w-full items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11.5px] font-medium leading-snug text-white/80 backdrop-blur sm:items-center sm:rounded-full sm:px-4 sm:text-xs">
              <span
                aria-hidden="true"
                className="relative mt-1 flex h-2 w-2 shrink-0 sm:mt-0"
              >
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-[#25F4EE] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25F4EE]" />
              </span>
              <span>
                <span className="font-semibold text-white">Doble Pilar:</span>{" "}
                Seguidores Orgánicos + Alcance Masivo en LIVE
              </span>
            </p>

            <h1 className="mt-6 font-display text-[clamp(1.95rem,7.4vw,3.65rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-balance text-white">
              TikTok Sin Límites:{" "}
              <span className="mt-1.5 block bg-gradient-to-r from-[#FE2C55] via-[#FF4D7D] to-[#FFA5BC] bg-clip-text text-transparent">
                De 0 a 50K Seguidores
              </span>{" "}
              <span className="block">y LIVEs con Miles de Espectadores</span>{" "}
              <span className="block">
                en{" "}
                <span className="bg-gradient-to-r from-[#25F4EE] to-[#9AFBF7] bg-clip-text text-transparent">
                  90 Días
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-[42rem] text-pretty text-[15.5px] leading-[1.7] text-white/65 sm:text-[17px] sm:leading-[1.75]">
              Pasarás de tener un perfil estancado donde publicas y nadie te
              sigue, a{" "}
              <strong className="font-semibold text-white">
                despertar cada mañana con seguidores nuevos
              </strong>{" "}
              y hacer LIVEs donde cientos (y luego miles) de personas se quedan
              pegadas a tu pantalla...{" "}
              <strong className="font-semibold text-white">
                sin pagar un solo centavo en publicidad.
              </strong>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={primaryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#FE2C55] to-[#FF0055] px-5 py-3.5 text-center text-[14px] font-semibold leading-tight text-white shadow-[0_18px_45px_-16px_rgba(254,44,85,.9)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_-14px_rgba(254,44,85,.95)] active:translate-y-0 active:scale-[0.99] sm:w-auto sm:rounded-full sm:px-6 sm:text-[15px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <WhatsAppIcon className="relative h-5 w-5 shrink-0" />
                <span className="relative">
                  Inscribirme / Solicitar Acceso por WhatsApp
                </span>
                <ArrowUpRight className="relative h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={checklistLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-center text-[13.5px] font-semibold leading-tight text-white transition-all duration-300 hover:border-[#25F4EE]/50 hover:bg-[#25F4EE]/[0.08] active:scale-[0.99] sm:w-auto sm:rounded-full sm:px-6 sm:text-sm"
              >
                <Download className="h-4 w-4 shrink-0 text-[#25F4EE]" />
                Descargar Checklist Gratis (5 Puntos LIVE)
              </a>
            </div>

            <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] font-medium text-white/45 sm:gap-x-5">
              {[
                "6 módulos + 5 plantillas",
                "2 módulos de TikTok LIVE",
                "Garantía de 21 días",
              ].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        <HeroComparison />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[350px] lg:mr-0">
      <p className="sr-only">
        Visualización ilustrativa de una transmisión LIVE optimizada: 1.284
        espectadores, comentarios de la comunidad y 342 seguidores nuevos. Los
        datos son un ejemplo.
      </p>

      <div
        aria-hidden="true"
        className="mb-4 flex flex-wrap items-center justify-center gap-2 sm:hidden"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FE2C55]/25 bg-[#FE2C55]/[0.08] px-3 py-1.5 text-[11px] font-semibold text-white/85">
          <Users className="h-3.5 w-3.5 shrink-0 text-[#FE2C55]" />
          1,284 espectadores
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25F4EE]/25 bg-[#25F4EE]/[0.08] px-3 py-1.5 text-[11px] font-semibold text-white/85">
          <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
          +342 seguidores hoy
        </span>
      </div>

      <div className="relative flex w-full justify-center">
        <div aria-hidden="true" className="relative w-[268px] sm:w-[288px]">
          <div className="absolute left-1/2 top-1/2 -z-10 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(254,44,85,.42),rgba(37,244,238,.12)_45%,transparent_70%)] blur-2xl" />

          <div className="relative rounded-[2.7rem] border border-white/15 bg-[linear-gradient(160deg,#24242F,#09090F_35%,#09090F_68%,#1E1522)] p-[7px] shadow-[0_45px_110px_-30px_rgba(254,44,85,.75),inset_0_1px_0_rgba(255,255,255,.2)]">
            <div className="relative h-[556px] overflow-hidden rounded-[2.25rem] bg-[#08080E] sm:h-[584px]">
              <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_0%,rgba(254,44,85,.55)_0%,rgba(107,33,168,.28)_28%,rgba(8,8,14,0)_58%),radial-gradient(70%_50%_at_82%_30%,rgba(37,244,238,.22)_0%,rgba(8,8,14,0)_100%),linear-gradient(180deg,#111018_0%,#08080E_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent" />

              <div className="absolute left-1/2 top-2.5 h-5 w-[72px] -translate-x-1/2 rounded-full bg-black/90" />

              <div className="absolute inset-x-0 top-[3.1rem] flex items-center justify-between px-4">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FE2C55] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_0_18px_rgba(254,44,85,.65)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    LIVE
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/35 px-2 py-1 text-[10px] font-semibold text-white/90 backdrop-blur">
                    <Eye className="h-3 w-3 text-[#25F4EE]" />
                    1,284
                  </span>
                </div>
                <span className="grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-black/30">
                  <X className="h-3 w-3 text-white/65" />
                </span>
              </div>

              <div className="absolute left-1/2 top-[39%] h-56 w-56 -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inset-0 m-auto h-44 w-44 rounded-full border border-white/[0.08]" />
                <span className="absolute inset-0 m-auto h-56 w-56 rounded-full border border-white/[0.05]" />
                <span className="absolute inset-0 m-auto h-28 w-28 animate-ping-slow rounded-full bg-[#FE2C55]/30" />

                <div className="absolute inset-0 m-auto grid h-28 w-28 place-items-center rounded-full border border-white/20 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_25px_60px_-20px_rgba(254,44,85,.8)] backdrop-blur-md">
                  <div className="flex items-end gap-[3px]">
                    {[14, 24, 32, 20, 28, 16, 22].map((height, index) => (
                      <span
                        key={index}
                        className="w-[3px] animate-pulse rounded-full bg-gradient-to-t from-[#25F4EE]/50 to-white"
                        style={{
                          height: `${height}px`,
                          animationDelay: `${index * 140}ms`,
                          animationDuration: "1.5s",
                        }}
                      />
                    ))}
                  </div>
                  <span className="absolute -bottom-6 whitespace-nowrap rounded-full border border-white/10 bg-black/35 px-2.5 py-1 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-white/70 backdrop-blur">
                    Tu LIVE · en directo
                  </span>
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-[9rem] right-6">
                {[
                  {
                    left: "0px",
                    delay: "0s",
                    duration: "4.6s",
                    color: "text-[#FE2C55]",
                    size: "h-4 w-4",
                  },
                  {
                    left: "18px",
                    delay: "-1.7s",
                    duration: "5.2s",
                    color: "text-[#25F4EE]",
                    size: "h-3 w-3",
                  },
                  {
                    left: "-12px",
                    delay: "-3s",
                    duration: "4.9s",
                    color: "text-white/70",
                    size: "h-3 w-3",
                  },
                ].map((heart, index) => (
                  <Heart
                    key={index}
                    className={cn(
                      "absolute bottom-0 animate-heart fill-current",
                      heart.color,
                      heart.size
                    )}
                    style={{
                      left: heart.left,
                      animationDelay: heart.delay,
                      animationDuration: heart.duration,
                    }}
                  />
                ))}
              </div>

              <div className="absolute bottom-[9rem] left-4 right-16 space-y-2">
                {[
                  {
                    name: "Laura G.",
                    initial: "L",
                    avatar: "from-[#FE2C55] to-[#FF7AA0]",
                    text: "Me quedo hasta el final",
                  },
                  {
                    name: "Andrés",
                    initial: "A",
                    avatar: "from-[#25F4EE] to-[#5B8CFF]",
                    text: "¿Cómo retienes a los 30s?",
                  },
                ].map((comment) => (
                  <div
                    key={comment.name}
                    className="flex w-fit max-w-full items-start gap-2 rounded-2xl border border-white/[0.06] bg-black/35 px-2.5 py-2 backdrop-blur-md"
                  >
                    <span
                      className={cn(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[9px] font-extrabold text-white",
                        comment.avatar
                      )}
                    >
                      {comment.initial}
                    </span>
                    <p className="text-[10px] leading-snug text-white/70">
                      <span className="font-semibold text-white">
                        {comment.name}
                      </span>{" "}
                      {comment.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-[4.2rem] left-4 right-[8.25rem] flex items-center gap-2">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#25F4EE] to-[#7B61FF] text-[8px] font-extrabold text-[#06060A]">
                  TÚ
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[10px] font-semibold text-white">
                    @tu.cuenta
                  </p>
                  <p className="text-[8.5px] text-white/40">
                    Anfitrión de la LIVE
                  </p>
                </div>
              </div>

              <div className="absolute inset-x-4 bottom-3 flex items-center gap-2">
                <div className="flex h-9 flex-1 items-center rounded-full border border-white/10 bg-black/40 px-3 text-[10px] text-white/35 backdrop-blur">
                  Comenta algo...
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-black/40">
                  <Heart className="h-3.5 w-3.5 text-white/60" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-28 z-20 hidden w-[150px] animate-float rounded-2xl border border-white/10 bg-[#0B0B12]/90 p-2.5 shadow-[0_22px_60px_-20px_rgba(0,0,0,.95)] backdrop-blur-xl sm:block"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-white/40">
              Espectadores
            </p>
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FE2C55]/15 text-[#FE2C55]">
              <Users className="h-3 w-3" />
            </span>
          </div>
          <p className="mt-1.5 font-display text-[24px] font-extrabold leading-none tracking-[-0.03em] text-white">
            1,284
          </p>
          <p className="mt-1.5 flex items-center gap-1 text-[9px] font-semibold text-[#25F4EE]">
            <TrendingUp className="h-3 w-3 shrink-0" />
            Hacia 'Para Ti'
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-14 right-0 z-20 hidden w-[158px] animate-float-slow rounded-2xl border border-white/10 bg-[#0B0B12]/90 p-2.5 shadow-[0_22px_60px_-20px_rgba(0,0,0,.95)] backdrop-blur-xl sm:block"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-white/40">
              Seguidores nuevos
            </p>
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#25F4EE]/15 text-[#25F4EE]">
              <TrendingUp className="h-3 w-3" />
            </span>
          </div>
          <p className="mt-1.5 font-display text-[22px] font-extrabold leading-none tracking-[-0.03em] text-white">
            +342
          </p>
          <p className="mt-1.5 text-[9px] font-medium text-white/45">
            hoy · crecimiento orgánico
          </p>
        </div>
      </div>

      <p className="mt-5 text-center text-[10.5px] leading-relaxed text-white/35">
        Visualización ilustrativa de una LIVE optimizada. Los datos son un
        ejemplo.
      </p>
    </div>
  );
}

function TrendChart({ variant }: { variant: "flat" | "up" }) {
  if (variant === "flat") {
    return (
      <svg
        viewBox="0 0 220 44"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="h-10 w-full"
      >
        <path
          d="M0 32 C 30 30, 55 34, 85 31 S 140 28, 170 33 S 200 31, 220 32"
          fill="none"
          stroke="rgba(255,255,255,.22)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="220" cy="32" r="3" fill="rgba(255,255,255,.3)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 44"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="h-10 w-full"
    >
      <defs>
        <linearGradient id="hero-up-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#25F4EE" />
          <stop offset="100%" stopColor="#FE2C55" />
        </linearGradient>
        <linearGradient id="hero-up-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FE2C55" stopOpacity=".35" />
          <stop offset="100%" stopColor="#FE2C55" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 38 C 22 37, 38 33, 58 34 S 88 30, 104 26 S 130 18, 152 20 S 184 10, 220 5 L220 44 L0 44 Z"
        fill="url(#hero-up-fill)"
      />
      <path
        d="M0 38 C 22 37, 38 33, 58 34 S 88 30, 104 26 S 130 18, 152 20 S 184 10, 220 5"
        fill="none"
        stroke="url(#hero-up-line)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="220" cy="5" r="3.5" fill="#FFFFFF" />
    </svg>
  );
}

function HeroComparison() {
  return (
    <div className="relative mt-16 sm:mt-20 lg:mt-24">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/40">
            El punto de partida y el punto de llegada
          </p>
          <h2 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
            Donde estás hoy vs. donde puedes estar en el Día 90
          </h2>
        </div>
        <p className="hidden items-center gap-2 text-xs font-medium text-white/40 sm:inline-flex">
          <span className="h-px w-8 bg-gradient-to-r from-white/10 to-[#FE2C55]" />
          Del perfil estancado al alcance orgánico
        </p>
      </div>

      <div className="relative mt-6">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <article className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                Estado A
              </span>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/30">
                Hoy
              </span>
            </div>

            <h3 className="mt-5 font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-white/80 sm:text-2xl">
              Publicas y publicas, sin tracción.
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/50">
              <span className="font-semibold text-white/80">
                Perfil estancado
              </span>
              , pocos seguidores, LIVEs con 3-5 personas (bots o amigos por
              compromiso).
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-white/35">
              Publicas y publicas, pero nada termina de despegar.
            </p>

            <div className="mt-auto pt-6">
              <TrendChart variant="flat" />
              <p className="mt-1 flex items-center gap-2 text-[11.5px] font-medium text-white/40">
                <TrendingDown className="h-3.5 w-3.5 shrink-0" />
                Tu esfuerzo no se traduce en alcance.
              </p>
            </div>
          </article>

          <div className="h-full rounded-3xl bg-gradient-to-br from-[#FE2C55] via-[#FF0055]/50 to-[#25F4EE] p-px shadow-[0_30px_80px_-45px_rgba(254,44,85,.8)]">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[23px] bg-[#0A0A12] p-5 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#25F4EE]/[0.12] blur-3xl"
              />

              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#25F4EE]/30 bg-[#25F4EE]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#25F4EE]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25F4EE] shadow-[0_0_10px_#25F4EE]" />
                  Estado B
                </span>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/35">
                  Día 90
                </span>
              </div>

              <h3 className="relative mt-5 font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                Crecimiento orgánico real
              </h3>
              <p className="relative mt-3 text-[14.5px] leading-relaxed text-white/75">
                <span className="font-semibold text-white">
                  Crecimiento diario orgánico de seguidores
                </span>{" "}
                + LIVEs con alcance masivo en la página 'Para Ti'.
              </p>
              <p className="relative mt-2 text-[13px] leading-relaxed text-white/45">
                Cientos (y luego miles) de personas se quedan pegadas a tu
                pantalla.
              </p>

              <div className="relative mt-auto pt-6">
                <TrendChart variant="up" />
                <p className="mt-1 flex items-center gap-2 text-[11.5px] font-medium text-white/60">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#25F4EE]" />
                  Sin pagar un solo centavo en publicidad.
                </p>
              </div>
            </article>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-[#0B0B12] shadow-[0_0_30px_rgba(254,44,85,.45)] md:grid"
        >
          <ArrowRight className="h-4 w-4 text-[#25F4EE]" />
        </span>
      </div>
    </div>
  );
}
