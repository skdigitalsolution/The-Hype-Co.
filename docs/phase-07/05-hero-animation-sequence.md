# Hero animation sequence

The Phase 01 reference audit estimated a 0.6–0.9 second hero entrance and recorded pill text rising from 100%. Its ease and exact pill timing were inferred. [Motion audit](../phase-01/10-animation-and-motion-audit.md)

| Element | Start | Duration | Stagger | Initial state |
| --- | ---: | ---: | ---: | --- |
| Eight headline words | 0 s | 0.75 s | 0.04 s | 0 opacity and 16 px below |
| Video frame | 0 s | 0.75 s | 0 | 0 opacity |
| Pill shells | 0.20 s | 0.45 s | 0.08 s | 0 opacity and 0.84 scale |
| Pill labels | 0.24 s | 0.45 s | 0.08 s | 100% below the label mask |

These implementation timings use `power3.out` throughout. The heading settles at approximately 1.03 s. Shell rotation is set by the existing Pill primitive. SplitText applies word wrappers after font readiness and restores the original heading at teardown. Its automatic ARIA labelling preserves the accessible heading. Reduced motion displays settled typography and a static poster. [Animation frames](verification/animations)
