import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  CONTACTS,
  WHATSAPP_MESSAGES,
  makeWhatsAppLink,
} from "@/data/content";
import { BrandMark, WhatsAppIcon } from "@/components/Icons";
import { cn } from "@/utils/cn";

const NAV_LINKS = [
  { label: "Método", href: "#metodo" },
  { label: "Temario", href: "#temario" },
  { label: "Plantillas", href: "#plantillas" },
  { label: "Garantía", href: "#garantia" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 12);
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[70] border-b backdrop-blur-xl transition-colors duration-300",
          scrolled
            ? "border-white/[0.08] bg-[#06060A]/90"
            : "border-white/[0.05] bg-[#06060A]/65"
        )}
      >
        <div className="relative mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-8">
          <a
            href="#inicio"
            className="flex shrink-0 items-center gap-2.5 rounded-xl"
            aria-label="TikTok Sin Límites, ir al inicio"
          >
            <BrandMark />
            <span className="flex flex-col">
              <span className="whitespace-nowrap font-display text-[15px] font-extrabold leading-none tracking-[-0.025em] sm:text-base">
                TikTok{" "}
                <span className="bg-gradient-to-r from-[#FF5C86] to-[#25F4EE] bg-clip-text text-transparent">
                  Sin Límites
                </span>
              </span>
              <span className="mt-1.5 hidden text-[8.5px] font-semibold uppercase tracking-[0.2em] text-white/35 min-[380px]:block">
                Crecimiento + LIVE
              </span>
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13px] font-medium text-white/65 transition-colors hover:text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-[#FE2C55] after:to-[#25F4EE] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={makeWhatsAppLink(
                CONTACTS[0].phone,
                WHATSAPP_MESSAGES.enroll
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden h-10 items-center gap-2 rounded-full bg-white px-4 text-[13px] font-semibold text-[#09090E] transition-all duration-300 hover:bg-[#25F4EE] active:scale-[0.98] sm:inline-flex lg:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Inscribirme
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-white/25 hover:bg-white/[0.08] lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-[#FE2C55] via-[#FF0055] to-[#25F4EE]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#06060A]/97 px-5 pb-8 pt-24 backdrop-blur-2xl sm:px-8 lg:hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_8%,rgba(254,44,85,.22),transparent_45%),radial-gradient(circle_at_8%_82%,rgba(37,244,238,.12),transparent_42%)]"
          />
          <div className="relative flex flex-1 flex-col">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#25F4EE]">
              Navegación
            </p>
            <nav
              aria-label="Navegación móvil"
              className="mt-4 flex flex-col"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="group flex items-center justify-between border-b border-white/[0.07] py-4 font-display text-[24px] font-bold tracking-[-0.02em] text-white/85 transition-colors hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-5 w-5 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#25F4EE]" />
                </a>
              ))}
            </nav>

            <div className="mt-8">
              <p className="text-[13px] leading-relaxed text-white/45">
                Inscripciones y consultas directas por WhatsApp. Elige
                cualquiera de los dos números:
              </p>
              <div className="mt-4 space-y-2.5">
                {CONTACTS.map((contact, index) => (
                  <a
                    key={contact.id}
                    href={makeWhatsAppLink(
                      contact.phone,
                      index === 0
                        ? WHATSAPP_MESSAGES.enroll
                        : WHATSAPP_MESSAGES.info
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-all duration-300 active:scale-[0.99]",
                      index === 0
                        ? "bg-gradient-to-r from-[#FE2C55] to-[#FF0055] text-white shadow-[0_16px_40px_-18px_rgba(254,44,85,.95)]"
                        : "border border-[#25F4EE]/25 bg-[#25F4EE]/[0.07] text-white"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <WhatsAppIcon
                        className={cn(
                          "h-5 w-5 shrink-0",
                          index === 1 && "text-[#25F4EE]"
                        )}
                      />
                      <span className="flex flex-col text-left leading-tight">
                        <span
                          className={cn(
                            "text-[9.5px] font-semibold uppercase tracking-[0.16em]",
                            index === 0
                              ? "text-white/70"
                              : "text-[#25F4EE]/80"
                          )}
                        >
                          {index === 0
                            ? "Inscribirme por WhatsApp"
                            : "Consultar por WhatsApp"}
                        </span>
                        <span className="mt-1 font-display text-[15px] font-bold">
                          {contact.display}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-auto pt-10 text-[11px] leading-relaxed text-white/30">
              TikTok Sin Límites · Crecimiento de seguidores + Dominio de
              TikTok LIVE
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
