/**
 * Story: NeurIPS 2026, Sydney. Trip report.
 *
 * Conference template (../_template/conference/STRUCTURE.md). One person went,
 * so the prose is in the first person ("I"), not the team "we" the ACL report
 * uses. The byline stays "WIGTN Research", the only author string the type
 * allows for a paper trip.
 *
 * Paired with the notice ../mdi-neurips-2026 through STORIES in ../../data.ts.
 *
 * SECTIONS CUT FOR LACK OF EVIDENCE, on purpose:
 *   - "What people asked" (template section 5): there is no record yet of who
 *     came to the poster or what they asked. Add it when there is.
 *   - "What changes because of this" (section 7): no decisions were written
 *     down from this trip yet. The template says cut the section rather than
 *     pad it. Add it as a list of decisions, each with the evidence that
 *     forced it, when there are some.
 *
 * WHERE EVERY FACT COMES FROM:
 *   - Dates in Sydney (5 to 14 December) and the side events (Welcome
 *     Reception 7 Dec, Korea AI Lunch 8 Dec, Workshop Reception 11 Dec): the
 *     author's calendar. The post does not claim he attended the side events.
 *   - The scale, the nightly sponsor events and the trading-firm booths: the
 *     author's own account, in his team meeting notes of 14 December. These
 *     are impressions, worded as impressions.
 *   - How popular RSI felt: the author's own words, 18 December.
 *   - TAE workshop title, Saturday 12 December, 8:00 to 17:00, rooms C2.2 and
 *     C2.3, and the organizers' names: the workshop's door sign (tae-door-sign
 *     photo) and its acceptance email.
 *   - MDI, FIP, the gating rule and "4 of 6 promotions": the MDI poster itself
 *     (photographed in mdi-poster.jpg). The code URL is printed on the poster.
 *   - The talk's three design choices: read off its closing slide
 *     (talk-closing-slide.jpg). The speaker is not named.
 *   - Booth descriptions: each company's own website, checked 2026-12-16.
 *     UniPat AI and SoTALab publish little about themselves, so their lines
 *     are the least certain. What a booth was demoing (Qualcomm, Apple, IMC's
 *     slogan, Jump's quiz) is read off the booth signage in the photos.
 *
 * PHOTOS: all from the author's phone, prepped with the template's recipe
 * (Display P3 converted to sRGB, max 2000px, q82, metadata stripped).
 *   - mdi-poster.jpg: the author's face is covered with an emoji, at his
 *     request, and his name badge is blurred. Do not replace it with an
 *     uncovered original.
 *   - town-hall-christmas.jpg: cropped at the bottom so a child and another
 *     passer-by are out of frame.
 *   - Name badges and badge QR codes are blurred wherever they could be
 *     read: booth-unipat-ai.jpg (two), booth-google.jpg, booth-apple-mlx.jpg,
 *     and a badge reflected in the window in poster-hall-rows.jpg. Check any
 *     new photo for the same before adding it.
 *   - Other attendees appear in the hall, poster and booth photos. They are
 *     not named, and the booth section carries the no-endorsement line.
 *   - The cover (registration-banner) is not reused in the body.
 */

import type { Article, Block } from "../../data";
import boothAppleMlx from "./booth-apple-mlx.jpg";
import boothBaai from "./booth-baai.jpg";
import boothGoogle from "./booth-google.jpg";
import boothGoogleAuthorsScreen from "./booth-google-authors-screen.jpg";
import boothHandshakeAi from "./booth-handshake-ai.jpg";
import boothImc from "./booth-imc.jpg";
import boothJumpTrading from "./booth-jump-trading.jpg";
import boothNvidia from "./booth-nvidia.jpg";
import boothQualcomm from "./booth-qualcomm.jpg";
import boothRunpod from "./booth-runpod.jpg";
import boothSilverPavilion from "./booth-silver-pavilion.jpg";
/* Other attendees' name badges are blurred in this one. */
import boothUnipatAi from "./booth-unipat-ai.jpg";
import darlingHarbourWreaths from "./darling-harbour-wreaths.jpg";
import harbourBridgeNight from "./harbour-bridge-night.jpg";
import iccWelcomeEntrance from "./icc-welcome-entrance.jpg";
import level3WindowView from "./level-3-window-view.jpg";
/* The author's face is covered with an emoji, at his request. */
import mdiPoster from "./mdi-poster.jpg";
import operaHouseNight from "./opera-house-night.jpg";
import posterEpflStanford from "./poster-epfl-stanford.jpg";
import posterHallOverview from "./poster-hall-overview.jpg";
import posterHallRows from "./poster-hall-rows.jpg";
import posterMitRexlab from "./poster-mit-rexlab.jpg";
import queenVictoriaBuilding from "./queen-victoria-building.jpg";
import registrationBanner from "./registration-banner.jpg";
import taeDoorSign from "./tae-door-sign.jpg";
import taePosterRoom1 from "./tae-poster-room-1.jpg";
import taePosterRoom2 from "./tae-poster-room-2.jpg";
import talkClosingSlide from "./talk-closing-slide.jpg";
import talkLiveCaptions from "./talk-live-captions.jpg";
import talkSignalSlide from "./talk-signal-slide.jpg";
/* Cropped at the bottom so a child and a passer-by are out of frame. */
import townHallChristmas from "./town-hall-christmas.jpg";

