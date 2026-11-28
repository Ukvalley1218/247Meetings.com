import Container from "@/components/layout/Container";
import SectionHeading from "@/components/marketing/SectionHeading";
import BeatList from "./story/BeatList";
import PinnedStory from "./story/PinnedStory";
import { useHomeText } from "@/content/i18n/home";

/**
 * "One lead, one day": one example lead from first email to booked meeting.
 * Both versions are in the HTML and CSS shows the one that fits (.scrolly-pinned /
 * .scrolly-stacked), so nothing changes size after load (no layout shift on slow connections).
 */
export default function ScrollStory() {
  const { story: text } = useHomeText();

  return (
    <section
      id="one-lead-one-day"
      aria-labelledby="one-lead-one-day-title"
      className="relative pt-14 pb-14 lg:pt-24 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="cr-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow={text.eyebrow}
          title={<span id="one-lead-one-day-title">{text.title}</span>}
          description={text.description}
        />
      </Container>
      <div className="scrolly-pinned relative mt-8">
        <PinnedStory />
      </div>
      <Container className="scrolly-stacked relative">
        <BeatList />
      </Container>
    </section>
  );
}
