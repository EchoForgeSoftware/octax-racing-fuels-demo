"use client";

import { useEffect, useState, type ReactNode } from "react";
import social from "@/data/social.json";
import brochures from "@/data/brochures.json";
import { asset } from "@/lib/site";

const DONE_KEY = "octa-media-posted";

/** Copy text to the clipboard, with a short "Copied" confirmation. */
function CopyButton({ text, label, light = false }: { text: string; label: string; light?: boolean }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      window.prompt("Copy this text:", text);
    }
  }
  return (
    <button type="button" onClick={copy}
      className={`flex w-full items-center justify-center border-2 border-ink px-4 py-3 font-display text-sm uppercase ${light ? "bg-paper text-ink active:bg-lime" : "bg-ink text-paper active:bg-lime active:text-ink"}`}>
      {done ? "Copied ✓" : label}
    </button>
  );
}

/**
 * A picture with a button for the phone's share sheet (Save Image, Instagram,
 * WhatsApp); where that isn't supported, the picture opens to be saved.
 */
function ShareImage({ src, name, alt }: { src: string; name: string; alt: string }) {
  const [busy, setBusy] = useState(false);
  async function share() {
    setBusy(true);
    try {
      const blob = await (await fetch(src)).blob();
      const file = new File([blob], name, { type: blob.type || "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
        return;
      }
      window.open(src, "_blank", "noopener");
    } catch (error) {
      if ((error as Error)?.name !== "AbortError") window.open(src, "_blank", "noopener");
    } finally {
      setBusy(false);
    }
  }
  return (
    <figure className="border-2 border-ink bg-panel">
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      <button type="button" onClick={share} disabled={busy}
        className="flex w-full items-center justify-center border-t-2 border-ink bg-lime px-4 py-3 font-display text-sm uppercase text-ink active:bg-ink active:text-lime">
        {busy ? "Opening…" : "Save / share picture"}
      </button>
    </figure>
  );
}

/** One numbered step of the guide. */
function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="border-2 border-ink bg-panel" aria-labelledby={`step-${n}`}>
      <div className="flex items-center gap-3 border-b-2 border-ink bg-ink px-4 py-3 text-paper">
        <span className="grid h-9 w-9 shrink-0 place-items-center bg-lime font-display text-lg text-ink">{n}</span>
        <h2 id={`step-${n}`} className="font-display text-lg uppercase leading-tight">{title}</h2>
      </div>
      <div className="space-y-3 p-4 text-sm">{children}</div>
    </section>
  );
}

const Do = ({ items }: { items: ReactNode[] }) => (
  <ol className="list-decimal space-y-1.5 pl-5">{items.map((item, i) => <li key={i}>{item}</li>)}</ol>
);

