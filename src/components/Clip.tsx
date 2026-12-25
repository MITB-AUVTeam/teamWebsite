import { useState } from "react";
import { Play } from "lucide-react";

interface ClipProps {
  /** What the clip shows; also the play button's name. */
  title: string;
  poster: string;
  /** A video file served by the site, or a YouTube id. Nothing loads until it is asked for. */
  src?: string;
  youtube?: string;
}

/** A still with one play button. The video, or the YouTube player, loads only after a click. */
export function Clip({ title, poster, src, youtube }: ClipProps) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden bg-deep">
      {!playing ? (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 -outline-offset-4">
          <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="steps absolute bottom-0 left-0 flex h-14 items-center gap-3 bg-ink px-5 text-[0.9375rem] font-medium text-paper">
            <Play aria-hidden="true" className="h-4 w-4 fill-current" /> Play video
          </span>
        </button>
      ) : youtube ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <video src={src} poster={poster} controls autoPlay playsInline aria-label={title} className="h-full w-full object-contain" />
      )}
    </div>
  );
}
