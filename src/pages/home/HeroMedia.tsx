import { useRef, useState } from 'react';
import { HERO_MEDIA_CONFIG } from '@/data/heroMedia';

interface HeroMediaProps {
  ready: boolean;
  reducedMotion: boolean;
}

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

export function HeroMedia({ ready, reducedMotion }: HeroMediaProps) {
  // Keep the initial source through resize so a breakpoint crossing cannot restart playback.
  const [mobile] = useState(() => window.matchMedia(MOBILE_MEDIA_QUERY).matches);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const { desktop, mobile: portrait } = HERO_MEDIA_CONFIG;
  const media = mobile ? portrait : desktop;
  const canPlay = ready && !reducedMotion && !failed;

  async function togglePlayback() {
    const element = video.current;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      return;
    }
    try {
      await element.play();
    } catch {
      setPlaying(false);
    }
  }

  return (
    <div className="home-hero-media">
      <img
        className="home-hero-media-image"
        src={media.posterUrl}
        width={media.posterWidth}
        height={media.posterHeight}
        alt=""
        decoding="async"
      />
      {canPlay && (
        <>
          <video
            ref={video}
            className="home-hero-media-video"
            src={mobile ? portrait.primary.url : desktop.lightweight.url}
            poster={media.posterUrl}
            preload="none"
            autoPlay
            muted
            playsInline
            loop
            aria-hidden="true"
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => {
              setPlaying(false);
              setFailed(true);
            }}
          />
          <button
            type="button"
            className="home-hero-playback type-pill"
            onClick={() => void togglePlayback()}
          >
            {playing ? 'Pause video' : 'Play video'}
          </button>
        </>
      )}
    </div>
  );
}
