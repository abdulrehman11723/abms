"use client";

import { Play, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const PLAYER = "https://www.tiktok.com";

/**
 * TikTok's own player, loaded only when the card comes on screen. It starts without sound.
 * The cover stays, with a link to TikTok, when the player does not load or the video has been removed.
 */
export function VideoCard({ id, title, link }: { id: string; title: string; link: string }) {
  const card = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState("");
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");
  const [muted, setMuted] = useState(true);
  // TikTok covers a paused video with its own suggestions, so our cover is shown while the card is off to the side.
  const [onScreen, setOnScreen] = useState(false);

  const send = (type: "play" | "pause" | "mute" | "unMute") =>
    frame.current?.contentWindow?.postMessage({ type, "x-tiktok-player": true }, PLAYER);

  useEffect(() => {
    if (!card.current) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) {
          setSrc(`${PLAYER}/player/v1/${id}?autoplay=${still ? 0 : 1}&muted=1&loop=1&rel=0&controls=0&progress_bar=0&timestamp=0&description=0&music_info=0`);
          if (!still) send("play");
        } else send("pause");
      },
      { threshold: 0.4 },
    );
    watcher.observe(card.current);

    const listen = (e: MessageEvent) => {
      if (e.origin !== PLAYER) return;
      if (e.source !== frame.current?.contentWindow) {
        // Another video got its sound turned on, so this one goes quiet.
        if (e.data?.type === "onMute" && e.data.value === false) send("mute");
        return;
      }
      // State 1 is "playing". Until then the player is black, so the cover stays.
      if ((e.data?.type === "onStateChange" && e.data.value === 1) || (still && e.data?.type === "onPlayerReady")) setState("ready");
      if (e.data?.type === "onPlayerError") setState("failed");
      if (e.data?.type === "onMute") setMuted(Boolean(e.data.value));
    };
    addEventListener("message", listen);
    return () => {
      watcher.disconnect();
      removeEventListener("message", listen);
    };
  }, [id]);

  return (
    <div>
      <div ref={card} className="relative aspect-9/16 overflow-hidden rounded-xl bg-ink">
        <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`${title}, watch on TikTok`} className="absolute inset-0 grid place-items-center">
          <Image src={`/videos/${id}.webp`} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 72vw" className="object-cover" />
          <span className="relative grid size-16 place-items-center rounded-full bg-ink/75 text-white"><Play className="size-7 fill-current" /></span>
        </a>
        {src && state !== "failed" && (
          <iframe
            ref={frame}
            src={src}
            title={title}
            allow="autoplay; encrypted-media; fullscreen"
            className={`absolute inset-0 size-full transition-opacity duration-300 ${state === "ready" && onScreen ? "" : "pointer-events-none opacity-0"}`}
          />
        )}
        {state === "ready" && onScreen && (
          <button
            type="button"
            onClick={() => send(muted ? "unMute" : "mute")}
            aria-label={`${muted ? "Turn on" : "Turn off"} sound, ${title}`}
            className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-ink/80 text-white hover:bg-red"
          >
            {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </button>
        )}
      </div>
      <p className="mt-3 font-semibold">{title}</p>
    </div>
  );
}
