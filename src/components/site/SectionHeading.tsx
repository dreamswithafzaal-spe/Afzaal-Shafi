import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className="eyebrow text-gold">{eyebrow}</p>
      <h2 className="mt-5 font-display text-4xl font-light leading-[1.05] text-ivory md:text-6xl">{title}</h2>
      {lead && <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p>}
    </Reveal>
  );
}
