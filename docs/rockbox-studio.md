<div align="center">

<img src="../assets/logo.png" alt="Egle logo" width="80" />

# 🎼 Rockbox Studio: theme editor and settings for your player

Your DAP, your themes, your Rockbox! Egle emulates Rockbox right on your PC, so you see every theme exactly like the player will show it. Build your own on a canvas with the mouse, rebuild the menus and back up your settings, and it's all free on every tier 🎉

</div>

<p align="center"><img src="../assets/shots/rockbox-studio.webp" alt="Rockbox Studio" width="100%"></p>

Got a DAP running Rockbox? Then Egle is its new best friend on the PC, and this whole part is free on every tier. It's made for every Rockbox player out there, whatever the brand and whatever the screen: a tiny black and white display, a color one, a tall touch screen. Plug your player in and Egle reads its screen size, its colors and its Rockbox version, and it works with Rockbox 3.15, 4.0 and the daily builds.

---

## 🎨 Themes

**Every theme on your player, drawn exactly the way the player draws it.**

<p align="center"><img src="../assets/shots/rockbox-themes.webp" alt="Installed themes as the player draws them" width="100%"></p>

The **Themes** tab lists every theme on the player and knows which one you're using. Install a theme from a `.zip` (or just drop it on the window), uninstall it, export one you already have, and **apply it from the PC**: Egle writes the settings the player picks up the next time it starts, and leaves a shortcut on the device, so the time after that it's just one tap.

