import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import {
  CONTACTS,
  WHATSAPP_MESSAGES,
  makeWhatsAppLink,
  type PhoneContact,
} from "@/data/content";
import {
  BrandMark,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/Icons";

type CopyStatus = {
  id: string;
  ok: boolean;
};

async function writeToClipboard(value: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // El navegador puede bloquear el portapapeles en iframes; probamos el método clásico.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);
  return copied;
}

export default function Footer() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus | null>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const handleCopy = async (contact: PhoneContact) => {
    const ok = await writeToClipboard(contact.display);
    setCopyStatus({ id: contact.id, ok });

    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyStatus(null), 2400);
  };

  return (
    <footer
      id="contacto"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050509] pb-48 pt-16 sm:pb-40 sm:pt-20 lg:pb-44 lg:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FE2C55]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 top-0 h-[420px] w-[420px] rounded-full bg-[#FE2C55]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[380px] w-[380px] rounded-full bg-[#25F4EE]/[0.07] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 rounded-xl"
              aria-label="TikTok Sin Límites, volver al inicio"
            >
              <BrandMark className="h-10 w-10 rounded-[13px]" />
              <span className="flex flex-col">
                <span className="font-display text-[17px] font-extrabold leading-none tracking-[-0.025em]">
                  TikTok{" "}
                  <span className="bg-gradient-to-r from-[#FF5C86] to-[#25F4EE] bg-clip-text text-transparent">
                    Sin Límites
                  </span>
                </span>
                <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Seguidores + LIVE
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-white/55">
              El sistema completo para pasar de 0 a 50K seguidores y hacer
              LIVEs con miles de espectadores en 90 días. Crecimiento orgánico
              de seguidores + dominio de TikTok LIVE.
            </p>

            <div className="mt-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35">
                Sígueme en redes
              </p>
              <div className="mt-3 flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/ezequielbenjamin1202/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 transition-all duration-300 hover:border-[#FE2C55]/40 hover:bg-[#FE2C55]/[0.06]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#F58529,#DD2A7B_55%,#8134AF)] text-white">
                    <InstagramIcon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/35">
                      Instagram
                    </span>
                    <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-white/90">
                      @ezequielbenjamin1202
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </a>

                <a
                  href="https://www.tiktok.com/@ezequielmedina630"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 transition-all duration-300 hover:border-[#25F4EE]/40 hover:bg-[#25F4EE]/[0.06]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-[linear-gradient(135deg,rgba(37,244,238,.22),rgba(254,44,85,.22))] text-white">
                    <TikTokIcon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/35">
                      TikTok
                    </span>
                    <span className="mt-0.5 block truncate text-[13.5px] font-semibold text-white/90">
                      @ezequielmedina630
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#25F4EE]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FE2C55] shadow-[0_0_12px_#FE2C55]"
              />
              Contacto directo
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.7rem,3.4vw,2.35rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
              Hablemos por WhatsApp.
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-white/55">
              Escribe al número que prefieras para resolver tus dudas o
              inscribirte. El mensaje se abre con el texto listo para que solo
              tengas que enviarlo.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {CONTACTS.map((contact) => {
                const isCopied =
                  copyStatus?.id === contact.id && copyStatus.ok;

                return (
                  <div
                    key={contact.id}
                    className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors duration-300 hover:border-white/[0.14] sm:p-6"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-[#25D366]/25 bg-[#25D366]/10 text-[#25D366]">
                        <WhatsAppIcon className="h-4 w-4" />
                      </span>
                      <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/35">
                        WhatsApp directo
                      </p>
                    </div>

                    <p className="mt-4 font-display text-[23px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[25px]">
                      {contact.display}
                    </p>

                    <div className="mt-auto flex flex-col gap-2 pt-5">
                      <a
                        href={makeWhatsAppLink(
                          contact.phone,
                          WHATSAPP_MESSAGES.enroll
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FE2C55] to-[#FF0055] px-4 py-3 text-[12.5px] font-semibold text-white transition-all duration-300 hover:brightness-110 active:scale-[0.98]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        Inscribirme por WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(contact)}
                        aria-label={`Copiar número ${contact.display}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-3 text-[12.5px] font-semibold text-white/75 transition-all duration-300 hover:border-[#25F4EE]/45 hover:bg-[#25F4EE]/[0.07] hover:text-white active:scale-[0.98]"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 shrink-0 text-[#25F4EE]" />
                        ) : (
                          <Copy className="h-4 w-4 shrink-0" />
                        )}
                        {isCopied ? "Número copiado" : "Copiar número"}
                      </button>
                      <span
                        role="status"
                        aria-live="polite"
                        className="sr-only"
                      >
                        {isCopied
                          ? `Número ${contact.display} copiado al portapapeles.`
                          : ""}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-[11.5px] leading-relaxed text-white/35">
              También puedes copiar cualquiera de los dos números y escribirnos
              desde tu propia aplicación de WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-[11.5px] leading-relaxed text-white/35 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <p>
            © {new Date().getFullYear()} TikTok Sin Límites. Todos los derechos
            reservados.
          </p>
          <p className="max-w-lg text-pretty sm:text-right">
            Sitio independiente, sin afiliación ni patrocinio de TikTok. Los
            resultados dependen de tu constancia y de la aplicación del
            sistema.
          </p>
        </div>
      </div>
    </footer>
  );
}
