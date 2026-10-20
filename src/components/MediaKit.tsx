"use client";

import { useState } from "react";
import social from "@/data/social.json";
import brochures from "@/data/brochures.json";
import { asset } from "@/lib/site";

/** Copy text to the clipboard, with a short "Copied" confirmation. */
function CopyButton({ text, label }: { text: string; label: string }) {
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
    <button type="button" onClick={copy} className="flex w-full items-center justify-center border-2 border-ink bg-ink px-4 py-3 font-display text-sm uppercase text-paper active:bg-lime active:text-ink">
      {done ? "Copied ✓" : label}
    </button>
  );
}

/**
 * Share a picture with the phone's share sheet (Save Image, Instagram,
 * WhatsApp); where that isn't supported, open the picture to save it.
 */
function ShareImage({ src, name, caption }: { src: string; name: string; caption: string }) {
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
      <img src={src} alt={caption} loading="lazy" className="block h-auto w-full" />
      <button type="button" onClick={share} disabled={busy}
        className="flex w-full items-center justify-center border-t-2 border-ink bg-lime px-4 py-3 font-display text-sm uppercase text-ink active:bg-ink active:text-lime">
        {busy ? "Opening…" : "Share / save picture"}
      </button>
    </figure>
  );
}

/** Instagram and Facebook kit for the OCTA team: pictures, captions, brochures and the posting rules. */
export function MediaKit() {
  const media = (file: string) => asset(`/media/${file}`);
  return (
    <div className="space-y-10">
      <section className="border-2 border-ink bg-lime p-4 text-sm">
        <h2 className="font-display text-xl">How to post</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Tap <strong>Share / save picture</strong> and choose <strong>Save Image</strong> (or Instagram straight away).</li>
          <li>Tap <strong>Copy caption</strong>, then <strong>Copy hashtags</strong>.</li>
          <li>In Instagram or Facebook: new post, pick the picture, paste the caption and hashtags, post.</li>
        </ol>
        <p className="mt-2">Tall pictures are for Instagram; square pictures work everywhere.</p>
      </section>

      {social.posts.map((post) => (
        <section key={post.id} aria-labelledby={`post-${post.id}`} className="border-t-2 border-ink pt-6">
          <h2 id={`post-${post.id}`} className="font-display text-2xl">{post.title}</h2>
          {"note" in post && post.note && <p className="mt-1 text-sm text-ink-soft">{post.note}</p>}
          {post.images.length > 0 && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {post.images.map((file) => <ShareImage key={file} src={media(file)} name={file} caption={`${post.title} post picture`} />)}
            </div>
          )}
          <p className="mt-4 whitespace-pre-line border-2 border-line bg-paper-2 p-3 text-sm">{post.caption}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <CopyButton text={post.caption} label="Copy caption" />
            <CopyButton text={social.hashtags} label="Copy hashtags" />
          </div>
        </section>
      ))}

      <section className="border-t-2 border-ink pt-6">
        <h2 className="font-display text-2xl">Brochures</h2>
        <p className="mt-1 text-sm text-ink-soft">Open one and share it on WhatsApp or email. The code on each brochure opens the data sheet.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {brochures.map((b) => (
            <li key={b.slug}>
              <a href={asset(`/brochures/${b.slug}-brochure.pdf`)} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between border-2 border-ink bg-panel px-4 py-3 font-display text-sm uppercase active:bg-lime">
                {b.name} brochure <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t-2 border-ink pt-6">
        <h2 className="font-display text-2xl">Set up the pages once</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{social.setup.map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <ShareImage src={asset("/og/logo.png")} name="octa-logo.png" caption="OCTA logo for the profile picture" />
          <div>
            <p className="whitespace-pre-line border-2 border-line bg-paper-2 p-3 text-sm">{social.bio}</p>
            <div className="mt-2"><CopyButton text={social.bio} label="Copy bio" /></div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink pt-6">
        <h2 className="font-display text-2xl">When to post</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{social.rhythm.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>

      <section className="border-2 border-flare p-4">
        <h2 className="font-display text-2xl">Rules</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{social.rules.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
    </div>
  );
}
