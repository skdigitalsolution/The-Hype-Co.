# Responsive layout and overflow

Measured document scrollWidth/clientWidth, heading and paragraph widths, section bounds, media loading and visible section geometry. Fifteen sizes include both breakpoint sides and short landscape. No global overflow clipping was added. Existing media masks and horizontal scrolling tracks remain intentional. The Services index is a horizontally scrollable control, so offscreen pills are not document-overflow failures. New active-pill positioning scrolls its own track only. Existing grid minmax(0,1fr), wrapping, intrinsic media dimensions and responsive shared service sections passed baseline measurements.

Evidence: [verification](verification/), [issue register](issue-register.json), [completion report](15-phase-30-completion-report.md).
