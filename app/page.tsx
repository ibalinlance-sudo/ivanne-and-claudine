import { Fragment } from "react";
import Opening from "@/components/Opening";
import Hero from "@/components/Hero";
import PersonalLetter from "@/components/PersonalLetter";
import SaveTheDate from "@/components/SaveTheDate";
import SaveTheDateVideo from "@/components/SaveTheDateVideo";
import LoveStory from "@/components/LoveStory";
import Venues from "@/components/Venues";
import DressCode from "@/components/DressCode";
import WhereToStay from "@/components/WhereToStay";
import Explore from "@/components/Explore";
import Entourage from "@/components/Entourage";
import Gallery from "@/components/Gallery";
import SnapShare from "@/components/SnapShare";
import Moments from "@/components/Moments";
import Playlist from "@/components/Playlist";
import Invitation from "@/components/Invitation";
import Rsvp from "@/components/Rsvp";
import Wishes from "@/components/Wishes";
import Reminders from "@/components/Reminders";
import ThankYou from "@/components/ThankYou";
import Gifts from "@/components/Gifts";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { WeddingProvider } from "@/components/WeddingProvider";
import { getContent } from "@/lib/content";
import { findInvite, forClient } from "@/lib/wedding";
import { normalizeOrder, type SectionKey } from "@/lib/sections";
import { autoHiddenSections } from "@/lib/autoHidden";
import { momentsForPage } from "@/lib/guestPhotos";
import { eventJsonLd, shareMeta } from "@/lib/seo";
import type { Metadata } from "next";

// A personal link (?to=<slug>) gets its own preview: "Tito Orly, Chan & Pia have a special question for you".
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ to?: string | string[] }> }): Promise<Metadata> {
  const to = (await searchParams).to;
  return shareMeta(await getContent(), Array.isArray(to) ? to[0] : to);
}

// Each movable section; the order and visibility come from the dashboard (Layout tab).
const BLOCKS: Record<SectionKey, () => React.ReactNode> = {
  letter: () => <PersonalLetter />,
  savedate: () => <SaveTheDate />,
  video: () => <SaveTheDateVideo />,
  story: () => <LoveStory />,
  venues: () => <Venues />,
  stay: () => <WhereToStay />,
  explore: () => <Explore />,
  dresscode: () => <DressCode />,
  entourage: () => <Entourage />,
  gallery: () => <Gallery />,
  snap: () => <SnapShare />,
  moments: () => null, // rendered below with the photos the server found
  playlist: () => <Playlist />,
  invitation: () => <Invitation />,
  rsvp: () => <Rsvp />,
  wishes: () => <Wishes />,
  reminders: () => <Reminders />,
  thanks: () => <ThankYou />,
  gifts: () => <Gifts />,
};

export default async function Page({ searchParams }: { searchParams: Promise<{ to?: string | string[] }> }) {
  const loaded = await getContent();
  const moments = await momentsForPage(loaded.moments); // guest photos to show; none → the section stays off
  const to = (await searchParams).to;
  // a personal invite link (?to=…) leaves out the sections chosen for it in the dashboard (never the letter itself)
  const invite = findInvite(loaded, Array.isArray(to) ? to[0] : to ?? null);
  const inviteOff = invite ? (loaded.layout?.inviteHidden ?? ["rsvp"]).filter((k) => k !== "letter") : [];
  // switched off in the dashboard, plus sections with nothing to show yet (no video link, no songs, no chapters, no entourage)
  const hidden = new Set([...(loaded.layout?.hidden ?? []), ...inviteOff, ...Object.keys(autoHiddenSections(loaded))]);
  // the wall is on the page whenever it is switched on (it appears by itself after a guest uploads); the menu link only once it has photos
  const momentsOn = hidden.has("moments") ? false : true;
  if (!moments.length) hidden.add("moments");
  const content = { ...forClient(loaded), layout: { ...loaded.layout, order: loaded.layout?.order ?? [], hidden: [...hidden] } };
  const order = normalizeOrder(content.layout?.order).filter((k) => !hidden.has(k) || (k === "moments" && momentsOn));
  return (
    <WeddingProvider value={content}>
      {/* "<" escaped so text from the dashboard can never close the script tag */}
      {!invite && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd(loaded)).replace(/</g, "\\u003c") }} />}
      <Opening />
      <main>
        <Hero />
        {order.map((k) => <Fragment key={k}>{k === "moments" ? <Moments photos={moments} /> : BLOCKS[k]()}</Fragment>)}
      </main>
      <Footer />
      <RevealObserver />
    </WeddingProvider>
  );
}
