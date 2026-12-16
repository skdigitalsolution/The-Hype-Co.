# Typography and floating labels

The fifteen-size baseline found no visible heading/paragraph width clipping. Existing fluid display sizes, line breaks, body font floors, palette and label rotations were retained. useFloatingLabels now also observes child-list changes from SplitText reconstruction; positioning stays on the outer wrapper, animation on its child. A single scheduled frame coalesces changes. MutationObserver, ResizeObserver, font/media/resize listeners and the pending frame are cleaned up. This is preventive hardening, not a claim that detached labels were reproduced.

Evidence: [verification](verification/), [issue register](issue-register.json), [completion report](15-phase-30-completion-report.md).
