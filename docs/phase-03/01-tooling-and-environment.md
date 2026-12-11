# 01 — Tooling & Environment Documentation

**Isolation Principle:** All media optimization tools live strictly inside [`tools/media-processing/`](file:///C:/Users/Home/Desktop/the-hype-co/tools/media-processing). Zero React, Vite, or Tailwind packages were installed, no root `package.json` was initialized, and global system `PATH` / OS settings were left unmodified.

---

## 1. Installed & Verified Local Media Processing Tools

| Tool / Package | Version | Source / Distribution | Executable / Package Location | Usage in Phase 03 |
| :--- | :--- | :--- | :--- | :--- |
| **Node.js** | `v26.13.0` | Pre-installed (`C:\Program Files\nodejs\node.exe`) | System `PATH` | Orchestrates image/video scripts, binary header checks, manifest generation |
| **Sharp** (`libvips` / `libwebp`) | Installed via `npm` (`package.json` inside `tools/media-processing`) | Official npm registry (`registry.npmjs.org`) | `tools/media-processing/node_modules/sharp` | Lanczos3 downscaling, EXIF stripping, WebP image encoding (`480w`, `768w`, `1280w`, `1920w`), brand logo resizing (`400×400`, `800×800`) |
| **FFmpeg** (`@ffmpeg-installer/win32-x64`) | `N-92722-gf22fcd4483` (`libx264`, `libwebp` enabled) | Official npm binary package (`@ffmpeg-installer/win32-x64`) | `tools/media-processing/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe` | H.264 MP4 encoding (`yuv420p`, `high@L4.1`, `-movflags +faststart`), audio removal (`-an`), continuous hero segment trimming, WebP poster frame extraction |
| **FFprobe** (`ffprobe-static`) | `4.0.2` | Official npm binary package (`ffprobe-static`) | `tools/media-processing/node_modules/ffprobe-static/bin/win32/x64/ffprobe.exe` | Probing stream codecs, pixel formats, resolutions, durations, frame rates, bitrates, audio stream absence/presence |
| **PowerShell `Get-FileHash`** | Built-in Windows | Windows OS | Built-in | Recording SHA-256 integrity hashes of all 20 original source files before optimization |
| **Google Chrome + DevTools** | Local Chrome | Browser Playback Verification | `127.0.0.1:9222` | Live browser playback, `<video>` decode (`readyState`, `videoWidth`, `videoHeight`, `error`), and visual poster/image verification |

---

## 2. Original Source Asset Integrity Check (Pre-Processing SHA-256 Hashes)

All 20 source files inside [`source-assets/`](file:///C:/Users/Home/Desktop/the-hype-co/source-assets) remain **100% unmodified**:

- `image.webp` (`25,486` B) — `8ACBF8804819E4149E2056D684720F58D2EA93B4ED55106A63F3CBE91191E170`
- `pexels-photo-14395559.jpg` (`3,650,487` B) — `FBEEFA6E01DCC7C47EE81D5F22EBAAF339C217A8E691DA3D9FFA76A99EAB2640`
- `pexels-photo-14471096.jpg` (`5,226,044` B) — `3F4B9977AEE396FDEFC7C8A88865C9DF3CF9896F95D4996CA6B52D10ACF5620A`
- `pexels-photo-22669860.jpg` (`1,752,347` B) — `179BDAEA7E1D8397D7093614F85FA09F3B0A6ED6D1F7A801E7FCC86CF0C5B132`
- `pexels-photo-35743103.jpg` (`3,549,982` B) — `5A9E5297CFF5987C24B2DE8FC7C069971D393E3286ABA5A7BBB0C200F5637F50`
- `pexels-photo-36950379.jpg` (`2,345,166` B) — `9D848CA5DA8C272B012A84FC6C3FBF20888D754083D53ADA37FCE91962FAD2D6`
- `mixkit-4026-dj-stage.mp4` (`4,032,697` B) — `488F8818BF509194AC4FC1AE44CF34CDD0FBB23A856B8F7B30E6AB1FE109BDAA`
- `mixkit-4139-festival-hyperlapse.mp4` (`3,600,591` B) — `C91F32CD2E37DD47F29E7E83E1C1471A69E0A0D62E833CE675330E4D59288AC6`
- `mixkit-4185-festival-audience.mp4` (`2,362,795` B) — `D44DE1F60AA441E25E219E7E56C7B62A53A96F1C39CC07234EB613ACC565D2F1`
- `mixkit-4187-dj-led-stage.mp4` (`4,005,099` B) — `47EA7200EC6640B7B5441945B43760F31166237B2283AD38B4D8D1551BB2D42B`
- `mixkit-4269-concert-audience.mp4` (`2,623,785` B) — `9A66BE41F5E7C7A038544CB611DFAFDD7758BCB671B4F8D50BEBB23BDCE713DE`
- `mixkit-5227-gala-party.mp4` (`4,953,003` B) — `E9A801C3396CA5BF9241F00F0630B255E65D2063072D6CA801606C2143E4D1CF`
- `pexels-video-29277601-wedding-gold.mp4` (`34,271,360` B) — `30E45B2378A19B9E011110267364E73570FA5C0A3694CAF3D9B699B8AAECF1F2`
- `pexels-video-34636825-concert-confetti.mp4` (`56,465,245` B) — `3C023C0CF5844166BED640C12C2EFCE0A8BBFDC07ECC2D4EBEA22F979AE3A78A`
- `pexels-video-34975090-ornate-venue.mp4` (`51,412,347` B) — `38284CE605009EEEE22F801BD8166F8776109B886B05C120B4A8557EECFD315B`
- `pexels-video-35323943-cultural-night.mp4` (`11,585,823` B) — `994DA9233AF538C300359DD58CEF8409E63DFB73F042684179A429382B252841`
- `pexels-video-3941285-overhead-concert.mp4` (`62,097,603` B) — `B739C324D70E00555A4D9CDA98FB2E809F69D67143FF1634C97A66BC7A77CF80`
- `pexels-video-4317192-illuminated-stage.mp4` (`13,426,158` B) — `CDB0F408B58BEA8AACA47F33F6E1EA9941703F0657C4376BBE96E3AF2FF66DB7`
- `pixabay-video-197621.mp4` (`75,720,878` B) — `896157D52D7A967F6E11A44688CA97B734C83673C30DCCC666EE47011FCBF812`
- `pixabay-video-236095.mp4` (`60,794,551` B) — `673ADAC84E4A15628BA8DF16E2370C0B0543E770B49B839E711244B1303C72C1`
