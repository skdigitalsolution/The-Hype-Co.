# GSAP, SplitText, Lenis and observer lifecycle

Central GSAP registration and the single existing Lenis provider/controller remain unchanged. The existing controller drives Lenis from GSAP's ticker, forwards scroll to ScrollTrigger.update and removes its ticker/listener on destroy. No second engine, RAF loop or global killAll was introduced. The anchor hook schedules one frame only when geometry changes, never continuously during scrolling, and does not set React scroll state.

Ten same-document six-route cycles were run in Chromium and Microsoft Edge: 60 transitions per browser, persistent runtime token, actual shared ScrollTrigger census. Recorded fields include IDs, duplicates, detached trigger elements, active observer targets, orphaned targets, H1/Footer counts, split/nested word counts, locks/dialogs and ticker listener count. No duplicate IDs, detached trigger elements, nested Home word wrappers, orphaned targets or stale locks were found in the final cycle runs.

Resize/overlay checks cover the active Home pin, ContactModal open/close, 991px/390px/568×320/1440px resize, mobile menu/Escape and all-route reduced motion. Reduced motion leaves the Home words unsplit, three pills readable and no playing video. Tests instrument ResizeObserver/IntersectionObserver in the browser only; no diagnostics are shipped in production. An initial observer leak in the new hook was fixed and the final test repeated in both browsers.

SplitText cleanup uses revert, asynchronous work is guarded, and resize teardown cancels delayed work. The hook queries current anchors after a re-split, ignores empty deep-slice clones and never observes replaceable word spans. Supported installed APIs are used, including mask:words and onSplit. No heap-allocation or physical-device claim is made.

Evidence: verification/regressions/chrome-lifecycle.json, edge-lifecycle.json, chrome-interactions.json, edge-interactions.json and error logs. A few routes have fewer surviving once:true heading triggers after they have played; inventories are interpreted by lifecycle stage, not by assuming every trigger must remain forever.
