import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/marketing/SectionHeading";
import { MockByName } from "@/components/mocks";
import Reveal from "@/components/marketing/Reveal";
import SmartLink from "@/components/ui/SmartLink";
import { features } from "@/content/nav";
import { useNavText } from "@/content/i18n/nav";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/cn";

const pad = (n) => String(n).padStart(2, "0");

function FeatureChips({ group }) {
  const tr = useNavText();
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {features
        .filter((f) => f.group === group)
        .map((f) => (
          <li key={f.href}>
            <SmartLink
              href={f.href}
              className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
            >
              {tr(f.label)}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </SmartLink>
          </li>
        ))}
    </ul>
  );
}

function Clock({ chapter }) {
  return (
    <p className="flex items-baseline gap-3 tabular-nums">
      <span className="text-lg font-semibold text-muted">{chapter.day}</span>
      {chapter.time && (
        <span
          className="font-display text-[clamp(2.75rem,4.6vw,4.5rem)] leading-none font-semibold"
          style={{ color: chapter.color }}
        >
          {chapter.time}
        </span>
      )}
    </p>
  );
}

/** Where each screen sits: the active one faces you; others turn away in 3D. */
function screenStyle(offset) {
  if (offset === 0)
    return {
      transform: "translate3d(0,0,0) rotateY(0deg)",
      opacity: 1,
      zIndex: 3,
    };
  const dir = offset < 0 ? -1 : 1;
  return {
    transform: `translate3d(${dir * 12}%,0,-160px) rotateY(${dir * -28}deg)`,
    opacity: 0,
    zIndex: 1,
    pointerEvents: "none",
  };
}

/**
 * "The loop": one example lead through Send → Reply → Book → Protect. Both layouts are in the
 * HTML and CSS shows the one that fits (.loop-pinned / .loop-stacked in index.css), so nothing
 * changes size after load (no layout shift). Pinned: CSS sticky stage, scroll progress picks the
 * chapter and the product screen turns into place in 3D. Stacked: phones, short screens,
 * reduced motion.
 */
export default function LoopTour({ loop }) {
  const wrapRef = useRef(null);
  const progress = useScrollProgress(wrapRef, { mode: "pin" });
  const chapters = loop.chapters;
  const n = chapters.length;
  const active =
    progress !== null ? Math.min(n - 1, Math.floor(progress * n)) : 0;
  const within = progress !== null ? progress * n - active : 0;
  const chapter = chapters[active];

  return (
    <section
      id="loop"
      aria-labelledby="loop-title"
      className="relative py-14 lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow={loop.eyebrow}
          title={<span id="loop-title">{loop.title}</span>}
          description={loop.description}
        />
      </Container>

      <div ref={wrapRef} className="loop-pinned relative mt-6 h-[440vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-[76px]">
          <Container className="grid w-full grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] items-center gap-14">
            {/* Left: clock, chapter text, rail */}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-muted">
                {pad(active + 1)} / {pad(n)} ·{" "}
                <span style={{ color: chapter.color }}>{chapter.label ?? chapter.id}</span>
              </p>
              <div key={chapter.id} className="animate-panel mt-4">
                <Clock chapter={chapter} />
                <h3 className="mt-6 text-[1.9rem] leading-[1.1] font-semibold lg:text-[2.25rem]">
                  {chapter.title}
                </h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-muted">
                  {chapter.text}
                </p>
                <FeatureChips group={chapter.id} />
              </div>

              {/* Rail: one segment per chapter, filled as you scroll */}
              <ol
                className="mt-10 grid grid-cols-4 gap-2"
                aria-label={loop.progressLabel}
              >
                {chapters.map((c, i) => (
                  <li key={c.id}>
                    <span className="block h-1 overflow-hidden rounded-full bg-border">
                      <span
                        className="block h-full origin-left rounded-full"
                        style={{
                          backgroundColor: c.color,
                          transform: `scaleX(${i < active ? 1 : i === active ? within : 0})`,
                        }}
                      />
                    </span>
                    <span
                      className={cn(
                        "mt-2 block text-xs font-semibold",
                        i === active ? "text-fg" : "text-faint",
                      )}
                    >
                      {c.label ?? c.id}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: product screens turning into place */}
            <div className="relative min-w-0 [perspective:1600px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[-12%] rounded-full blur-3xl transition-[background-color] duration-700"
                style={{
                  backgroundColor: `color-mix(in srgb, ${chapter.color} 14%, transparent)`,
                }}
              />
              <div className="relative grid [transform-style:preserve-3d]">
                {chapters.map((c, i) => (
                  <div
                    key={c.id}
                    aria-hidden={i !== active || undefined}
                    inert={i !== active ? "" : undefined}
                    className="col-start-1 row-start-1 min-w-0 transition-[transform,opacity] duration-700 ease-[var(--ease)]"
                    style={screenStyle(i - active)}
                  >
                    <MockByName name={c.screen} />
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>

      <Container className="loop-stacked">
        <ol className="mt-12 space-y-14">
          {chapters.map((c, i) => (
            <Reveal
              as="li"
              key={c.id}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-muted">
                  {pad(i + 1)} / {pad(n)} ·{" "}
                  <span style={{ color: c.color }}>{c.label ?? c.id}</span>
                </p>
                <div className="mt-3">
                  <Clock chapter={c} />
                </div>
                <h3 className="mt-5 text-2xl font-semibold">{c.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">
                  {c.text}
                </p>
                <FeatureChips group={c.id} />
              </div>
              <div className="min-w-0">
                <MockByName name={c.screen} />
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
