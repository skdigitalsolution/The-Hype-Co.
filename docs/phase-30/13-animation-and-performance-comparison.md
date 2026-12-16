# Animation and performance comparison

verification/animations contains actual Page.startScreencast captures encoded to MP4, before and after, twelve routes × desktop/mobile. Recording uses stepped scrolling over the full page, then 100/75/50/25/0% reverse checkpoints; sampled RAF intervals are retained. This is accelerated controlled scrolling, not a claim of a human real-time browsing session. Timings use loopback production preview, cache disabled, same browser and viewport, unthrottled unless separately labelled. Two browser jobs run during the main matrix/recordings, so host contention affects timing. LCP/FCP/CLS, resource bytes/counts, long tasks, heap and RAF intervals are actual local synthetic measurements. No guaranteed 60FPS or field-CWV improvement is asserted. See performance/comparison.json and final tables.

Evidence: [verification](verification/), [issue register](issue-register.json), [completion report](15-phase-30-completion-report.md).
