"use client";
import { defaultWedding, photoSlotInfo, type PhotoSlotKey, type Wedding } from "@/lib/wedding";
import { Card, Grid, PhotoPicker, Section, Text } from "./fields";
import { MIN_S, MAX_S } from "../IntroScene";
import { Icon } from "./icons";

type Up = (fn: (d: Wedding) => void) => void;
type Opening = Wedding["opening"];

/** Dashboard → Opening: the "Save the Date" loading screen and the "You are invited" screen guests see first. */
export default function OpeningEditor({ c, up, connected }: { c: Wedding; up: Up; connected: boolean }) {
  const o: Opening = { ...defaultWedding.opening, ...c.opening };
  const set = (patch: Partial<Opening>) => up((d) => { d.opening = { ...defaultWedding.opening, ...d.opening, ...patch }; });
  const secs = Math.min(MAX_S, Math.max(MIN_S, Number(o.loaderSeconds) || MIN_S));

  return (
    <Section id="opening" title="Opening" desc="The first thing guests see: the “Save the Date” loading screen, then “You are invited” with the button that opens the site.">
      <p className="db-hint">
        The couple&apos;s names and the date on the cards come from <b>Couple &amp; Date</b>.{" "}
        <a href="/" target="_blank" rel="noreferrer" className="db-inline-link">Open the site <Icon name="external" size={14} /></a> to watch it (save first).
      </p>

      <Card title="Loading screen">
        <label className="db-field">
          <span className="db-label">Loading time: <b>{secs} seconds</b></span>
          <input type="range" min={MIN_S} max={MAX_S} step={1} value={secs} onChange={(e) => set({ loaderSeconds: Number(e.target.value) })} />
          <small className="db-hint">How long the loading screen plays before “You are invited” appears ({MIN_S}–{MAX_S} s). Every step of the animation speeds up or slows down to fit.</small>
        </label>
        <Grid>
          <Text label="Title (script)" value={o.loaderTitle} onChange={(v) => set({ loaderTitle: v })} placeholder="Save the Date" hint="Leave empty to hide it." />
          <Text label="Countdown words" value={o.countText} onChange={(v) => set({ countText: v })} placeholder="to go" hint={`Shown as “52 more days ${o.countText || "…"}”.`} />
          <Text label="On the wedding day" value={o.todayText} onChange={(v) => set({ todayText: v })} placeholder="Today is the day" />
          <Text label="Line above the names" value={o.loaderReady} onChange={(v) => set({ loaderReady: v })} placeholder="Almost ready for" hint="Leave empty to hide it." />
          <Text label="Line above the progress bar" value={o.loaderCraft} onChange={(v) => set({ loaderCraft: v })} placeholder="Crafting your invitation experience" hint="Leave empty to hide it." />
        </Grid>
        <label className="db-check">
          <input type="checkbox" checked={o.countdown !== false} onChange={(e) => set({ countdown: e.target.checked })} />
          <span>Show the countdown (“52 more days {o.countText || "to go"}”)</span>
        </label>
        <label className="db-check">
          <input type="checkbox" checked={o.loaderPercent !== false} onChange={(e) => set({ loaderPercent: e.target.checked })} />
          <span>Show the percentage under the progress bar</span>
        </label>
      </Card>

      <Card title="“You are invited” screen">
        <Grid cols={3}>
          <Text label="First line (script)" value={o.youAre} onChange={(v) => set({ youAre: v })} placeholder="You are" hint="Leave empty to hide it." />
          <Text label="Big word" value={o.invitedWord} onChange={(v) => set({ invitedWord: v })} placeholder="Invited!" hint="Shown in capitals." />
          <Text label="Button" value={o.openButton} onChange={(v) => set({ openButton: v })} placeholder="Open Invitation" />
        </Grid>
        <label className="db-check">
          <input type="checkbox" checked={o.dust !== false} onChange={(e) => set({ dust: e.target.checked })} />
          <span>A few faint specks drifting over the photo</span>
        </label>
      </Card>

      <Card title="Photos">
        <p className="db-hint">The loading screen&apos;s background, its three date cards (Month, Day, Year — portrait photos suit them best) and the “You are invited” background.</p>
        <div className="db-slots">
          {(["loader", "envLeft", "envCenter", "envRight", "invite"] as const).map((k) => <SlotEditor key={k} c={c} slot={k} up={up} connected={connected} titled />)}
        </div>
      </Card>
    </Section>
  );
}

/** Phone + computer photo for one of the fixed photo slots. */
export function SlotEditor({ c, slot, up, connected, titled }: { c: Wedding; slot: PhotoSlotKey; up: Up; connected: boolean; titled?: boolean }) {
  const s = c.photos.slots[slot] ?? {};
  const set = (k: "m" | "d", v: string) => up((d) => {
    const cur = { ...(d.photos.slots[slot] ?? {}) };
    if (v) cur[k] = v; else delete cur[k];
    d.photos.slots[slot] = cur;
  });
  return (
    <div className="db-slot">
      {titled && <h4>{photoSlotInfo[slot]}</h4>}
      <Grid>
        <PhotoPicker label="Phone (portrait)" value={s.m ?? ""} enabled={connected} maxEdge={1800} prefer="portrait" onChange={(v) => set("m", v)} />
        <PhotoPicker label="Computer (landscape)" value={s.d ?? ""} enabled={connected} maxEdge={2400} prefer="landscape" onChange={(v) => set("d", v)} />
      </Grid>
    </div>
  );
}
