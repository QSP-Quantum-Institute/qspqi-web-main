import colorLockup from "../../assets/logos/qsp-color.png";
import whiteQ from "../../assets/logos/qsp-white.png";
import { cn } from "../../utils";

type QspLockupProps = {
  variant: "hero" | "chrome";
  className?: string;
};

export function QspLockup({ variant, className }: QspLockupProps) {
  if (variant === "chrome") {
    return (
      <span className={cn("inline-flex min-w-0 items-center gap-2", className)}>
        <img
          src={whiteQ}
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 object-contain"
        />
        <span className="display-font text-[1.75rem] leading-none text-paper">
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
      width={1108}
      height={1158}
      className={cn(
        "mx-auto h-auto w-full max-w-[18rem] object-contain md:max-w-[26rem]",
        className
      )}
    />
  );
}
