import { Reveal } from "./Reveal";
import { LotusDivider } from "../decor/Ornaments";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  divider = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  divider?: boolean;
}) {
  const isCenter = align === "center";
  return (
    <Reveal className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`font-script text-2xl sm:text-3xl ${
            light ? "text-gold-300" : "text-temple-green"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-1 text-3xl leading-tight text-balance sm:text-4xl lg:text-[2.7rem] ${
          light ? "!text-white" : ""
        }`}
      >
        {title}
      </h2>
      {divider && (
        <LotusDivider
          className={isCenter ? "mt-5" : "mt-5 !justify-start"}
          tone={light ? "cream" : "gold"}
        />
      )}
      {subtitle && (
        <p
          className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${
            light ? "text-cream-200/85" : "text-ink-soft"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
