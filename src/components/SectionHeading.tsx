import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: "left" | "center";
  className?: string;
  copyClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  className,
  copyClassName,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-4xl",
        centered && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#25F4EE] sm:text-[11px]",
          centered && "justify-center"
        )}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FE2C55] shadow-[0_0_12px_#FE2C55]"
        />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-[clamp(1.8rem,4.6vw,3rem)] font-extrabold leading-[1.07] tracking-[-0.03em] text-balance text-white">
        {title}
      </h2>
      {copy ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-[15px] leading-relaxed text-white/60 text-pretty sm:text-base sm:leading-relaxed",
            centered && "mx-auto",
            copyClassName
          )}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}
