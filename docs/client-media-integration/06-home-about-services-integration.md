# Home, About & Services Integration Report

## 1. Homepage (`/`)
- **Hero Media (`src/data/heroMedia.ts`, `HeroMedia.tsx`):**
  - Desktop `16:9` continues playing **`VID-02`** (`pixabay-video-197621` -> `hero-desktop-1080p.mp4` + `720p` alternate, poster `hero-desktop-poster.webp`).
  - Mobile `9:16` continues playing **`VID-01`** (`pixabay-video-236095` -> `hero-mobile-720p.mp4` + `1080p` alternate, poster `hero-mobile-poster.webp`).
- **Showcase Marquee & 6 Editorial Cards (`src/pages/home/showcaseContent.ts`):**
  - Retains **`VID-04`**, **`IMG-01`**, **`IMG-03`**, **`VID-08`**, **`VID-09`** across the horizontal marquee alongside unbranded `PHOTO-PRESS` (avoiding `IMG-05`'s Zee Media/News Capital logos).
  - Showcase Cards pair **`IMG-01` -> `VID-05`**, **`IMG-03` -> `VID-12`**, **`VID-09` -> `VID-11`**, `PHOTO-CLEAN-BOOTH` -> **`VID-03`**, **`IMG-04` -> `VID-08`**, and `PHOTO-PODIUM` -> **`VID-13`**.
- **Services Path Nodes (`src/pages/home/ServicesSection/ServiceIllustration.tsx`):**
  - Uses **`IMG-03`** (`weddings`), **`VID-08`** (`sports` poster), and **`VID-07`** (`digital` LED poster) alongside crisp 3D conceptual emblems and unbranded photography.

## 2. About Us (`/about`)
- **Mission & Vision (`src/pages/about/CompanyPurposeAndProcess.tsx`):**
  - Replaced duplicate `PHOTO-STAGE-RIG` (previously used 3 times on `/about`) with **`IMG-01`** (`corporate-event-auditorium`, responsive `480w/768w/1280w/1920w` WebP `srcSet`) paired with an explicit non-claim stock caption.
- **Our Process (`src/pages/about/CompanyPurposeAndProcess.tsx`):**
  - Stage 04 (`Execution`) upgraded from duplicate `PHOTO-CONF-HALL` (already used in `Our Story`) to **`VID-13` poster** (`illuminated-event-stage-poster.webp`, wide 1280×720 stage ceiling and lighting visual from Pexels Concert/Stage guide).
  - Stage 01 (`PHOTO-SEMINAR`), Stage 02 (`PHOTO-CLEAN-BOOTH`), Stage 03 (`PHOTO-STAGE-RIG`), and Stage 05 (`PHOTO-NETWORKING`) retain exact semantic fit without duplication across adjacent panels.
- **Atmosphere Gallery (`src/pages/about/AboutPage.tsx`):**
  - All 6 marquee frames already use verified client-document stock stills (`VID-07`, `VID-14`, `IMG-01`, `IMG-03`, `VID-11`, `VID-13`).

## 3. Services Overview (`/services`)
- **`SRV-04` MICE & Corporate Travel (`src/pages/services/data/servicesPageContent.ts`):**
  - Removed duplicate `imageId: 'IMG-01'` poster (already used by `SRV-01` directly above) and configured `kind: 'video-poster'` with **`VID-03`** (`gala-party-poster.webp` + `gala-party-720p.mp4`), delivering instant visual continuity between the resting gala poster and auto-paused/played video stream.
- **`SRV-01..SRV-08` Overview:** `SRV-01` (`IMG-01` + `VID-05`), `SRV-05` (`IMG-03` + `VID-12`), `SRV-06` (`VID-08`), and `SRV-07` (`VID-07`) remain directly wired to client-document visuals; `SRV-02`, `SRV-03`, and `SRV-08` retain clean Phase 21.1 upgrades (`3D-EXHIB-HERO`, `PHOTO-NETWORKING`, `PHOTO-PRESS`) instead of flagged `IMG-02`/`IMG-05`.
