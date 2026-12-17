/**
 * Notice: MDI at the NeurIPS 2026 TAE workshop. Announcement.
 *
 * The short half of the NeurIPS pair, written from row two of the routing
 * table in ../_template/README.md: a paper accepted and presented, nothing to
 * install, so `newsTopic: "announcement"`, `layout: "note"`, and no version.
 * Its only way in is its STORIES row in ../../data.ts, beside the story
 * ../neurips-2026-sydney. Modelled on ../rcps-emnlp-2026.
 *
 * NO FIGURES. The 4-of-6 result and the acceptance count stay in the story,
 * which says where each came from.
 *
 * NO COVER: the photographs belong to the story.
 *
 * WHERE EVERY FACT COMES FROM:
 *   - Title, single author and venue string: PAPERS["neurips-2026"] in
 *     lib/schema.ts.
 *   - Accepted in September: the MILESTONES entry in ../../data.ts (2026.09)
 *     and the acceptance email of 23 September.
 *   - The poster on 12 December in Sydney: the workshop's door sign, see the
 *     story's tae-door-sign photo.
 *   - The code URL: printed on the poster.
 *
 * DATE: "2026.12.12", the poster day. Acceptance and presentation are one
 * notice, as on the ACL and EMNLP pairs.
 */
import type { Article, Block } from "../../data";
import { storyHref } from "../../links";

const p = (text: string): Block => ({ t: "p", text });

export const mdiNeurips2026: Article = {
  slug: "mdi-neurips-2026",
  kind: "event",
  channel: "newsroom",
  newsTopic: "announcement",
  tag: "ANNOUNCEMENT",
  layout: "note",
  title: "MDI at NeurIPS 2026",
  summary:
    "Our paper on how small an improvement an LLM judge can really detect was accepted to the TAE workshop at NeurIPS 2026 and presented as a poster in Sydney.",
  date: "2026.12.12",
  place: "Sydney, Australia",
  links: [
    { label: "Code", href: "https://github.com/wigtn/mdi-llm-judge" },
    { label: "The story", href: storyHref("neurips-2026-sydney") },
  ],
  body: [
    p(
      "MDI: The Minimum Detectable Improvement of an LLM Judge, by Hyeong-seob Kim, was accepted in September to TAE (Trust-AI-Eval): Can We Trust AI Evaluation?, a workshop at NeurIPS 2026. It was presented as a poster in Sydney on 12 December.",
    ),
    p(
      "It measures how much an LLM judge's scores wobble before an evaluation runs, so a team knows how large a gain has to be before it can believe it, and estimates afterwards how likely an observed gain is to reverse.",
    ),
    p("The code and data are public. The trip itself is in the story."),
  ],
};
