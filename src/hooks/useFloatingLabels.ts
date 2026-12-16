import { useEffect, type RefObject } from 'react';

/** Position the outer label from stable typography; its child owns rotation and motion. */
export function useFloatingLabels(
  root: RefObject<HTMLElement | null>,
  query = '(min-width: 768px)',
) {
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let alive = true;
    let frame = 0;
    const media = window.matchMedia(query);
    const position = () => {
      frame = 0;
      if (!alive || !media.matches) return;
      const offset = (element: HTMLElement) => {
        let x = 0,
          y = 0;
        let current: HTMLElement | null = element;
        while (current && current !== node) {
          x += current.offsetLeft;
          y += current.offsetTop;
          current = current.offsetParent as HTMLElement | null;
        }
        return { x, y };
      };
      node.querySelectorAll<HTMLElement>('[data-floating-label]').forEach((label) => {
        // SplitText deep slicing can leave empty clones; only a live word is an anchor.
        const anchor = [
          ...node.querySelectorAll<HTMLElement>(
            '[data-floating-anchor="' + label.dataset.floatingLabel + '"]',
          ),
        ].find((candidate) => candidate.offsetWidth > 0 && candidate.textContent?.trim());
        if (!anchor) return;
        const point = offset(anchor);
        const line = anchor.closest<HTMLElement>('[data-floating-line]') ?? anchor;
        const edge = offset(line);
        const x = Math.max(
          0,
          Math.min(
            node.clientWidth - label.offsetWidth,
            point.x + anchor.offsetWidth / 2 - label.offsetWidth / 2,
          ),
        );
        const y = edge.y + line.offsetHeight - label.offsetHeight * 0.25;
        label.style.setProperty('--floating-x', `${x}px`);
        label.style.setProperty('--floating-y', `${y}px`);
      });
      node.dataset.floatingReady = 'true';
    };
    const schedule = () => {
      if (!alive || frame) return;
      frame = requestAnimationFrame(position);
    };
    const observer = new ResizeObserver(schedule);
    // A SplitText rebuild can move anchors without changing the composition's size.
    const contentObserver = new MutationObserver(schedule);
    contentObserver.observe(node, { childList: true, subtree: true });
    void document.fonts.ready.then(() => {
      if (!alive) return;
      observer.observe(node);
      node
        .querySelectorAll<HTMLElement>('[data-floating-label]')
        .forEach((el) => observer.observe(el));
      schedule();
    });
    document.fonts.addEventListener('loadingdone', schedule);
    media.addEventListener('change', schedule);
    window.addEventListener('resize', schedule);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      contentObserver.disconnect();
      delete node.dataset.floatingReady;
      document.fonts.removeEventListener('loadingdone', schedule);
      media.removeEventListener('change', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [root, query]);
}