/** Which posts are done, remembered on this phone only. */
function usePosted() {
  const [posted, setPosted] = useState<string[]>([]);
  useEffect(() => {
    try { setPosted(JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]")); } catch { /* private mode: start empty */ }
  }, []);
  const toggle = (id: string) => setPosted((prev) => {
    const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
    try { localStorage.setItem(DONE_KEY, JSON.stringify(next)); } catch { /* not saved, still shown */ }
    return next;
  });
  return { posted, toggle };
}

/** Step-by-step Instagram and Facebook guide for the OCTA team, with the pictures, captions and brochures. */
export function MediaKit() {
  const media = (file: string) => asset(`/media/${file}`);
  const { posted, toggle } = usePosted();
  const plan = social.posts.filter((p) => p.images.length > 0);
  const caption = (text: string) => `${text}\n\n${social.hashtags}`;

  return (
    <div className="space-y-6">
      <Step n={1} title="Put this page on your Home Screen">
        <Do items={[
          <>In Safari, tap the <strong>Share</strong> button (square with an arrow) at the bottom.</>,
          <>Scroll down and tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</>,
          <>Now the OCTA kit opens with one tap, like an app.</>,
        ]} />
      </Step>

      <Step n={2} title="Set up Instagram (once)">
        <Do items={[
          <>Save the OCTA logo below to your photos.</>,
          <>Instagram: your profile → <strong>Edit profile</strong> → <strong>Edit picture</strong> → choose the logo.</>,
          <>Tap <strong>Bio</strong>, paste the bio (tap <em>Copy bio</em> below) → <strong>Done</strong>.</>,
          <>Tap <strong>Links</strong> → <strong>Add external link</strong> → paste the shop link (tap <em>Copy shop link</em>).</>,
          <>Menu (☰) → <strong>Account type and tools</strong> → <strong>Switch to professional account</strong> → <strong>Business</strong> → category <strong>Automotive Parts Store</strong>. Add the phone number +27 64 507 3615 and email info@octa-boost.com.</>,
        ]} />
        <div className="grid gap-3 sm:grid-cols-2">
          <ShareImage src={asset("/og/logo.png")} name="octa-logo.png" alt="OCTA logo for the profile picture" />
          <div className="space-y-2">
            <p className="whitespace-pre-line border-2 border-line bg-paper-2 p-3">{social.bio}</p>
            <CopyButton text={social.bio} label="Copy bio" />
            <CopyButton text="https://octa-boost.com/shop/" label="Copy shop link" light />
          </div>
        </div>
      </Step>

      <Step n={3} title="Set up Facebook and link it (once)">
        <Do items={[
          <>Facebook: open the OCTA page (or create one: Menu → <strong>Pages</strong> → <strong>Create</strong>, name <strong>OCTA Performance</strong>, category <strong>Automotive Parts Store</strong>).</>,
          <>Use the same logo as profile picture, and the range picture (step 5) as cover photo.</>,
          <>Under <strong>About</strong>: paste the bio, phone +27 64 507 3615, email info@octa-boost.com, website octa-boost.com.</>,
          <>Link Instagram to the page: Instagram → Menu (☰) → <strong>Accounts Center</strong> → <strong>Add accounts</strong> → Facebook.</>,
          <>From now on, switch on <strong>Share to Facebook</strong> when you post on Instagram: one post goes to both.</>,
        ]} />
      </Step>

      <Step n={4} title="How to make a post">
        <Do items={[
          <>Choose today&apos;s post in step 5 and tap <strong>Save / share picture</strong> → <strong>Save Image</strong>.</>,
          <>Tap <strong>Copy caption</strong> (the hashtags are included).</>,
          <>Instagram: tap <strong>+</strong> → <strong>Post</strong> → pick the picture → <strong>Next</strong> → <strong>Next</strong>.</>,
          <>Tap the caption box and <strong>paste</strong>. Switch on <strong>Share to Facebook</strong>.</>,
          <>Tap <strong>Share</strong>. Then come back here and tick <strong>Posted</strong>.</>,
        ]} />
        <p className="text-ink-soft">Tall pictures fill more of the Instagram screen; square ones work everywhere. Use one per post.</p>
      </Step>

      <Step n={5} title="The posts: week 1, one a day">
        <p>Start with the range picture and pin it to the top of your profile (tap ⋯ on the post → <strong>Pin to your profile</strong>). Then one product a day. Ticks are saved on this phone.</p>
        <p className="font-bold">{posted.filter((id) => plan.some((p) => p.id === id)).length} of {plan.length} posted</p>
      </Step>

      {plan.map((post, i) => {
        const done = posted.includes(post.id);
        return (
          <section key={post.id} aria-labelledby={`post-${post.id}`} className={`border-2 p-4 ${done ? "border-line opacity-70" : "border-ink"}`}>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-flare">Day {i + 1}</p>
            <h3 id={`post-${post.id}`} className="mt-1 font-display text-2xl">{post.title}</h3>
            {"note" in post && post.note && <p className="mt-1 text-sm text-ink-soft">{post.note}</p>}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {post.images.map((file) => <ShareImage key={file} src={media(file)} name={file} alt={`${post.title} post picture`} />)}
            </div>
            <p className="mt-4 whitespace-pre-line border-2 border-line bg-paper-2 p-3 text-sm">{post.caption}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <CopyButton text={caption(post.caption)} label="Copy caption" />
              <label className={`flex cursor-pointer items-center justify-center gap-3 border-2 border-ink px-4 py-3 font-display text-sm uppercase ${done ? "bg-lime" : "bg-paper"}`}>
                <input type="checkbox" checked={done} onChange={() => toggle(post.id)} className="h-5 w-5 accent-[var(--color-ink)]" />
                {done ? "Posted ✓" : "Posted"}
              </label>
            </div>
          </section>
        );
      })}

      <Step n={6} title="After week 1">
        <ul className="list-disc space-y-1.5 pl-5">{social.rhythm.slice(1).map((s) => <li key={s}>{s}</li>)}</ul>
        {social.posts.filter((p) => p.images.length === 0).map((p) => (
          <div key={p.id} className="space-y-2 border-t border-line pt-3">
            <p><strong>{p.title}</strong>{"note" in p && p.note ? ` · ${p.note}` : ""}</p>
            <p className="border-2 border-line bg-paper-2 p-3">{p.caption}</p>
            <CopyButton text={caption(p.caption)} label="Copy caption" />
          </div>
        ))}
      </Step>

      <Step n={7} title="Send a brochure to a customer">
        <Do items={[
          <>Tap the product below; the brochure opens.</>,
          <>Tap <strong>Share</strong> → <strong>WhatsApp</strong> → choose the customer.</>,
          <>The code on the brochure opens the technical data sheet.</>,
        ]} />
        <ul className="grid gap-2 sm:grid-cols-2">
          {brochures.map((b) => (
            <li key={b.slug}>
              <a href={asset(`/brochures/${b.slug}-brochure.pdf`)} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between border-2 border-ink bg-paper px-4 py-3 font-display text-sm uppercase active:bg-lime">
                {b.name} brochure <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Step>

      <section className="border-2 border-flare p-4">
        <h2 className="font-display text-2xl">Rules</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">{social.rules.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
    </div>
  );
}
