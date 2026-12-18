<div align="center">

<img src="assets/logo.png" alt="Egle logo" width="110" />

# Egle

**Your music, your player and your Rockbox DAP, all in one light app for Windows. Free to download! 💜**

[![Download](https://img.shields.io/badge/⬇%20Download-Get%20the%20app-7C3AED?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/EgleAudioSuite/egle/releases/download/v4.0.0/Egle_v4.0.0.zip) [![Latest Release](https://img.shields.io/badge/Latest-v4.0.0-0EA5E9?style=for-the-badge&logo=git&logoColor=white)](https://github.com/EgleAudioSuite/egle/releases/latest) [![Platform](https://img.shields.io/badge/Windows-10%20%7C%2011-0078D6?style=for-the-badge&logo=windows&logoColor=white)](#%EF%B8%8F-system-requirements) [![Support on Patreon](https://img.shields.io/badge/Support-Patreon-FF424D?style=for-the-badge&logo=patreon&logoColor=white)](https://www.patreon.com/cw/egleMusic) [![Downloads](https://img.shields.io/github/downloads/EgleAudioSuite/egle/total?style=for-the-badge&logo=github&logoColor=white&label=Downloads&color=8B5CF6)](https://github.com/EgleAudioSuite/egle/releases)

[**⬇️ Download**](#%EF%B8%8F-download) · [**🆕 New in 4.0**](#-new-in-40) · [**✨ Features**](#-features) · [**📖 All the features**](docs/features.md) · [**📚 Guides**](#-guides) · [**💜 Support**](#-support)

<br>

<img src="assets/hero-v4.webp" alt="Egle 4.0 with Rockbox Studio" width="100%">

<br>
<br>

<a href="https://github.com/EgleAudioSuite/egle/releases/download/v4.0.0/Egle_v4.0.0.zip"><img src="assets/ui/download.webp" alt="Download Egle 4.0 for Windows 10 and 11, installer or portable, free" width="440"></a>

</div>

<br>

<img src="assets/highlights.webp" alt="One app instead of five: tags, playback, your library, your DAP and your Rockbox themes, all in the same window. Light and native: built with Rust and Tauri, so no Electron, no background services and no telemetry. Yours, offline: everything runs on your PC, and the online lookups sit behind one switch you can turn off." width="100%">

---

## 🆕 New in 4.0

The biggest update so far, and it's all about the little player in your pocket...

<img src="assets/ui/new-in-4.webp" alt="New in 4.0: Rockbox Studio, your own themes, menus your way, records CDs and tapes, a serious FLAC checker, a friendlier Library" width="100%">

<details>
<summary><b>Tell me more</b></summary>

- 🎼 **Say hi to Rockbox Studio!** A whole new tool to look after your Rockbox player from your PC, whatever its brand and screen. Egle emulates Rockbox right on your PC, so every theme looks exactly like it will on the player. And the best part? It's free on every tier 🎉
- 🎨 **Make your own theme, no code needed**: start from an album cover, your Egle palette or a blank page, then move, resize and layer everything with the mouse!
- 📂 **Your player's menus, your way**: rebuild the Database menu the way you actually browse, pick one of seven ready menus, reorder the main menu and back up your settings.
- 📀 **Records, CDs and cassettes in full screen**: your album as a vinyl, a CD or a cassette that turns while the music plays.
- 🔬 **The FLAC checker got serious**: it reads the whole track, gives you a zoomable spectrogram you can click to listen from, and catches those "fake hi-res" files upsampled from CD quality.
- 📚 **A friendlier Library**: genre mosaics, one slider for every size, covers that stay sharp on scaled screens, and a quick swap when a cover is small or just wrong. Oh, and the space bar now plays and pauses from anywhere.

</details>

Want every little detail? Here are the [release notes](https://github.com/EgleAudioSuite/egle/releases/tag/v4.0.0).

---

## ✨ Features

### 🎼 Rockbox Studio

Your DAP, your themes, your Rockbox! Egle emulates Rockbox right on your PC, so you see every theme exactly like the player will show it. Build your own on a canvas with the mouse, rebuild the menus and back up your settings, and it's all free on every tier 🎉

**[More about Rockbox Studio](docs/rockbox-studio.md)** · **[Make your own theme](docs/rockbox-theme-guide.md)**

<img src="assets/shots/rockbox-studio.webp" alt="Rockbox Studio with themes, theme creator, EQ presets and menus" width="100%">

### 💿 Picture Flow

Your albums on a 3D shelf, as vinyl records, CDs or cassettes that come out of their box and spin while the song plays. Pick a look for each artist, genre or decade, or draw your own artwork!

**[More about Picture Flow](docs/picture-flow.md)** · **[Draw your own mods](docs/picture-flow-mods.md)**

<img src="assets/shots/pictureflow-full.webp" alt="Picture Flow in full screen with the mini player" width="100%">

### 🔊 Bit perfect player and library

A bit perfect player for FLAC, ALAC, WAV, AIFF, MP3, AAC and Vorbis: gapless, and no clicks between tracks. Around it, a library with albums, artists, genres, playlists, smart playlists you just type in plain words, a duplicate finder and your listening stats.

**[More about the player and the library](docs/player-and-library.md)**

<img src="assets/shots/library-album.webp" alt="Album page with track list and a Popularity column" width="100%">

### 💿 DAP Manager and EQ Converter

Copy your library to your player with the same folders, keep covers and tags in sync, and take music off it safely. Plus the EQ Converter turns AutoEQ headphone profiles into Rockbox presets and sends them straight to the player.

**More about the [DAP Manager](docs/dap-manager.md) and the [EQ Converter](docs/eq-converter.md)**

<p align="center">
  <img src="assets/shots/card-dap.webp" alt="DAP manager with the connected Rockbox player" width="49%">
  <img src="assets/shots/card-eq.webp" alt="AutoEQ to Rockbox parametric EQ converter" width="49%">
</p>

### 📈 FLAC Authenticity Checker

Is that FLAC the real thing? Egle reads the whole track and tells you if it's really lossless, came from an MP3 or is just CD quality dressed up as hi-res. Click the spectrogram to listen from that point.

**[More about the FLAC checker](docs/flac-checker.md)**

<img src="assets/shots/flac.webp" alt="FLAC authenticity checker with verdict and spectrogram" width="100%">

### 🌐 And it fills in what your files never had

Artist photos, biographies, missing covers, lyrics and how popular each track is, filled in for you. All behind one switch, so you can go fully offline whenever you want.

**[More about the online lookups](docs/online-lookups.md)**

<p align="center">
  <img src="assets/shots/card-online-artists.webp" alt="Artists page with photos found online" width="49%">
  <img src="assets/shots/card-player-vinyl.webp" alt="Now Playing with the album as a vinyl record" width="49%">
</p>

### 🧹 Massive Tag Editor

Clean up thousands of files at once: pick your fixes, check the live preview before anything gets written, and undo if you change your mind. It can even recognize a song from the audio itself and fill in the official details!

**[More about the Massive Tag Editor](docs/tag-editors.md)**

<img src="assets/shots/masstag.webp" alt="Mass tag editor organizing a music library" width="100%">

<div align="center">

**[📖 Want all the details? Here's every feature, tool by tool](docs/features.md)**

</div>

<details>
<summary><b>📸 More screenshots</b></summary>

<p align="center">
  <img src="assets/shots/card-rockbox-canvas.webp" alt="Rockbox theme canvas" width="49%">
  <img src="assets/shots/card-rockbox-themes.webp" alt="Installed Rockbox themes" width="49%">
</p>
<p align="center">
  <img src="assets/shots/card-rockbox-aurora.webp" alt="A theme that changes with the hour" width="49%">
  <img src="assets/shots/card-rockbox-theme-check.webp" alt="Theme details with the readability check" width="49%">
</p>
<p align="center">
  <img src="assets/shots/card-rockbox-menus.webp" alt="Database menu editor" width="49%">
  <img src="assets/shots/card-rockbox-settings.webp" alt="Settings snapshots" width="49%">
</p>
<p align="center">
  <img src="assets/shots/card-rockbox-controls.webp" alt="Controls editor" width="49%">
  <img src="assets/shots/card-library-grid.webp" alt="Music library album grid" width="49%">
</p>
<p align="center">
  <img src="assets/shots/card-library-genres.webp" alt="Genres as a mosaic of covers" width="49%">
  <img src="assets/shots/card-player-cassette.webp" alt="Now Playing with a cassette" width="49%">
</p>
<p align="center">
  <img src="assets/shots/card-pictureflow-3d.webp" alt="3D shelf of records, CDs and cassettes" width="49%">
  <img src="assets/shots/card-pictureflow-views.webp" alt="Rules per album, artist, genre or era" width="49%">
</p>
<p align="center">
  <img src="assets/shots/card-pictureflow-mods.webp" alt="Graphic mods" width="49%">
  <img src="assets/shots/card-online-artist.webp" alt="Artist page with biography" width="49%">
</p>
<p align="center">
  <img src="assets/shots/card-online-cover.webp" alt="Swap a cover for one found online" width="49%">
  <img src="assets/shots/card-smart-playlists.webp" alt="Smart Playlists from plain language" width="49%">
</p>

</details>

---

## 📚 Guides

Want to make something of your own? These two guides walk you through it, step by step.

<div align="center">

[<img src="assets/shots/card-rockbox-aurora.webp" alt="How to make your own Rockbox theme" width="49%">](docs/rockbox-theme-guide.md) [<img src="assets/shots/card-pictureflow-mods-standard.webp" alt="Picture Flow mods: the seventeen parts you can redraw" width="49%">](docs/picture-flow-mods.md)

</div>

- **[🎼 How to make your own Rockbox theme](docs/rockbox-theme-guide.md)**: build a theme on the canvas with the mouse, no code needed, starting from two free themes, Vinyl and Aurora.
- **[🎨 Picture Flow mods](docs/picture-flow-mods.md)**: draw your own records, CDs and tapes, starting from the standard artwork.

---

## 🔁 How Egle compares

Coming from another music app? Here's the short version: those tools each do one piece of the job, Egle does all of it in one app, with a clean modern look, and for free.

- 🏷️ **Mp3tag or TagScanner:** the same batch editing, plus a live preview, undo, ready to use recipes and songs recognized from the audio itself.
- 📚 **MusicBee or MediaMonkey:** library, tags, bit perfect playback and DAP sync, in a way lighter app.
- 🔊 **foobar2000:** the same bit perfect playback, with a bulk tag editor, a cover art manager and a FLAC checker built in.
- 📈 **Spek or a lossless checker:** the same spectrogram, plus a verdict that reads it for you and the checks those tools leave out.
- 🎯 **MusicBrainz Picard:** the same AcoustID matching, as one step of a wider cleanup, shown file by file before anything is written.
- 🎧 **A Rockbox or iPod setup:** your library mirrored onto the player, and its themes, menus and settings looked after from the PC.
- 🎨 **A Rockbox theme made by hand:** the screens drawn as the firmware would, and every mistake shown with its line and column.
- 🛠️ **Rockbox Utility:** it puts Rockbox on the player, Egle does everything after that. Use both.

**[Every comparison in full](docs/compare.md)**

One app instead of five, easy on the eyes, and free to download and use. Windows only for now.

---

## ⬇️ Download

You can download Egle directly, no account needed.

- **📦 [Download Egle_v4.0.0.zip](https://github.com/EgleAudioSuite/egle/releases/download/v4.0.0/Egle_v4.0.0.zip)**: the latest Windows build, straight from GitHub. Start here. Older versions are on the [Releases](https://github.com/EgleAudioSuite/egle/releases) page.
- **💜 [Egle on Patreon](https://www.patreon.com/cw/egleMusic)**: the same app, and the place to support the project. Becoming a supporter unlocks higher limits and a few extra features (bigger libraries, more profiles, color palettes, Picture Flow rules and mods, track identification, backup).

### Installer or portable, your choice

The zip isn't just a loose `.exe`. Inside you get both ways to run Egle, so pick the one you like:

- **Installer**: run the setup and Egle installs like a normal Windows app, with a Start menu shortcut and an uninstaller.
- **Portable**: just unzip and launch the `.exe`. Nothing gets installed and nothing is written to the system. It keeps its settings in a file right next to the `.exe`, so it works great from a USB stick.

> Egle is closed source freeware. This repository only holds the documentation and the release builds, the source code stays private. See [LICENSE](https://github.com/EgleAudioSuite/egle/blob/main/LICENSE).

---

## 🎧 Supported formats

| Format | Tags | Playback | Lossless |
|--------|:----:|:--------:|:--------:|
| FLAC | ✅ | ✅ | ✅ |
| MP3 | ✅ | ✅ | ❌ |
| M4A / MP4 (AAC / ALAC) | ✅ | ✅ | ALAC ✅ |
| AAC | ✅ | ✅ | ❌ |
| OGG Vorbis | ✅ | ✅ | ❌ |
| Opus | ✅ | ❌ | ❌ |
| WAV (PCM and ADPCM) | ✅ | ✅ | PCM ✅ |
| AIFF | ✅ | ✅ | ✅ |

Opus is the one gap: the library, the tag editors and the DAP Manager handle those files just fine, but the player can't decode them.

---

## 🖥️ System requirements

- Windows 10 or 11 (64 bit)
- WebView2 runtime (already there on Windows 11, and the setup installs it on Windows 10)
- about 50 MB of free disk space

No .NET, no Java, no Python, no background services.

---

## 💜 Support

Egle is made by one person, and it runs on Patreon support. If it saves you time with your music, becoming a [supporter](https://www.patreon.com/cw/egleMusic) helps a lot: it funds new features and keeps the app free for everyone. Thank you! 💜

---

<div align="center">

If Egle is useful to you, a ⭐ on this page helps other people find it!

Made with 💜 by one person, for people who still care about their music files.

</div>
