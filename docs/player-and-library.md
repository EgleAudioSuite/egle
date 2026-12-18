<div align="center">

<img src="../assets/logo.png" alt="Egle logo" width="80" />

# 🔊 Bit perfect player and library

A bit perfect player for FLAC, ALAC, WAV, AIFF, MP3, AAC and Vorbis: gapless, and no clicks between tracks. Around it, a library with albums, artists, genres, playlists, smart playlists you just type in plain words, a duplicate finder and your listening stats.

</div>

---

## 🔊 Bit perfect HiFi player

**Your music the way it was recorded, gapless and without a single click.**

<p align="center"><img src="../assets/shots/player-vinyl.webp" alt="Now Playing with the album as a spinning vinyl record" width="100%"></p>

Lossless (FLAC / ALAC / WAV / AIFF) and lossy (MP3 / AAC / Vorbis) playback, powered by Symphonia and CPAL. The output stream opens at the format your DAC is set to in the Windows sound panel and stays there, so nothing gets closed and reopened between tracks: files at another sample rate go through a transparent resampler instead.

You get gapless album playback and optional crossfade, ReplayGain (off / track / album), Windows media keys and SMTC integration, and a real **Bit-perfect** badge that only lights up when there's no resampling in the chain. Pause, seek, volume changes and the end of a track are free of clicks, and surround files fold down to stereo with the voices kept clear.

A full screen Now Playing view shows the cover, the controls and big lyrics that scroll line by line, and for supporters it can show the album as a vinyl, a CD or a cassette, just like Picture Flow does.

<p align="center">
  <img src="../assets/shots/card-player-cd.webp" alt="Now Playing with the album as a CD" width="49%">
  <img src="../assets/shots/card-player-cassette.webp" alt="Now Playing with the album as a cassette" width="49%">
</p>

> [!NOTE]
> One exception, to be upfront about it: `.opus` files are indexed, tagged and copied to your player like any other format, but they don't play. Symphonia has no Opus decoder, so Egle tells you so instead of failing with a codec error.

---

## 🎼 Music library

**Your whole collection in one place, and quick to search.**

<p align="center"><img src="../assets/shots/library-album.webp" alt="Album page with a Popularity column" width="100%"></p>

An indexed database of your whole collection: albums, artists, tracks, genres, playlists, favorites, listening history and statistics. Flexible folder layout scanning (Auto, Artist-Album, or a custom token template), instant search (`Ctrl+K`), and the 3D [Picture Flow](picture-flow.md) cover view.

Every track list lets you pick which columns to show and in what order, and your choice applies right away across the whole Library.

Two of them are worth knowing about: **Plays**, how many times you've played a track in Egle, and **Popularity**, how popular the track is on Deezer, as a score from 0 to 100 that needs no key. With a Last.fm Pro key you also get **Listens**, how many times it's been played worldwide. They can all sort the list, and you can resize columns by dragging.

<p align="center">
  <img src="../assets/shots/card-library-grid.webp" alt="Music library album grid" width="49%">
  <img src="../assets/shots/card-library-genres.webp" alt="Genres page as a mosaic of covers" width="49%">
</p>

The **Genres** page shows each genre as a mosaic of its covers, with its albums, tracks and length and a play button, or as a compact list. One slider in Settings makes the album, artist, genre and playlist pages bigger or smaller.

The **Statistics** page opens with your listening time for the period in big type, next to how it compares with the period before, your streak and your totals, a real podium for your top artists, and a card for your most played song.

---

## 🔍 Duplicate finder

**The same song twice? Egle finds it and keeps the best copy.**

There's also a built in **duplicate finder**: it spots songs that show up more than once in your library (same artist and title, similar length), even when the copies are in different formats or quality, like the same track ripped to both FLAC and MP3.

It marks the best copy of each group and lets you send the worse ones to the Recycle Bin in a couple of clicks, so cleaning up gigabytes of doubled music takes minutes, and nothing is ever deleted for good.

---

## 📃 Playlists with custom covers

**Your playlists, with a cover of their own.**

Create and manage playlists, import and export them as M3U / M3U8 / PLS, set a custom cover image, and if you don't, you get an automatic 2x2 mosaic of covers.

---

## 🧠 Smart Playlists

**Type what you want, and Egle builds the playlist.**

<p align="center"><img src="../assets/shots/smart-playlists.webp" alt="Smart playlist from a plain language query" width="100%"></p>

Type what you want in plain words, like `90s r&b`, `best of Radiohead` or `most played`, and Egle builds the playlist for you. It runs fully offline, no account and no cloud: it reads your library, your favorites and your listening history right on your PC. Save the result as a normal playlist in your Library, or send it straight to a Rockbox DAP as an `.m3u8`.

It also moves playlists between your PC and your DAP. Egle matches the same songs on both sides even when the file paths are different, writes the playlist on the device, and can copy over the songs that are missing.

A `PC | DAP` switch on the Playlists page lets you list, open, create, rename and delete the playlists already on your connected player. Saving and writing to a DAP are Supporter features.

---

<div align="center">

**[📖 All the features](features.md)** · **[⬇️ Download Egle](../README.md#%EF%B8%8F-download)**

</div>
