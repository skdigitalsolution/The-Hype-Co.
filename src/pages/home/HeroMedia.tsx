import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import { HERO_MEDIA_CONFIG } from '@/data/heroMedia';
import { useDocumentVisible } from '@/hooks/useDocumentVisible';
import { useInteraction } from '@/hooks/useInteraction';

interface HeroMediaProps {
  ready: boolean;
  reducedMotion: boolean;
}

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

export function HeroMedia({ ready, reducedMotion }: HeroMediaProps) {
  // Keep the initial source through resize so a breakpoint crossing cannot restart playback.
  const [mobile] = useState(() => window.matchMedia(MOBILE_MEDIA_QUERY).matches);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [failed, setFailed] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const docVisible = useDocumentVisible();
  const { isMobileMenuOpen, isContactOpen } = useInteraction();
  const { desktop, mobile: portrait } = HERO_MEDIA_CONFIG;
  const media = mobile ? portrait : desktop;
  preload(media.posterUrl, { as: 'image', fetchPriority: 'high' });
  const overlayOpen = isMobileMenuOpen || isContactOpen;
  const canPlay = ready && !reducedMotion && !failed;
  const shouldPlay = canPlay && inView && docVisible && !overlayOpen && !userPaused;

  useEffect(() => {
    const node = container.current;
    if (!node || !canPlay) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '120px 0px',
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [canPlay]);

  useEffect(() => {
    const element = video.current;
    if (!element || !canPlay) return;

    if (shouldPlay) {
      void element.play().catch(() => {
        setPlaying(false);
      });
    } else if (!element.paused) {
      element.pause();
    }
  }, [canPlay, shouldPlay]);

  async function togglePlayback() {
    const element = video.current;
    if (!element) return;

    if (!element.paused) {
      setUserPaused(true);
      element.pause();
      return;
    }

    setUserPaused(false);
    try {
      await element.play();
    } catch {
      setPlaying(false);
    }
  }

  return (
    <div ref={container} className="home-hero-media">
      <img
        className="home-hero-media-image"
        src={media.posterUrl}
        width={media.posterWidth}
        height={media.posterHeight}
        alt=""
        decoding="async"
        fetchPriority="high"
      />
      <p className="home-hero-media-caption">Illustrative stock footage.</p>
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
            aria-pressed={userPaused}
            onClick={() => void togglePlayback()}
          >
            {playing && !userPaused ? 'Pause video' : 'Play video'}
          </button>
        </>
      )}
    </div>
  );
}
