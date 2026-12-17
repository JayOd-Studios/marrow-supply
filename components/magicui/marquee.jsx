import { cn } from "@/lib/utils";

export function Marquee({ children, className, repeat = 2, ...props }) {
  return (
    <div className={cn("marquee", className)} {...props}>
      <div className="marquee-track" aria-hidden="true">
        {Array.from({ length: repeat }).map((_, index) => (
          <div className="marquee-group" key={index}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
