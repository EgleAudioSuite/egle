<div align="center">

<img src="../assets/logo.png" alt="Egle logo" width="80" />

# 🏷️ Tag editors

Clean up thousands of files at once: pick your fixes, check the live preview before anything is written, and undo if you change your mind. It can even recognize a song from the audio itself and fill in the official details! And when you just want to fix a few tracks by hand, lyrics included, there's a tag editor for that too.

</div>

---

## 🧹 Massive Tag Editor: clean up your whole library

**Pick your fixes, check the preview, and run them on thousands of files.**

<p align="center"><img src="../assets/shots/masstag.webp" alt="Mass tag editor organizing a music library" width="100%"></p>

You build a list of operations and run it on a folder or a set of files. You get a live preview of every change before anything is written to disk, plus an Undo that keeps it all in memory:

- Fix MP3 / FLAC / M4A tags automatically, in bulk: clean up whitespace, hidden BOM and zero width characters, fix capitalization (Title / UPPER / lower / Sentence case).
- **Identify tracks from the audio itself.** Egle listens to the file, matches its acoustic fingerprint against AcoustID and fills in the official MusicBrainz title, artist, album, year and track number. It works on files with no tags at all and on files whose tags are just wrong, because it never trusts what's already written. By default it only fills the fields that are empty, so it can't mess up a library you've already curated, and a ready to use **Auto Tagging** recipe is waiting for you in the recipes menu.
- Remove the "explicit" tag automatically, and drop any nonstandard junk tags (MusicBrainz, iTunes, foobar2000 leftovers). The recommended ones are already selected for you.
- Find and replace with plain text or regex across title, artist, album, genre and more.
- Normalize genres and values: merge spelling variants (like `Hip-Hop` vs `Hip Hop`) into one value, with automatic clustering of the variants and manual targeting when you want it (for example map `Rap` to `Hip-Hop`).
- Normalize artist separators, dedupe featured artists, renumber tracks per disc, sync ARTIST and ALBUMARTIST.
- Calculate ReplayGain for volume normalization: Egle measures the loudness of each track and album with the ITU-R BS.1770 standard (the same one foobar2000 uses) and writes the standard ReplayGain tags, so your whole library plays at an even volume. Track, album or both, with a reference loudness setting and an option to skip files that already have the tags.
- Apply cover art to many files at once, with Lanczos resize and JPEG quality control.
- Optional `.bak` backups, so you can still recover your files in a later session.

---

## 🏷️ Universal Tag Editor

**A few tracks to fix by hand? Open them here.**

Edit tags and lyrics (synced LRC included) on any supported format, all in one place. Vorbis Comments, ID3v2 and MP4 atoms are all handled the same way.

Files that carry two sets of tags, like many WAV and AIFF files, are read and written in full, and when a format has nowhere to put a field, Egle tells you instead of quietly dropping it. What you save shows up in the library right away, no scan needed.

---

<div align="center">

**[📖 All the features](features.md)** · **[⬇️ Download Egle](../README.md#%EF%B8%8F-download)**

</div>