const p = (text: string): Block => ({ t: "p", text });

/* Exported because STORIES in ../../data.ts shows this cover on the /story
 * row and the story page's social card uses it. */
export const NEURIPS_2026_COVER = registrationBanner;

export const neurips2026Sydney: Article = {
  slug: "neurips-2026-sydney",
  kind: "event",
  channel: "story",
  tag: "NeurIPS 2026",
  icon: "pin",
  title: "Team WIGTN at NeurIPS 2026 Sydney: a trip report",
  summary:
    "Ten days in Sydney: one workshop poster on how small an improvement an LLM judge can really detect, a conference far bigger than I expected, and the booths that drew the biggest crowds.",
  date: "2026.12.18",
  place: "Sydney, Australia",
  author: "WIGTN Research",
  readTime: "6 min",
  image: registrationBanner.src,
  links: [{ label: "Code", href: "https://github.com/wigtn/mdi-llm-judge" }],
  body: [
    p(
      "Sydney, December 2026. I went to present one poster at a NeurIPS workshop and came back with a much better sense of how big this field has become.",
    ),
    p("This is what I brought, what I saw, and the booths worth knowing about."),

    { t: "h", text: "Arriving" },
    p(
      "NeurIPS ran differently this year. The main conference was in Sydney, with satellite hubs in Atlanta and Paris. I flew in on December 5 and stayed at ICC Sydney through December 14.",
    ),
    {
      t: "gallery",
      images: [
        {
          src: iccWelcomeEntrance.src,
          alt: "A large purple screen reading Welcome, NeurIPS Sydney 2026, above the entrance of ICC Sydney.",
          caption: "The welcome screen over the entrance.",
          aspect: "3/4",
        },
      ],
    },
    {
      t: "image",
      src: level3WindowView.src,
      alt: "Attendees walking past the Level 3 windows of ICC Sydney, with trees and city towers outside.",
      caption: "The city through the Level 3 windows.",
    },

    { t: "h", text: "Bigger than I expected" },
    p(
      "The first thing that hit me was scale. The diamond, platinum and gold sponsor booths were enormous, and there was a company-hosted networking event every single evening.",
    ),
    p(
      "The session and poster halls were on the same scale. Many attendees came from the top universities in the US, and a lot of graduate students were there with their labs covering the trip. You could feel how much energy people are putting into AI right now. I also came away with a real sense of how popular recursive self-improvement (RSI) has become.",
    ),
    {
      t: "gallery",
      images: [
        {
          src: posterHallOverview.src,
          alt: "The main NeurIPS 2026 poster hall seen from above, with long rows of poster boards and crowds between them.",
          caption: "The main poster hall, seen from above.",
        },
        {
          src: posterHallRows.src,
          alt: "Rows of poster boards in the main hall under hanging topic banners.",
          caption: "Rows of posters, grouped under topic banners.",
        },
        {
          src: posterMitRexlab.src,
          alt: "Two attendees at a poster from MIT's REXLab in the main hall.",
          caption: "A conversation at a poster from MIT's REXLab.",
        },
        {
          src: posterEpflStanford.src,
          alt: "Visitors reading EPFL and Stanford posters during a main-conference poster session.",
          caption: "EPFL and Stanford posters during a main-conference session.",
        },
      ],
    },

    { t: "h", text: "Poster day at TAE" },
    p(
      "My poster was on Saturday, December 12, at the TAE workshop, \"Can We Trust AI Evaluation? Robustness, Causality, and Risk in Modern AI Assessment.\" It ran all day, from 8:00 to 17:00, in rooms C2.2 and C2.3. Its poster room was much smaller than the main hall.",
    ),
    {
      t: "gallery",
      images: [
        {
          src: taeDoorSign.src,
          alt: "A digital door sign for the TAE workshop, Can We Trust AI Evaluation, on Saturday 12 December.",
          caption: "The door sign for the day.",
          aspect: "3/4",
        },
        {
          src: taePosterRoom1.src,
          alt: "The TAE workshop poster room, with boards along both walls and attendees in the aisle.",
          caption: "The TAE poster room.",
          aspect: "3/4",
        },
        {
          src: taePosterRoom2.src,
          alt: "Another view down the TAE poster room aisle.",
          caption: "The same room, further down.",
          aspect: "3/4",
        },
      ],
    },

    { t: "h", text: "What I brought" },
    p(
      "I presented MDI: The Minimum Detectable Improvement of an LLM Judge. If an LLM judge scores the same output several times, the scores wobble. MDI measures that wobble before an evaluation runs, so you know how large a gain has to be before you can believe it. A second number, FIP, estimates after the run how likely an observed gain is to reverse when you measure again.",
    ),
    p(
      "The rule on the poster is short: claim a gain only when it clears MDI, its confidence interval excludes zero, and its reversal risk is low. Even then, the claim is about how this judge scores, not about what it should score. Without that gate, \"accept if better\" turns noise into progress: in a public improvement loop, 4 of 6 promotions sat inside the noise band.",
    ),
    {
      t: "gallery",
      images: [
        {
          src: mdiPoster.src,
          alt: "The author giving a thumbs-up beside the MDI poster in the TAE poster room, his face covered with a smiling emoji.",
          caption: "Me, the poster and a thumbs-up. Code and data are at github.com/wigtn/mdi-llm-judge.",
          aspect: "3/4",
        },
      ],
    },

    { t: "h", text: "A talk on what needs re-evaluation" },
    p(
      "One talk asked a question close to my own poster: when one part of an AI system changes, which part has to be evaluated again? Its closing slide answered with three design questions: what carries forward, what can wait, and what needs testing. For each, it proposed a design choice: give reusable components versioned interfaces, put a release gate before any irreversible action, and capture intermediate outputs so they can be replayed while changing one component at a time.",
    ),
    {
      t: "gallery",
      images: [
        {
          src: talkLiveCaptions.src,
          alt: "A speaker at a lectern in a large session room, with live captions running under the projected slide.",
          caption: "Live captions ran under the slides.",
          aspect: "16/9",
        },
        {
          src: talkSignalSlide.src,
          alt: "A projected slide asking which signal points to which test.",
          caption: "\"Which signal points to which test?\"",
          aspect: "16/9",
        },
        {
          src: talkClosingSlide.src,
          alt: "The talk's closing slide: design the system to show what needs re-evaluation.",
          caption: "The closing slide: design the system to show what needs re-evaluation.",
          aspect: "16/9",
        },
      ],
    },

    { t: "h", text: "Between sessions" },
    p(
      "Outside the halls, the week ran on receptions and side events: the NeurIPS Welcome Reception on December 7, the Korea AI Lunch on Chips × Physical AI on December 8, and the Workshop Reception on December 11. A student from MIT also asked to interview me during the week.",
    ),
    {
      t: "image",
      src: darlingHarbourWreaths.src,
      alt: "Darling Harbour in daylight, with Christmas wreaths hung along the waterfront promenade.",
      caption:
        "Darling Harbour, right outside the venue, with Christmas wreaths up in the middle of the Australian summer.",
    },

    { t: "h", text: "The booths everyone crowded around" },
    p(
      "The busiest booths were not always the AI labs. Trading firms drew big crowds, because what they showed off was how they process data at very large scale. It made me think about how comfortable we are with large data, and whether we should look harder at that kind of work.",
    ),
    {
      t: "gallery",
      images: [
        {
          src: boothJumpTrading.src,
          alt: "The Jump Trading booth, a red circular stand listing its offices, with visitors at a quiz station.",
          caption: "Jump Trading, a quantitative trading firm, ran a math speed quiz.",
          aspect: "3/4",
        },
        {
          src: boothImc.src,
          alt: "The IMC booth under a blue overhead sign in the sponsor hall, with a crowd in front.",
          caption: "IMC, a global trading firm founded in Amsterdam.",
          aspect: "3/4",
        },
      ],
    },
    p("Here is the rest of the floor, and what each company does."),
    {
      t: "gallery",
      images: [
        {
          src: boothGoogle.src,
          alt: "The Google booth in the sponsor hall, with demo stations and visitors.",
          caption:
            "Google, a Diamond Sponsor, with researchers from Google Research and Google DeepMind and demos on agents, robotics, AI for science and on-device models.",
        },
        {
          src: boothNvidia.src,
          alt: "The NVIDIA booth with visitors, and the Bespoke Labs booth beside it.",
          caption:
            "NVIDIA, whose GPUs train much of today's AI, next to Bespoke Labs, which builds tools for post-training data.",
        },
        {
          src: boothQualcomm.src,
          alt: "The Qualcomm booth with demo screens and visitors.",
          caption:
            "Qualcomm, the chip company behind Snapdragon, showed on-device agents, vision-language-action models for driver assistance, and robotics.",
        },
        {
          src: boothAppleMlx.src,
          alt: "The Apple booth showing local agentic coding running on Macs with MLX.",
          caption:
            "Apple ran local agentic coding on Macs with MLX, its open-source machine learning framework for Apple silicon.",
        },
      ],
    },
    p(
      "A whole group of booths sold the same thing to frontier labs: expert-made training data, evaluations and reinforcement-learning environments.",
    ),
    {
      t: "gallery",
      images: [
        {
          src: boothHandshakeAi.src,
          alt: "The Handshake AI booth in the sponsor hall, with visitors in front.",
          caption:
            "Handshake AI, the AI arm of the Handshake careers platform, connects students and experts with AI labs to write and grade training data.",
          aspect: "3/4",
        },
        {
          src: boothGoogleAuthorsScreen.src,
          alt: "A tall screen at the Google booth showing a demo and the original authors of the paper behind it.",
          caption: "Back at Google, a demo screen named the authors of the paper behind it.",
          aspect: "3/4",
        },
      ],
    },
    {
      t: "gallery",
      images: [
        {
          src: boothUnipatAi.src,
          alt: "Visitors crowded around the UniPat AI booth.",
          caption:
            "UniPat AI, a lab that publishes expert-designed benchmarks for coding, computer use and science.",
        },
        {
          src: boothSilverPavilion.src,
          alt: "The Silver Pavilion of smaller exhibitors, including SoTALab and Sharon AI.",
          caption:
            "The Silver Pavilion, including SoTALab, which supplies expert-built training data and RL environments, and Sharon AI, an Australian GPU cloud.",
        },
        {
          src: boothRunpod.src,
          alt: "The Runpod booth with visitors.",
          caption: "Runpod, a GPU cloud for training, fine-tuning and serving models.",
        },
        {
          src: boothBaai.src,
          alt: "The BAAI booth with visitors.",
          caption:
            "BAAI, the Beijing Academy of Artificial Intelligence, a nonprofit research institute behind the WuDao and Emu3 models and the BGE embeddings.",
        },
      ],
      caption:
        "Booths I walked past and photographed. A photo of a booth is not an endorsement, by that company or by us.",
    },

    { t: "h", text: "Sydney after hours" },
    p("When the sessions ended, the city was right there."),
    {
      t: "gallery",
      images: [
        {
          src: harbourBridgeNight.src,
          alt: "The Sydney Harbour Bridge lit up at night across the water.",
          caption: "The Harbour Bridge at night.",
        },
        {
          src: operaHouseNight.src,
          alt: "The Sydney Opera House at night, with people on the waterfront below.",
          caption: "The Opera House at night.",
        },
      ],
    },
    {
      t: "gallery",
      images: [
        {
          src: townHallChristmas.src,
          alt: "Sydney Town Hall with red and green Christmas projections across its facade at dusk.",
          caption: "Christmas in summer: Sydney Town Hall lit up for the season.",
          aspect: "3/4",
        },
        {
          src: queenVictoriaBuilding.src,
          alt: "Inside the Queen Victoria Building, looking down its galleries under the glass roof.",
          caption: "Inside the Queen Victoria Building.",
          aspect: "3/4",
        },
      ],
    },

    { t: "h", text: "Thanks to" },
    p(
      "The TAE organizers, Sarah Erfani, Paolo Giudici, Xingjun Ma, Eduard Hovy, Hanxun Huang and Barbara Tarantino, for putting the workshop together.",
    ),
    { t: "quote", text: "Sydney, thank you. Now back to the ACL deadline." },
  ],
};
