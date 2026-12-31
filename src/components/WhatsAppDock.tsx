import {
  CONTACTS,
  WHATSAPP_MESSAGES,
  makeWhatsAppLink,
} from "@/data/content";
import { WhatsAppIcon } from "@/components/Icons";
import { cn } from "@/utils/cn";

export default function WhatsAppDock() {
  return (
    <aside
      aria-label="Barra flotante de contacto por WhatsApp"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-3 sm:px-5 sm:pb-4 lg:justify-end lg:px-6 lg:pb-6"
    >
      <div className="pointer-events-auto w-full max-w-[21rem] rounded-2xl border border-white/[0.12] bg-[#0B0B12]/95 p-2 shadow-[0_-8px_45px_-12px_rgba(0,0,0,.95),0_22px_60px_-24px_rgba(254,44,85,.55)] backdrop-blur-xl sm:max-w-[40rem] lg:w-auto">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {CONTACTS.map((contact, index) => {
            const isPrimary = index === 0;

            return (
              <a
                key={contact.id}
                href={makeWhatsAppLink(
                  contact.phone,
                  WHATSAPP_MESSAGES.info
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Inscribirme o consultar por WhatsApp al ${contact.display}`}
                className={cn(
                  "flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-3 py-2 transition-all duration-300 active:scale-[0.98] sm:min-h-[54px]",
                  isPrimary
                    ? "bg-gradient-to-r from-[#FE2C55] to-[#FF0055] text-white shadow-[0_12px_32px_-14px_rgba(254,44,85,.95)] hover:brightness-110"
                    : "border border-[#25F4EE]/30 bg-[#25F4EE]/[0.08] text-white hover:border-[#25F4EE]/55 hover:bg-[#25F4EE]/[0.14]"
                )}
              >
                <WhatsAppIcon
                  className={cn(
                    "h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5",
                    !isPrimary && "text-[#25F4EE]"
                  )}
                />
                <span className="flex min-w-0 flex-col items-start leading-tight">
                  <span
                    className={cn(
                      "whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[9.5px]",
                      isPrimary ? "text-white/75" : "text-[#25F4EE]/80"
                    )}
                  >
                    Inscribirme / Consultar
                  </span>
                  <span className="mt-0.5 whitespace-nowrap font-display text-[13.5px] font-bold tracking-[-0.01em] sm:text-[13px]">
                    {contact.display}
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
