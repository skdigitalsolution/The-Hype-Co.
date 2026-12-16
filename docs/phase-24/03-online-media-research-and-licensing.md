# Online Media Research, Licensing & Rejection Log (`SRV-06`)

To balance **Sports** (`Sports Events`, stadium architecture, spectator stands) evenly with **Entertainment & Live Production** (`Live Concerts`, `Festivals`, `Sound Desk`, `Pre-Show Stage Prep`), 7 unbranded Pexels photographs and 2 verified Mixkit Commercial Free videos were downloaded and inspected visually before integration (`docs/phase-24/asset-manifest.json`).

## 1. Newly Acquired & Approved Media (`source-assets/phase-24/`)

| Asset ID | Platform & Item URL | Subject | Dimensions | Licence Status | Clearance Notes |
| --- | --- | --- | --- | --- | --- |
| `PHOTO-SPORTS-STADIUM` | Pexels `40317576` (`images.pexels.com/photos/40317576/`) | Tiered stadium stands with spectators | `4416×2944` (`3:2`) | Pexels Free Commercial License | Clean stadium crowd without prominent league/commercial billboards |
| `PHOTO-CONCERT-ARENA` | Pexels `17718209` (`images.pexels.com/photos/17718209/`) | Indoor arena live concert crowd & golden stage | `5472×3648` (`3:2`) | Pexels Free Commercial License | Warm amber concert palette aligns naturally with `#FF5400` brand accent |
| `PHOTO-FESTIVAL-DUSK` | Pexels `15203359` (`images.pexels.com/photos/15203359/`) | Outdoor festival crowd & haze stage at dusk | `5000×3340` (`3:2`) | Pexels Free Commercial License | Wide landscape composition; no visible brand watermarks |
| `PHOTO-STAGE-PREP` | Pexels `29858811` (`images.pexels.com/photos/29858811/`) | Empty prepared theater stage floor & ladders | `5472×3648` (`3:2`) | Pexels Free Commercial License | Authentic pre-show venue readiness (`Stage 04: Prepare for Showtime`) |
| `PHOTO-SOUND-CONSOLE` | Pexels `4889280` (`images.pexels.com/photos/4889280/`) | Sound engineer hands on illuminated mixer faders | `2384×4240` (`9:16`) | Pexels Free Commercial License | Portrait aspect fits `.sdetail-aspect-tall` & Production format |
| `PHOTO-STAGE-SPOTS` | Pexels `5389619` (`images.pexels.com/photos/5389619/`) | Triple overhead spotlight beams in venue air | `3264×4928` (`2:3`) | Pexels Free Commercial License | Clean minimal atmospheric lighting study (`Process Stage 02`) |
| `PHOTO-NIGHT-CROWD` | Pexels `26447525` (`images.pexels.com/photos/26447525/`) | Standing entertainment audience under teal light | `4597×6896` (`2:3`) | Pexels Free Commercial License | Distinct vertical crowd study (`Category 03 Entertainment Events`) |
| `VID-18` | Mixkit `4262` (`mixkit.co/free-stock-video/football-stadium-aerial-shot-4262/`) | Aerial sweeping view of open sports stadium & athletics track | `1280×720` (`7.57s`, muted) | Mixkit Stock Video Free License | Verified Free Commercial License; tiny aerial seat text at distance (`no venue endorsement`) |
| `VID-19` | Mixkit `4188` (`mixkit.co/free-stock-video/stage-of-an-electronic-music-festival-4188/`) | Live festival stage bathed in warm orange lights | `1280×720` (`10.0s`, muted) | Mixkit Stock Video Free License | Verified Free Commercial License; smooth ambient lighting without strobe flash |

## 2. Rejected Video Candidates (Compliance Log)
During automated Mixkit licence screening (`verify-stock-candidates.mjs`), the following clips returned `"Restricted License"` (`Personal Use only`) and were **strictly rejected**:
- `mixkit-9585` (*Crowd cheering at the stadium*) — Mixkit Restricted License.
- `mixkit-30312` (*Walking the court of a stadium*) — Mixkit Restricted License.
- `mixkit-11942` (*Lights on a music stage*) — Mixkit Restricted License.
- `mixkit-14084` (*Crowd jumping at the concert*) — Mixkit Restricted License.