Before you switch, it checks the contrast and tells you if a theme would leave the screen unreadable (on most players that's a real pain to get out of), and it tells you which files a theme is missing. A theme's details also point out what's wrong in a broken screen file, with the line and the column, something the player itself never tells you.

And every theme is shown **the way the player shows it**. Egle reads the theme's screen files with the same rules as the Rockbox firmware and draws both screens, the menu and the now playing screen, with the real Rockbox fonts, the icon strips, the status images, the bars, the cover of the track playing in Egle and even the player's own language.

A state panel switches between playing, paused and stopped, and lets you drag the battery, the volume or the position, so you can see a theme in every state before you put it on. Anything the preview can't draw is marked with its tag name instead of being quietly left out, and a theme missing a font or an image falls back to the default screen exactly like the player does, with a line telling you what's missing. Oh, and the previews were checked pixel by pixel against screen dumps taken on a real player.

<p align="center"><img src="../assets/shots/card-rockbox-theme-check.webp" alt="Readability check" width="49%"></p>

---

## ✨ Studio: a theme from an album cover

**Three clicks, and your favorite cover is a theme on your player.**

<p align="center"><img src="../assets/shots/rockbox-maker.webp" alt="The Studio, with themes made from album covers" width="100%"></p>

The **Studio** makes a theme for you. From an album cover it's three clicks: pick the cover, pick the file, install. There are four layouts, one for each kind of screen (landscape, portrait, compact, black and white), each with a now playing screen and a menu, and Egle picks the right one for your player.

Here's what you get: the cover in a rounded frame, a band at the top with the clock, the volume, shuffle, repeat and the battery, a drawn progress bar, and text colors picked against the photo so they stay readable. Icons, bars and frame are drawn by Egle at the exact size and color depth of your screen, so you don't need an image editor anymore to get a theme as good as the handmade ones.

Not in the mood for a cover? You can also start from Egle's own color palette, from a theme already on the player, or from scratch.

---

## 🖌️ The canvas: build any theme you like

**Your own theme, built with the mouse. No code needed.**

<p align="center"><img src="../assets/shots/rockbox-canvas.webp" alt="Theme canvas" width="100%"></p>

Want total freedom? **Build any theme you like on a canvas**, at the size of your own screen. Start from a theme on the player, from one of the Studio's starting points or from an empty screen, and both screens are drawn live as you go. Grab anything with the mouse and move it, resize it, snap it to the edges, work in layers, group and align, undo and redo.

Add new elements from a menu: a text with any field of the track, the cover, the progress and volume bars, VU meters, an image of yours, status strips, the clock, the battery, the menu box. An inspector changes fonts, colors, texts and images, and decides when each element shows up (playing, paused, charging, low battery, the time of day), what it shows in each case and how it animates, frame by frame.

A simulated state lets you try every case before anything reaches the player. And if you'd rather look at the file itself, a Markup button opens it as text, with the parser checking every keystroke. Everything the canvas writes is real Rockbox markup, checked with the same rules as the player before it's saved, so what you install is exactly what you saw on screen.

A theme that's already on the player can be edited on a copy, or in place with a way back to the original, renamed, or repaired by tracking down the fonts and images it's missing.

<p align="center"><img src="../assets/shots/card-rockbox-aurora.webp" alt="A theme that changes with the hour" width="49%"></p>

> [!TIP]
> Want to see how far you can go? [How to make your own Rockbox theme](rockbox-theme-guide.md) walks you through building your own theme on the canvas, with two complete examples, Vinyl and Aurora, and the zips to install them.

---

## 📂 Menus

**The player's menus, rebuilt the way you actually browse.**

<p align="center"><img src="../assets/shots/rockbox-menus.webp" alt="Database menu editor" width="100%"></p>

The **Menus** tab reads your player's Database menu, a file called tagnavi.config written in a little language nobody documents, and shows it in plain words: which of the three files is in charge, every entry spelled out, the limits of the firmware, and what the player would silently drop.

You can add your own entries with a small editor and a preview inside the frame of your player, or make the stock menu your own: Egle copies it exactly, then you drag the entries into a new order, switch off the ones you never use (they stay in the file and come back with one click) and rename them. The row format, meaning how the player writes each line of a list, is built from blocks like [track number][. ][title], with a sample row that changes as you build it.

Seven ready menus are one click away, shaped on your own library: Years (only the decades you actually have), Never played, Latest arrivals, Most skipped, By quality, One of these genres, and Discographies year by year. A Smart Playlist search can become a menu entry too, and under every entry Egle counts how many albums and tracks it would find.

<p align="center"><img src="../assets/shots/card-rockbox-ready-menus.webp" alt="Seven ready menus, shaped on your library" width="49%"></p>

Before anything is written, Egle reads the file the way the firmware does and stops the mistakes that would empty a menu or freeze the player (a few of those we only found by trying them on a real player). The stock file is never touched, and one click brings the stock menu back.

The same tab handles the player's main menu too: drag the entries into the order you want, hide the ones you never use, and pick the screen the player opens on.

---

## 💾 Settings

**Your player's settings, backed up and ready to move.**

<p align="center"><img src="../assets/shots/card-rockbox-settings.webp" alt="Settings snapshots" width="49%"></p>

**Settings** takes a snapshot of your player: just the settings file, or the whole `.rockbox` folder (two snapshots per player on Free). You can compare a snapshot with the player as it is now, put back only the entries you pick, and even **move your settings to a second player**: Egle works out which settings exist on the other device, which files it needs to bring along and which ones can't travel, and tells you so (Supporter).

---

## 🎛️ Controls and EQ presets

**The buttons and the sound of your player, set from the PC.**

<p align="center">
  <img src="../assets/shots/card-rockbox-controls.webp" alt="Controls editor" width="49%">
  <img src="../assets/shots/card-rockbox-eq-presets.webp" alt="EQ presets on the player, with their curve" width="49%">
</p>

**Controls** lets you edit the quick screen around a drawing of your display, the hotkeys and the Shortcuts menu from the PC, which honestly beats doing it with the player's own buttons. **EQ presets** lists the presets on the player with their curve, and opens any of them in the [EQ Converter](eq-converter.md) so you can tweak it and send it back.

---

## 🩺 Diagnostics

**A checkup of the device, and the fixes that go with it.**

<p align="center"><img src="../assets/shots/card-rockbox-diagnostics.webp" alt="Diagnostics: a checkup of the device" width="49%"></p>

Last but not least, **Diagnostics** gives the device a checkup: themes missing a font or a background, backgrounds sized for another screen, leftover files no theme uses, and how much space you'd get back. It also tells you which albums PictureFlow will show as a question mark and fixes them (bye bye, annoying question marks!), updates Rockbox itself from a release or daily build zip without touching the bootloader, and changes the logo the player shows while it starts.

---

## 💜 Free on every tier

Two tools here write to the player, and only one of them asks you to be a supporter. That's on purpose: Rockbox Studio looks after the player's own firmware, its themes and its settings, and it's free on every tier because it's the tool Egle introduces itself to the Rockbox community with. Smart Playlists copy your music onto the device, and that's the part reserved for supporters. Moving settings from one player to another is the only exception inside Rockbox Studio.

Every write to the player makes a restore point on your PC first, and nothing gets written to the device without one, so you can always go back.

---

<div align="center">

**[📖 All the features](features.md)** · **[⬇️ Download Egle](../README.md#%EF%B8%8F-download)**

</div>
