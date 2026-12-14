"use client";
// "Choose from library": pick photos already in public/images/portrait and public/images/landscape.
import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Library } from "@/lib/library";
import { Icon } from "./icons";

export const LibraryContext = createContext<Library>({ portrait: [], landscape: [] });
export const useLibrary = () => useContext(LibraryContext);
export function LibraryProvider({ value, children }: { value: Library; children: React.ReactNode }) {
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

type Folder = keyof Library;
const nameOf = (src: string) => decodeURI(src.split("/").pop() ?? "").replace(/\.webp$/i, "");

export function LibraryPicker({ open, onClose, onPick, multiple, prefer = "portrait", current, onUpload }: {
  open: boolean; onClose: () => void; onPick: (srcs: string[]) => void; multiple?: boolean; prefer?: Folder; current?: string;
  onUpload?: () => void; // shows an "Upload from device" button
}) {
  const lib = useLibrary();
  const [folder, setFolder] = useState<Folder>(prefer);
  const [picked, setPicked] = useState<string[]>([]);
  const [view, setView] = useState<number | null>(null); // index of the photo open in the full-size viewer
  const touch = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setFolder(prefer);
    setPicked([]);
    setView(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Escape closes the viewer first, then the library
      setView((v) => { if (v === null) onClose(); return null; });
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, prefer, onClose]);

  if (!open) return null;
  const items = lib[folder];
  const shown = view !== null ? items[view] : undefined;
  const step = (d: number) => setView((v) => (v === null || !items.length ? v : (v + d + items.length) % items.length));
  const choose = (src: string) => {
    if (!multiple) { onPick([src]); onClose(); return; }
    setPicked((p) => (p.includes(src) ? p.filter((x) => x !== src) : [...p, src]));
  };

  return (
    <div className="db-lib-wrap" onClick={onClose}>
      <div className="db-lib" role="dialog" aria-modal="true" aria-label="Photo library" onClick={(e) => e.stopPropagation()}>
        <div className="db-lib-head">
          <strong>Photo library</strong>
          <div className="db-lib-tabs" role="tablist">
            {(["portrait", "landscape"] as const).map((f) => (
              <button key={f} type="button" role="tab" aria-selected={folder === f} className={folder === f ? "on" : ""} onClick={() => { setFolder(f); setView(null); }}>
                {f === "portrait" ? "Portrait" : "Landscape"} <em>{lib[f].length}</em>
              </button>
            ))}
          </div>
          <span className="db-lib-actions">
            {onUpload && <button type="button" className="db-btn" onClick={() => { onClose(); onUpload(); }}>Upload from device</button>}
            <button type="button" className="db-btn db-btn-ghost" onClick={onClose}>Close</button>
          </span>
        </div>
        {items.length === 0 ? (
          <p className="db-hint">No photos found in <code>public/images/{folder}</code>. Add photos there, run <code>pnpm images:webp public/images/{folder}</code>, then reload this page.</p>
        ) : (
          <div className="db-lib-grid">
            {items.map((src, i) => {
              const n = picked.indexOf(src);
              return (
                <div key={src} className={`db-lib-item ${n >= 0 ? "on" : ""} ${src === current ? "cur" : ""}`}>
                  {/* the whole photo is shown (letterboxed), portrait or landscape */}
                  <button type="button" className="db-lib-thumb" onClick={() => choose(src)} title={`${multiple ? "Select" : "Use"} ${nameOf(src)}`}>
                    <img src={src} alt={nameOf(src)} loading="lazy" decoding="async" />
                  </button>
                  <span className="db-lib-name">{nameOf(src)}</span>
                  {n >= 0 && <b>{n + 1}</b>}
                  <button type="button" className="db-lib-zoom" onClick={() => setView(i)} aria-label={`View ${nameOf(src)} full size`} title="View full size">
                    <Icon name="eye" size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
        {shown && view !== null && (
          // full-size viewer: the whole photo on dark, arrows / swipe to move through the folder
          <div className="db-lib-view" role="dialog" aria-label={`Photo ${nameOf(shown)}`}
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const x0 = touch.current; touch.current = null;
              if (x0 === null) return;
              const dx = e.changedTouches[0].clientX - x0;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}>
            <div className="db-lib-view-top">
              <span>{nameOf(shown)} <em>{view + 1} / {items.length}</em></span>
              <button type="button" className="db-lib-view-x" onClick={() => setView(null)} aria-label="Back to the library"><Icon name="close" size={20} /></button>
            </div>
            <div className="db-lib-view-img">
              <img key={shown} src={shown} alt={nameOf(shown)} decoding="async" />
              {items.length > 1 && <>
                <button type="button" className="db-lib-view-nav prev" onClick={() => step(-1)} aria-label="Previous photo"><Icon name="left" size={22} /></button>
                <button type="button" className="db-lib-view-nav next" onClick={() => step(1)} aria-label="Next photo"><Icon name="right" size={22} /></button>
              </>}
            </div>
            <div className="db-lib-view-foot">
              {multiple ? (
                <button type="button" className={`db-btn ${picked.includes(shown) ? "db-btn-ghost" : ""}`} onClick={() => choose(shown)}>
                  {picked.includes(shown) ? <><Icon name="check" size={16} /> Selected — tap to remove</> : "Select this photo"}
                </button>
              ) : (
                <button type="button" className="db-btn" onClick={() => choose(shown)}>Use this photo</button>
              )}
            </div>
          </div>
        )}
        {multiple && (
          <div className="db-lib-foot">
            <span>{picked.length} selected</span>
            <button type="button" className="db-btn" disabled={!picked.length} onClick={() => { onPick(picked); onClose(); }}>Add {picked.length || ""} photo{picked.length === 1 ? "" : "s"}</button>
          </div>
        )}
      </div>
    </div>
  );
}
