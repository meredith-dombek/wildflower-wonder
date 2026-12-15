"use client";

import type { CSSProperties, KeyboardEvent } from "react";
import { useRef, useState } from "react";
import Image from "next/image";
import type { Product } from "@/content/products";
import s from "./product.module.css";

type Words = { open: string; close: string; next: string; previous: string; of: string };

// The journal's entries, and the viewer that lifts one page off it. Without JavaScript each link opens the picture itself.
export function Pages({ items, words }: { items: Product["inside"]; words: Words }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const pages = items.flatMap((item, i) => (item.preview ? [{ name: item.name, preview: item.preview, n: i + 1 }] : []));
  const page = pages[at];

  const show = (k: number) => {
    setAt(k);
    dialog.current?.showModal();
  };
  const step = (d: number) => setAt((k) => (k + d + pages.length) % pages.length);
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };
  // Back on the journal, the reader lands on the page they were last looking at, not the one they opened.
  const closed = () => document.querySelector<HTMLElement>(`#page-${page.n} a`)?.focus();

  return (
    <>
      <ol className={s.entries}>
        {items.map((item, i) => (
          <li key={item.name} id={`page-${i + 1}`} className={s.entry} style={{ "--t": `--page-${i + 1}` } as CSSProperties}>
            {item.preview && (
              <figure className={s.page}>
                <Image src={item.preview.src} alt={item.preview.alt} width={1020} height={1320} sizes="(min-width: 900px) 17rem, 80vw" />
              </figure>
            )}
            <div className={s.note}>
              <span className={s.no} aria-hidden="true">{i + 1}</span>
              <h3>{item.name}</h3>
              {item.about && <p>{item.about}</p>}
              {item.preview && (
                <a
                  className={s.open}
                  href={item.preview.src}
                  onClick={(e) => {
                    e.preventDefault();
                    show(pages.findIndex((p) => p.n === i + 1));
                  }}
                >
                  {words.open}
                  <span className="sr-only">: {item.name}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      {page && (
        <dialog
          ref={dialog}
          className={s.viewer}
          aria-labelledby="viewer-title"
          onClose={closed}
          onKeyDown={keys}
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        >
          {/* Close comes first so it takes the focus when the viewer opens. */}
          <button type="button" className={s.close} onClick={() => dialog.current?.close()}>{words.close}</button>
          <div className={s.sheet}>
            <figure key={page.n} className={s.big}>
              <Image src={page.preview.src} alt={page.preview.alt} width={1020} height={1320} sizes="(min-width: 760px) 42rem, 94vw" />
            </figure>
            <div className={s.controls}>
              <button type="button" onClick={() => step(-1)}>{words.previous}</button>
              <p id="viewer-title" aria-live="polite">
                <b>{page.n} {words.of} {items.length}</b> {page.name}
              </p>
              <button type="button" onClick={() => step(1)}>{words.next}</button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
