# Adaptation matrix

Read across with [draft copy](08-about-content-and-copy-mapping.md), [asset IDs](09-about-media-asset-mapping.md) and [motion evidence](05-about-animation-and-motion-audit.md). Each row is a visual beat. Rows 2–3 share one component.

|Reference composition and behaviour|Hype Co. proposal and media|Existing pieces → future owner|Proposed animation and reflow|Input and fidelity change|
|---|---|---|---|---|
|1 Opposed orange lines, tilted labels, illustrated introduction, masked entry|Before the doors open, regional introduction and door motif|Pill, type-display-xl → AboutHeroSection|SplitText lines with GSAP scale on tags. Rewrap and move tags into flow when crowded|Headline and original art approval. One semantic title and different metrics|
|2 Left art, origin narrative at right, advancing line|Visitor’s brief and pass motif|SectionLabel, tokens → StorySequence first article|DrawSVGPlugin and ScrollTrigger across both stories. Stack if copy narrows|Confirm process. No founding date or origin anecdote|
|3 Reverse illustration and text, second reveal|Design to on-site delivery and stage drawing|Same sequence, second article|SplitText lines on entry. Maintain reading order even when mirrored|Confirm production scope. No founder story|
|4 Orange band, three tall portraits with detail popup|Three audience questions in typographic frames|Layout and type tokens → AudienceCards|No GSAP required. Three columns to one, all text exposed|Client-approved audience language. Real portraits, bios and permission needed to restore profiles|
|5 Dual heading and two continuous square photo rails|Illustrative atmosphere with visible disclosure, 07/14/11/13 posters and IMG-01/03|MediaFrame, visibility hook → AtmosphereGallery|Two scoped GSAP loops, responsive tile count, pause or static grid|Stock context sign-off. Smaller library and different subject matter|
|6 Four sticky rule rows with drawing lines and masked text|Four showtime questions, decorative progress only|Motion tokens → ShowtimeQuestions|CSS sticky with ScrollTrigger scaleX and optional SplitText. Natural list on short or zoomed screens|Validate editorial prompts. No interaction required|
|7 Centred heading, outlined pills and contact CTA|Service labels from SERVICE_CATEGORIES and enquiry|Pill styling, MagneticCTA → CapabilityCloud|Wrap labels freely. Existing CTA motion only|Confirm service scope. Eight entries instead of design vocabulary|
|8 Orange close with links and giant wordmark|Existing Footer and shared contact invitation|Footer → ContactModal via InteractionProvider|Shared behaviours only. Allow height growth|Original mark and existing form replace reference identity/contact panel|

Header, loader, drawer and contact are global states outside the count. Do not reproduce the reference site's third-party badge, profile copy, social handles or illustrations.
