import colorLockup from "../../assets/logos/qsp-color.png";
import { cn } from "../../utils";

type QspLockupProps = {
  variant: "hero" | "chrome";
  className?: string;
};

/** Color lockup torus crop (qsp-color.png 1108×1158). */
const TORUS = {
  imgW: 1108,
  imgH: 1158,
  x: 135,
  y: 0,
  w: 875,
  h: 874,
} as const;

export function QspLockup({ variant, className }: QspLockupProps) {
  if (variant === "chrome") {
    return (
      <span className={cn("inline-flex min-w-0 items-center gap-2", className)}>
        <span className="relative h-8 w-8 shrink-0 overflow-hidden md:h-10 md:w-10">
          <img
            src={colorLockup}
            alt=""
            width={TORUS.imgW}
            height={TORUS.imgH}
            className="absolute max-w-none"
            style={{
              width: `${(TORUS.imgW / TORUS.w) * 100}%`,
              height: `${(TORUS.imgH / TORUS.h) * 100}%`,
              left: `${(-TORUS.x / TORUS.w) * 100}%`,
              top: `${(-TORUS.y / TORUS.h) * 100}%`,
            }}
          />
        </span>
        <span className="display-font text-[1.5rem] leading-none text-ink md:text-[1.75rem]">
          QSP
        </span>
        <span className="sr-only"> Quantum Institute</span>
      </span>
    );
  }

  return (
    <img
      src={colorLockup}
      alt="QSP Quantum Institute"
      width={TORUS.imgW}
      height={TORUS.imgH}
      className={cn(
        "h-auto w-full max-w-[20rem] object-contain md:max-w-[28rem]",
        className
      )}
    />
  );
}
