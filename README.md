<div align="center">

<img src="assets/logo.png" alt="Egle logo" width="120" />

# Egle: Music Library Manager, HiFi Player & Mass Tag Editor for Windows

**All-in-one music suite for Windows: batch tag editor with audio fingerprint recognition, bit-perfect HiFi player, a 3D shelf with vinyl records, CDs and cassettes, FLAC authenticity checker, cover-art manager, a Rockbox theme designer and settings manager and an AutoEQ to Rockbox converter, all in a single 15 MB native app.**

[![Download](https://img.shields.io/badge/⬇%20Download-Get%20the%20app-7C3AED?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/EgleAudioSuite/egle/releases/latest)
[![Latest Release](https://img.shields.io/badge/Latest-v4.0.0-0EA5E9?style=for-the-badge)](https://github.com/EgleAudioSuite/egle/releases/latest)
[![Platform](https://img.shields.io/badge/Windows-10%20%7C%2011-0078D6?style=for-the-badge&logo=windows&logoColor=white)](#%EF%B8%8F-system-requirements)
[![Support on Patreon](https://img.shields.io/badge/Support-Patreon-FF424D?style=for-the-badge&logo=patreon&logoColor=white)](https://www.patreon.com/cw/egleMusic)

[**⬇️ Download**](#%EF%B8%8F-download) · [**✨ Features**](#-features) · [**🎧 Supported formats**](#-supported-formats) · [**💜 Support on Patreon**](https://www.patreon.com/cw/egleMusic)

</div>

---

## What is Egle?

**Egle** is a fast, native Windows desktop app to organize, clean, tag and play your music library. It puts together seven tools that usually need five different programs:

- a **mass tag editor** that can auto-fix MP3 and FLAC tags, recognize a song from the audio itself and fill in the official details, remove the "explicit" tag for you, tidy up genres and artist separators, renumber tracks, calculate ReplayGain for even volume and clear junk metadata across thousands of files at once;
- a **bit-perfect HiFi music player** with ReplayGain, gapless album playback and a transparent resampler that handles mixed sample rates without a gap between tracks;
- a **music library manager** with albums, artists, genres, playlists, favorites, listening history, a duplicate finder, smart playlists from plain-language queries and a 3D cover-flow view where your albums can look like vinyl records, CDs or cassettes;
- a **FLAC authenticity checker** that reads the whole track and tells you if a FLAC is really lossless, came from an MP3 or is hi-res upsampled from CD quality;
- a **cover-art / DAP manager** to embed, resize and clean artwork across formats, sync albums to a Rockbox player at any folder depth, and compare tags and quality between PC and device;
- a **Rockbox theme designer and settings manager** for any DAP running Rockbox, whatever its brand and screen: see every theme the way the player draws it, build any theme you like on a canvas, make one from an album cover in three clicks, apply it from the PC, rebuild the Database and main menus the way you browse, back up and restore the player settings, move them to a second player, and check the device for missing files;
- an **AutoEQ to Rockbox EQ converter** for your DAP.

It can also fill in what your files never had: artist photos and biographies, album covers, lyrics and worldwide play counts, fetched from the web and all sitting behind a single switch you can turn off.

It is built with Rust and Tauri, so it is a single light `.exe` (around 15 MB). No Electron bloat, no background services, no telemetry.

> 📥 You can download Egle directly. Grab the latest Windows build from the [**Releases**](https://github.com/EgleAudioSuite/egle/releases/latest) tab. If you want to support the project, there is also [Patreon](https://www.patreon.com/cw/egleMusic).

---

## 📸 Screenshots

<div align="center">

| Music Library | Genres, as a mosaic of your covers |
|:---:|:---:|
| ![Music library manager for Windows with album grid and player bar](assets/screenshot-library.jpg) | ![Genres page showing each genre as a mosaic of its album covers](assets/screenshot-genres.jpg) |

| Now Playing, with the album as a cassette | Picture Flow: vinyl, CDs and cassettes in 3D |
|:---:|:---:|
| ![Full screen now playing view with the album shown as a cassette next to its tags](assets/screenshot-nowplaying.jpg) | ![3D cover flow showing albums as vinyl records, CDs and cassettes](assets/screenshot-pictureflow.jpg) |

| Manage views: a look per album, artist, genre or era | Graphic mods: replace the artwork with your own |
|:---:|:---:|
| ![Rules window assigning a vinyl, CD or cassette look per album, artist, genre or year range](assets/screenshot-skins.jpg) | ![Picture Flow mod panel replacing record, jewel case and cassette artwork with custom PNG files](assets/screenshot-mods.jpg) |

| Artists, with photos found online | Artist page with biography and details |
|:---:|:---:|
| ![Artists page showing artist photos fetched online instead of album covers](assets/screenshot-artists.jpg) | ![Artist page with online biography, country, active years and genres](assets/screenshot-artist.jpg) |

| Massive Tag Editor: easy tool to organize your library | Smart Playlists (plain-language, offline) |
|:---:|:---:|
| ![Mass tag editor to organize your music library](assets/screenshot-masstag.jpg) | ![Smart playlist generator from a plain-language query, offline](assets/screenshot-smartplaylist.jpg) |

| DAP Manager (iPod / Rockbox / MP3 player sync) | FLAC Authenticity Checker |
|:---:|:---:|
| ![DAP manager with the connected Rockbox player at the top and the albums on PC and player](assets/screenshot-dap.jpg) | ![FLAC authenticity checker with verdict, spectrogram and whole track spectrum](assets/screenshot-flac.jpg) |

| Rockbox Studio: build any theme on a canvas, for any screen |
|:---:|
| ![Rockbox theme editor canvas with layers and inspector, editing a vinyl record theme for a Rockbox player](assets/screenshot-rockbox-canvas.jpg) |

| Rockbox Studio: every theme drawn the way the player draws it | A theme that changes with the time of day |
|:---:|:---:|
| ![Rockbox theme manager showing every installed theme as the player draws it](assets/screenshot-rockbox-themes.jpg) | ![Rockbox theme canvas with images that change with the hour of the day](assets/screenshot-rockbox-aurora.jpg) |

| Menus: your own Database menu | Settings: snapshots of the player, compared and restored |
|:---:|:---:|
| ![Editor for the Rockbox Database menu with custom entries and line formats](assets/screenshot-rockbox-menus.jpg) | ![Rockbox settings backup with snapshots you can compare and restore](assets/screenshot-rockbox-settings.jpg) |

| Controls: quick screen, hotkeys and shortcuts | AutoEQ to Rockbox EQ Converter |
|:---:|:---:|
| ![Rockbox quick screen, hotkeys and shortcuts editor around a drawing of the player screen](assets/screenshot-rockbox-controls.jpg) | ![AutoEQ to Rockbox parametric EQ converter with a response curve on every preset](assets/screenshot-eq.jpg) |

</div>

---

## ✨ Features

### 🧹 Massive Tag Editor: clean up your whole library

This is the tool most people open Egle for. You build a list of operations and run it on a folder or a set of files. You get a live diff preview before anything is written to disk, plus an in-memory Undo:

- Auto-fix MP3 / FLAC / M4A tags in bulk: clean whitespace, hidden BOM and zero-width characters, fix capitalization (Title / UPPER / lower / Sentence case).
- **Identify tracks from the audio itself.** Egle listens to the file, matches its acoustic fingerprint against AcoustID and fills in the official MusicBrainz title, artist, album, year and track number. It works on files with no tags at all and on files whose tags are simply wrong, because it never trusts what is already written. By default it only fills fields that are empty, so it cannot damage a library you already curated, and a ready-made **Auto Tagging** recipe is waiting in the recipes menu.
- Remove the "explicit" tag automatically, and drop any non-standard junk tags (MusicBrainz, iTunes, foobar2000 leftovers). The recommended ones are pre-selected for you.
- Find and replace with plain text or regex across title, artist, album, genre and more.
- Normalize genres and values: merge spelling variants (like `Hip-Hop` vs `Hip Hop`) into one value, with automatic clustering of the variants and manual targeting when you want it (for example map `Rap` to `Hip-Hop`).
- Normalize artist separators, dedupe featured artists, renumber tracks per disc, sync ARTIST and ALBUMARTIST.
- Calculate ReplayGain for volume normalization: Egle measures the loudness of each track and album with the ITU-R BS.1770 standard (the same one foobar2000 uses) and writes the standard ReplayGain tags, so your whole library plays at an even volume. Track, album or both, with a reference loudness setting and an option to skip files that already have the tags.
- Apply cover art to many files at once, with Lanczos resize and JPEG quality control.
- Optional `.bak` backups for cross-session recovery.

### 🔊 Bit-Perfect HiFi Player

Lossless (FLAC / ALAC / WAV / AIFF) and lossy (MP3 / AAC / Vorbis) playback, powered by Symphonia and CPAL. The output stream opens at the format your DAC is set to in the Windows sound panel and stays there, so nothing is closed and reopened between tracks: files at another sample rate go through a transparent resampler instead. Gapless album playback and optional crossfade, ReplayGain (off / track / album), Windows media-key and SMTC integration, and a real Bit-Perfect badge that only lights up when there is no resampling in the chain. Pause, seek, volume changes and the end of a track are free of clicks, and surround files fold down to stereo with the voices kept. A full-screen Now Playing view shows the cover, controls and large lyrics that scroll line by line, and for supporters it can show the album as a vinyl, a CD or a cassette, the same way the Picture Flow does.

One exception worth stating plainly: `.opus` files are indexed, tagged and copied to your player like any other format, but they do not play. Symphonia has no Opus decoder, so Egle tells you that instead of failing with a codec error.

### 🎼 Music Library Manager

An indexed database of your whole collection: albums, artists, tracks, genres, playlists, favorites, listening history and statistics. Flexible folder-layout scanning (Auto, Artist-Album, or a custom token template), instant search (`Ctrl+K`), and the 3D Picture Flow cover view described below.

Every track list lets you pick which columns to show and in what order, and the choice applies at once across the whole Library. Two of them are worth knowing about: **Plays**, how many times you played a track in Egle, and **Listens**, how many times it has been played worldwide. Both can sort the list, and columns can be resized by dragging.

The **Genres** page shows each genre as a mosaic of its covers, with its albums, tracks and length and a play button, or as a compact list. One slider in Settings makes the album, artist, genre and playlist pages bigger or smaller.

The **Statistics** page opens with your listening time for the period in large type, next to how it compares with the period before, your streak and your totals, a real podium for your top artists, and a card for your most played song.

There is also a built-in **duplicate finder**: it spots songs that appear more than once in your library (same artist and title, similar length), even when the copies are in different formats or quality, like the same track ripped to both FLAC and MP3. It marks the best copy of each group and lets you send the worse ones to the Recycle Bin in a couple of clicks, so cleaning up gigabytes of doubled music takes minutes, and nothing is ever deleted for good.

### 💿 Picture Flow: your albums as records, CDs and tapes

Picture Flow is the 3D cover view of your library, and it does not have to show flat covers. You choose in two steps, first the container and then the model: **eight entries covering twenty-four combinations**. An album can be a vinyl record on its own or inside its sleeve (black, colored or picture disc), a CD in a jewel case, or a cassette lying down or standing up, in its box or out of it, in one of three shells.

When the album on screen is the one playing, the object comes out of its box. The record slides out of the sleeve and turns, the disc slides out of the jewel case, and the cassette tape really winds from one reel to the other as the song goes on.

A **Manage views** window sets the look with rules instead of one album at a time: pick a look for a single album, an artist, a genre or a range of years, so your seventies records can be vinyl while the nineties are CDs, and albums you add later follow the same rule.

### 🎨 Graphic mods: draw your own records and tapes

If you do not like the artwork Egle draws, you can replace it. A **mod** swaps any of **seventeen parts** (the record, the sleeve, the jewel case, the disc, the cassette shell, the tape, the hubs, the box and their sides) for a PNG or WebP of yours, a straight photo of a real tape included. Every part ships with the drawing Egle uses for it, so you open the file, paint over it and save: you never start from a blank canvas and you never have to guess a file name. Egle copies and renames your file for you, and tells you if the proportions, the transparency or the size look wrong.

Mods live in named folders, so you can keep several, switch between them from a menu, mix them object by object, or share one by sending the folder. Full reference, with the standard artwork downloadable from it: [how to make a Picture Flow mod](docs/picture-flow-mods.md).

Picture Flow rules and mods are Supporter features. Picking the default look is free.

### 🌐 Online lookups, behind one switch

Music collected over the years is usually missing something. Egle can fill in the gaps:

- **Artist photos and biographies.** When a file has no artist picture in its tags, Egle finds one online, so your Artists page shows faces instead of album covers. Names shared by several artists are sorted out by matching your own albums instead of taking the most popular result. Click the photo and you get a biography in your own language, plus type, country, active years and genres. If a photo is still wrong you can pick another from everything found, and your choice is saved and used everywhere.
- **Missing album covers.** Albums with no picture in the files and no folder image no longer sit as grey placeholders. Supporters also get a **Save cover** button that writes the cover into every track at full resolution and saves a `folder.jpg`, so it shows up on a DAP and in any other player too.
- **Lyrics.** When a song has no lyrics in its tags and no `.lrc` file next to it, Egle looks them up online, synced ones included so they scroll in time. You choose the order it searches, and a small row of buttons in the Now Playing view shows where the current lyrics come from and lets you switch source for that song.
- **Worldwide play counts**, as a column in any track list and next to an artist.
- **Discover similar.** A panel that opens from any artist, album or song and shows you music like what you are already playing, telling you what you already own and what you do not. Every suggestion can be explored further in one click, so you can keep wandering from one thing to the next. Smart Playlists learned the same trick, with an *Include similar artists* chip.

All of it lives in **Settings, under Library**, behind a single master switch, and every lookup has its own switch plus a plain line saying what it fetches and from which service. Turn the master off and Egle works entirely offline, the way it always did. Artist photos, biographies, covers, lyrics and play counts are free on every tier; Discover similar and saving a cover into your files are Supporter features. A few lookups use your own free Last.fm or AcoustID key, which you paste once in Settings.

### 🏷️ Universal Tag Editor

Edit tags and lyrics (including synced LRC) on any supported format through one API. Vorbis Comments, ID3v2 and MP4 atoms are all handled the same way. Files that carry two sets of tags, like many WAV and AIFF files, are read and written in full, and when a format has nowhere to put a field Egle tells you instead of dropping it. What you save shows up in the library at once, with no scan.

### 📃 Playlists with custom covers

Create and manage playlists, import and export them as M3U / M3U8 / PLS, set a custom cover image, and get an automatic 2x2 cover mosaic when you do not.

### 🧠 Smart Playlists

Type what you want in plain language, like `90s r&b`, `best of Radiohead` or `most played`, and Egle builds the playlist for you. It runs fully offline, no account and no cloud: it reads your library, your favorites and your listening history right on your machine. Save the result as a normal playlist in your Library, or send it straight to a Rockbox DAP as an `.m3u8`.

It also transfers playlists between your PC and your DAP. Egle matches the same songs on both sides even when the file paths are different, writes the playlist on the device, and can copy over the songs that are missing. A `PC | DAP` switch on the Playlists page lets you list, open, create, rename and delete the playlists already on your connected player. Saving and writing to a DAP are Supporter features.

### 🎼 Rockbox Studio: theme editor and settings for your player

If your DAP runs Rockbox, Egle is the desktop companion for it, and this part is free on every tier. It is made for every Rockbox player, whatever the brand and whatever the screen: a small black and white display, a colour one, a tall touch screen. Egle reads the size, the colours and the Rockbox version of the player you plug in, and works with Rockbox 3.15, 4.0 and the daily builds.

The **Themes** tab lists every theme on the player and knows which one you are using. Install a theme from a `.zip` (drop it on the window), uninstall it, export one you already have, and **apply it from the PC**: Egle writes the settings the player picks up on its next start, and leaves a shortcut on the device so the time after that it takes one tap. It checks the contrast first and tells you if a theme would leave the screen unreadable, which on most players is a mess to get out of, and it tells you which files a theme is missing.

Every theme is shown **the way the player shows it**. Egle reads the theme's screen files with the same rules as the Rockbox firmware and draws both screens, the menu and the now playing screen, with the real Rockbox fonts, the icon strips, the status images, the bars, the cover of the track playing in Egle and the player's own language. A state panel switches between playing, paused and stopped, and drags the battery, the volume or the position, so you can see a theme in every state before you put it on. What the preview cannot draw is marked with the tag name instead of being left out, and a theme missing a font or an image falls back to the built-in screen exactly as the player does, with a line naming what is missing. The previews were checked pixel by pixel against screen dumps taken on a real player.

The **Studio** makes a theme for you. From an album cover it takes three clicks: pick the cover, pick the file, install. Four layouts are designed for each kind of screen (landscape, portrait, compact, black and white), each with a now playing screen and a menu, and the right one is chosen for your player. What comes out has the cover in a rounded frame, a band at the top with the clock, the volume, shuffle, repeat and the battery, a drawn progress bar, and text colors chosen against the photo so they stay readable. The icons, the bars and the frame are drawn by Egle at the exact size and depth of your screen, so a theme at the level of the hand crafted ones no longer needs an image editor. You can also start from Egle's own color palette, from a theme already on the player, or from nothing.

And you can **build any theme you like on a canvas**, at the size of your own screen. Start from a theme on the player, from one of the Studio's starting points or from an empty screen, and both screens are drawn live. Take anything with the mouse and move it, resize it, snap it to the edges, work in layers, group and align, undo and redo. Add new elements from a menu: a text with any field of the track, the cover, the progress and volume bars, VU meters, an image of yours, status strips, the clock, the battery, the menu box. An inspector changes fonts, colors, texts and images, and decides when each element shows (playing, paused, charging, low battery, the time of day), what it shows in each case and how it animates, frame by frame. A simulated state lets you try every case before anything reaches the player, and if you want the file itself, a Markup button opens it as text with the parser judging every keystroke. Everything the canvas writes is real Rockbox markup, checked by the same rules as the player before it is saved, and what you install is what you saw on screen. A theme already on the player can be edited on a copy, or in place with a way back to the original, renamed, or repaired by finding the fonts and images it is missing.

Want to see how far that goes? [How to make your own Rockbox theme](docs/rockbox-theme-guide.md) shows how to build your own theme on the canvas, using two complete examples, Vinyl and Aurora, with the zips to install them.

The **Menus** tab reads the Database menu of your player, a file called tagnavi.config that Rockbox keeps in a small language nobody documents, and shows it in plain words: which of the three files is in charge, every entry spelled out, the limits of the firmware, and what the player would silently drop. You can add your own entries with a small editor and a preview in the frame of your player, or make the factory menu your own: Egle copies it exactly, and then you drag the entries into a new order, switch off the ones you never use (they stay in the file and come back with one click) and rename them. The row format, how the player writes each line of a list, is built from blocks like [track number][. ][title], with a sample row that changes as you build it. Seven ready menus are one click away, shaped on your own library: Years (only the decades you actually have), Never played, Latest arrivals, Most skipped, By quality, One of these genres, and Discographies year by year. A Smart Playlist search can become a menu entry too, and under every entry Egle counts how many albums and tracks it would find. Before anything is written Egle reads the file the way the firmware does and stops the mistakes that would empty a menu or freeze the player, a few of which we only found by trying them on a real player. The factory file is never touched, and one click puts the stock menu back. The same tab arranges the player's main menu too: drag the entries into the order you want, hide the ones you never use, and pick the screen the player opens on.

**Settings** takes a snapshot of your player: either just the settings file, or the whole `.rockbox` folder. You can compare a snapshot with the player as it is now, put back only the entries you pick, and **move your settings to a second player**, where Egle works out which ones exist on the other device, which files it has to bring along and which ones cannot travel, and says so (Supporter).

**Controls** edits the quick screen around a drawing of your display, the hotkeys and the Shortcuts menu from the PC, which beats doing it with the player's own buttons. **EQ presets** lists the presets on the player with their curve, and opens any of them in the EQ Converter to tweak it and send it back.

Last, **Diagnostics** is a check-up of the device: themes missing a font or a background, backgrounds sized for another screen, leftover files no theme uses, and how much space you would get back. It also tells you which albums PictureFlow will show as a question mark and fixes them, updates Rockbox itself from a release or daily build zip without touching the bootloader, and changes the logo the player shows while it starts. The details of a theme also say what a broken screen file has wrong, with the line and the column, which the player itself never tells you.

Two tools here write to the player, and only one of them asks you to be a supporter. That is on purpose: Rockbox Studio looks after the player's own firmware, its themes and its settings, and it is free on every tier because it is the tool Egle introduces itself to the Rockbox community with. Smart Playlists copy your music onto the device, and that is the part reserved for supporters. Moving settings from one player to another is the single exception inside Rockbox Studio.

Every write to the player makes a restore point on your PC first, and nothing is written to the device without one.

### 📈 FLAC Authenticity Checker

Tells you if a FLAC is the real thing. Egle reads the whole track, four files at a time, and gives a verdict plus five checks: lossy origin (the cutoff an MP3 or AAC leaves behind), real bit depth (a 24 bit file that is really 16 bit), true hi-res (a 96 or 192 kHz file upsampled from CD quality), clipping and dynamics, with DR, loudness (LUFS) and loudness range next to them. The spectrogram works the way you know from Spek: colour schemes, dynamic range, linear or log scale, FFT size and window, drag to zoom, click to listen from that point. Under it, the spectrum of the whole track draws the loud passages as a second curve, which is where an upsampled file gives itself away. Save the picture as PNG and the results of a whole album as CSV.

### 🎚️ AutoEQ to Rockbox EQ Converter

Turn AutoEQ headphone profiles into native Rockbox `.cfg` parametric-EQ files, with biquad fitting (L-BFGS-B) and a live response graph. Batch import with sub-folder organization. Every preset shows its curve, and Send to player writes it straight into the player's EQ folder with a restore point; a preset already on the player opens back in the converter to tweak.

### 💿 Cover-Art / DAP Manager

Scan albums and embed, resize, extract or clean cover art across FLAC, MP3, M4A, OGG, WAV and AIFF. It reads any folder layout (Auto mode finds your albums at any depth, so Artist / Album collections from MusicBee, iTunes, foobar2000 or a NAS show up without any setup) and mirrors that same structure onto your DAP when it copies.

There is also an advanced scan: for the files you have on both your PC and your DAP, it compares the tags and the audio quality, shows you exactly what differs (quality, tags or just modified), and re-syncs the ones you pick in either direction, with live speed and ETA. Handy when you are getting a Rockbox DAP ready or keeping it in sync.

With a Rockbox player the DAP Manager shows the player at the top, like Rockbox Studio, and can also take music off it safely: files your PC already has are simply removed, anything else first goes to a Player trash on your PC, checked byte by byte, and Put back returns it in one click. System files like Thumbs.db, desktop.ini and .DS_Store are never copied to the player.

### Plus

Portable mode · 7 languages (EN / IT / FR / ES / DE / PT / JA) · custom color-palette editor · full backup and restore to a single `.zip` · restore points for anything written to a Rockbox player · glass UI · guided onboarding tour.

---

## How Egle compares

A lot of people land on Egle coming from another music app, so here is where it fits. The whole point of Egle is simple: those tools each do one piece of the job, while Egle does all of it inside one app, with a clean modern look, and for free.

- **From Mp3tag or TagScanner:** the same batch tag editing you already know, plus a live preview of every change, an undo history and ready-made cleanup recipes. Egle also recognizes a song from the audio itself and writes the official details, which is the case those tools leave you to solve by hand. And it does not stop at tags: it plays your music, manages your cover art and syncs your library to a DAP, all in the same window.
- **From MusicBee or MediaMonkey:** Egle is far lighter (one 15 MB app, installing is optional) and nicer to look at, and it still covers the full job: library, tagging, bit-perfect playback and DAP sync, without the clutter. Artist photos, biographies and missing covers get filled in for you instead of needing a plugin.
- **From foobar2000:** the bit-perfect playback you expect, but with a real bulk tag editor, a cover-art manager and a FLAC authenticity checker already built in, wrapped in a modern interface and with no extra components to track down.
- **From Spek or a lossless checker:** the same spectrogram you read by eye, plus a verdict that does the reading for you, the checks those tools leave out (fake 24 bit, hi-res upsampled from CD quality, clipping, DR and loudness) and a queue that takes a whole album. Click the spectrogram to hear the passage you are looking at.
- **From MusicBrainz Picard:** the same fingerprint matching against AcoustID and the same official MusicBrainz data, except here it is one operation inside a wider cleanup pass, it fills only the fields you let it touch, and it shows you the result file by file before writing anything.
- **Coming from a Rockbox or iPod setup:** Egle scans your library at any folder depth, mirrors it onto the player, syncs the cover art, builds smart playlists straight onto the device, and can compare tags and audio quality between PC and DAP to keep both sides in sync. On a Rockbox player, whatever its brand or screen, it also manages the themes, shows them the way the player draws them, lets you build any theme on a canvas, makes new ones from an album cover in three clicks, applies them without digging through the device menus, edits the Database and main menus, and backs up the player settings so you can put them back or move them to another player. The AutoEQ to Rockbox EQ converter lives in the same app.
- **From a Rockbox theme made by hand:** the theme editors people use for Rockbox are a text editor and an image editor, and the player tells you nothing when a screen file has a mistake, it just refuses it. Egle draws the screens as the firmware would, points at the error with its line and column, lets you move things with the mouse, shows every state from charging to the time of day, and writes markup that passes the same checks as the player.
- **From Rockbox Utility:** the official tool puts Rockbox on a player for the first time and downloads themes, and Egle does neither: that first install is the one step that can really break a player, so it is left to the tool that is made for it. Once Rockbox is there, Egle can update it from a release or daily build zip, checked against your player and without touching the bootloader. What Egle adds is everything after that, on the PC: a theme editor that shows the screens as the player draws them, a designer that makes a theme from an album cover, one-click apply, an editor for the Database and main menus, settings backup and transfer between players, and a device check-up. Use both.

One app instead of five, easy on the eyes, and free to download and use. Windows only for now.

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

Opus is the one gap: the library, the tag editors and the DAP manager handle those files, the player cannot decode them.

---

## ⬇️ Download

You can download Egle directly, no account needed.

- **📦 [Download from GitHub Releases](https://github.com/EgleAudioSuite/egle/releases/latest)**: the latest Windows build as a zip (`Egle_vX.Y.Z.zip`). Start here.
- **💜 [Egle on Patreon](https://www.patreon.com/cw/egleMusic)**: the same app, and the place to support development. Becoming a supporter unlocks higher limits and a few extra features (bigger libraries, more profiles, color palettes, Picture Flow rules and mods, track identification, backup).

### Installer or portable, your choice

The zip is not just a loose `.exe`. Inside you get both ways to run Egle, so pick the one you prefer:

- **Installer**: run the setup and Egle installs like a normal Windows app, with a Start menu shortcut and an uninstaller.
- **Portable**: just unzip and launch the `.exe`. Nothing gets installed and nothing is written to the system. It keeps its settings in a file right next to the executable, so it works great from a USB stick.

> Egle is closed-source freeware. This repository only holds the documentation and the release builds; the source code stays private. See [LICENSE](https://github.com/EgleAudioSuite/egle/blob/main/LICENSE).

---

## 🖥️ System requirements

- Windows 10 or 11 (64-bit)
- WebView2 runtime (already on Windows 11; the setup installs it on Windows 10)
- about 50 MB of free disk space

No .NET, no Java, no Python, no background services.

---

## 💜 Support

Egle is made by one person and it runs on Patreon support. If it saves you time with your music, becoming a [supporter](https://www.patreon.com/cw/egleMusic) helps a lot: it funds new features and keeps the app free for everyone.
