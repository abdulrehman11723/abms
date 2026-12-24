"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { site } from "@/lib/site";
import { videos } from "@/lib/videos";
import { VideoCard } from "./video-card";

const EVERY = 4000;

/**
 * Moves one video to the side every few seconds and starts again at the end. It waits while the mouse or the
 * keyboard is on the row, after a swipe, while a video has its sound on, and while the row is off screen.
 */
export function VideoRow() {
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const movedByUs = useRef(0);

  const move = useCallback((step: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const [first, second] = el.children as unknown as HTMLElement[];
    const width = second.offsetLeft - first.offsetLeft;
    const end = el.scrollWidth - el.clientWidth;
    const atEnd = step === 1 ? el.scrollLeft >= end - 8 : el.scrollLeft <= 8;
    movedByUs.current = Date.now();
    el.scrollTo({ left: atEnd ? (step === 1 ? 0 : end) : el.scrollLeft + step * width, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = row.current;
    const area = box.current;
    if (!el || !area || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    let lastSwipe = 0;
    const loud = new Set<MessageEventSource | null>();

    const watcher = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.4 });
    watcher.observe(el);
    const onScroll = () => {
      if (Date.now() - movedByUs.current > 1200) lastSwipe = Date.now();
    };
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://www.tiktok.com" || e.data?.type !== "onMute") return;
      if (e.data.value === false) loud.add(e.source);
      else loud.delete(e.source);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    addEventListener("message", onMessage);

    const timer = setInterval(() => {
      const busy = area.matches(":hover") || area.querySelector(":focus-visible") || loud.size > 0;
      if (visible && !document.hidden && !busy && Date.now() - lastSwipe > EVERY) move(1);
    }, EVERY);

    return () => {
      clearInterval(timer);
      watcher.disconnect();
      el.removeEventListener("scroll", onScroll);
      removeEventListener("message", onMessage);
    };
  }, [move]);

  const arrow = "grid size-12 place-items-center rounded-md border border-ink hover:bg-ink hover:text-white";
  return (
    <div ref={box}>
      <ul ref={row} className="no-scrollbar relative -mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:scroll-px-0 sm:px-0 lg:gap-5">
        {videos.map((v) => (
          <li key={v.id} className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3.75rem)/4)]">
            <VideoCard {...v} link={`${site.tiktok}/video/${v.id}`} />
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center justify-between gap-4">
        <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="btn bg-red px-4 text-lg whitespace-nowrap text-white hover:bg-red-dark sm:px-6">
          See more videos
        </a>
        <div className="flex gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Previous video" className={arrow}><ChevronLeft className="size-6" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next video" className={arrow}><ChevronRight className="size-6" /></button>
        </div>
      </div>
    </div>
  );
}
