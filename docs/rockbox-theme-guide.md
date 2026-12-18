<div align="center">

<img src="../assets/logo.png" alt="Egle logo" width="80" />

# 🎼 How to make your own Rockbox theme: a step by step guide, with two free examples

Your player, your theme! Build it on a canvas with the mouse, see it exactly the way the player will draw it, and start from two free themes, Vinyl and Aurora.

</div>

<p align="center"><img src="rockbox-themes/img/hero-aurora-vinyl.png" alt="Aurora and Vinyl on a HiFi Walker H2 running Rockbox 4.0" width="100%"></p>

This guide shows you how to make your own Rockbox theme: the now playing screen (WPS), the status bar over the menus (SBS) and the colors of the lists. You build it in Egle's **Rockbox Studio**, on a canvas, with the mouse. No code needed: you can open the markup and write it by hand whenever you like, but for most themes, the two on this page included, you never have to.

Rockbox Studio works with every player that runs Rockbox, whatever its screen: landscape or portrait, large or small, color or monochrome. When you connect a player, Egle reads which model it is, and the canvas, the templates and the images it makes all follow the size and the colors of that screen. The two example themes happen to be drawn for 320x240, the screen of the player they were made on, a HiFi Walker H2. The steps are the same on any other player.

The two examples, **Vinyl** and **Aurora**, were built this way and are free to download. Both run on a real player, and every photo of a player screen on this page is a screendump taken on it.

They're there to show you how, not to be copied. They show one way to do each thing, and each section says what else you could do instead: another background, another layout, other states, another screen. Your theme can look like nothing on this page. A cassette instead of a record, a forest instead of a sky, big white text on black and nothing else: the canvas doesn't mind. Really, the only limits are the size of the screen and your imagination.

Rockbox Studio is free on every Egle tier, and so is everything on this page. You need Egle on Windows, a player running Rockbox (any model) and a USB cable. Everything on this page was made with Rockbox 4.0.

## 🧭 Start here

| I want to… | Go to |
|---|---|
| install a theme someone else made | [Installing a zip](#installing-a-zip) |
| make my own theme from nothing | [Start a theme: the four ways](#-start-a-rockbox-theme-in-egle-the-four-ways) |
| find my way around the editor | [The editor](#-the-editor-canvas-layers-inspector-and-simulated-state) |
| show something only when paused, charging, at night… | [When it shows](#when-it-shows) |
| make something move | [Animate…](#animate) |
| get my images to look right | [Images on a 16 bit screen](#-images-that-look-right-on-a-16-bit-screen) |
| put the cover under something that moves | [The spinning record](#-put-the-album-art-under-other-images-the-spinning-record) |
| make a theme for a player with another screen | [Other screen sizes](#-other-screen-sizes) |
| fix something that went wrong | [Troubleshooting](#-troubleshooting) |

## 📑 Contents

**Get started**

1. [Download Vinyl and Aurora](#-download-vinyl-and-aurora-two-free-rockbox-themes)
2. [What a Rockbox theme is made of](#-what-a-rockbox-theme-is-made-of-cfg-wps-sbs-backdrop-fonts-icons)
3. [Start a theme: the four ways](#-start-a-rockbox-theme-in-egle-the-four-ways)
4. [The editor: canvas, layers, inspector, simulated state](#-the-editor-canvas-layers-inspector-and-simulated-state)

**Build your theme**

5. [Design the now playing screen without writing code](#-design-the-now-playing-screen-wps-without-writing-code)
6. [The status bar, the menu box and the .cfg](#-the-status-bar-the-menu-box-and-the-cfg)
7. [Images that look right on a 16 bit screen](#-images-that-look-right-on-a-16-bit-screen)
8. [Album art under other images: the spinning record](#-put-the-album-art-under-other-images-the-spinning-record)
9. [A backdrop that changes with the time of day](#-a-rockbox-backdrop-that-changes-with-the-time-of-day)
10. [The markup: what the canvas writes for you](#-the-markup-what-the-canvas-writes-for-you)

**Finish and share**

11. [Test on the canvas, then install it](#-test-on-the-canvas-then-install-it-on-your-player)
12. [Take screenshots on the player](#-take-screenshots-on-a-rockbox-player-the-screendump-shortcut)
13. [Other screen sizes](#-other-screen-sizes)
14. [Troubleshooting](#-troubleshooting)

---

## 📥 Download Vinyl and Aurora, two free Rockbox themes

**Two complete themes to install, open on the canvas and take apart.**

| Theme | Download | What it does |
|---|---|---|
| **Vinyl** | [vinyl-320x240.zip](rockbox-themes/vinyl-320x240.zip) | Dark walnut, a record that spins while the song plays with the album art printed on its label, the tonearm that lifts on pause, two VU meters, a small player at the bottom of the menus |
| **Aurora** | [aurora-320x240.zip](rockbox-themes/aurora-320x240.zip) | Northern lights behind a large cover with rounded corners, a backdrop that follows the time of day, a big volume bar that shows up while you change the volume |

Both have the clock, the battery (which fills up while charging), a bolt when the charger is plugged in, a padlock when the keys are locked, and shuffle and repeat. Vinyl shows only the year of the album even when the tag holds a full date.

**Vinyl** in play, in pause, in the menu and in the file browser:

<p align="center"><img src="rockbox-themes/img/vinyl-on-the-player.png" alt="Vinyl Rockbox theme: now playing with the spinning record, paused with the arm lifted, main menu and file browser with the mini player" width="100%"></p>

**Aurora** in play and in pause, with the volume bar, and in the menu:

<p align="center"><img src="rockbox-themes/img/aurora-on-the-player.png" alt="Aurora Rockbox theme: now playing, paused with the cover veiled, volume bar and main menu" width="100%"></p>

The two zips are drawn for **320x240 landscape** screens: the HiFi Walker H2, the AIGO Eros Q and Eros K, the Surfans F20, the AGPTek H3, the iPod Video and iPod Classic, the iPod Nano 3G, the iBasso DX50 and DX90 and the other players with that screen. On a player with a different screen they won't fit, but Rockbox Studio works there too: [Other screen sizes](#-other-screen-sizes) says how to rebuild them for yours.

### Installing a zip

**With Egle**: open Rockbox Studio with the player connected, go to **Themes**, click **Install from .zip** (or drop the zip on the window). Egle shows what it's about to write and how much space it needs before touching anything, and keeps the old files in a restore point on your PC.

<p align="center"><img src="rockbox-themes/img/app-install-zip.png" alt="The Install a theme window: the theme in the zip, the installed theme it replaces, the space needed"></p>

**By hand**: unzip the file and copy the `.rockbox` folder to the root of the player, merging it with the one already there.

> [!IMPORTANT]
> Then, **on the player**, open Settings > Theme Settings > Browse Theme Files and pick the theme. Do this every time you reinstall a theme you're already using too: the player keeps the old one in memory until you load it again. Egle reminds you when you install over the theme the player is using.

The zips include the fonts they use, taken from the official Rockbox font pack, with its license file. Aurora uses the stock Tango icons. On my own player it runs with the iPod-reFresh icon set from [themes.rockbox.org](https://themes.rockbox.org), so the screenshots show those; change the two icon entries in the `.cfg` (see [below](#the-cfg-colors-selection-fonts-icons-backdrop)) if you prefer another set.

### Opening them on the canvas

Once a theme is on the player, its card in **Themes** has an **Edit** button: the pencil that shows when you move over the card, and again in the panel that opens when you click it. It asks for a name and, with **Copy and open**, makes a mod, a copy with that name on your PC, and opens it on the canvas. The original on the player is never touched. Everything below can be followed on these copies, or on a project of your own. Take them apart as much as you like: a piece you like can be copied into your own theme (see [Copy and paste](#adding-elements)).

[⬆️ Back to contents](#-contents)

---

## 🧱 What a Rockbox theme is made of: .cfg, .wps, .sbs, backdrop, fonts, icons

**A handful of files, and two things about your screen that shape everything.**

A Rockbox theme is a handful of files inside `.rockbox` on the player:

```
.rockbox/themes/Aurora.cfg          the theme itself: which files, which colors, which font
.rockbox/wps/Aurora.wps             the now playing screen (While Playing Screen)
.rockbox/wps/Aurora.sbs             the status bar drawn over the menus (Status Bar Screen)
.rockbox/wps/Aurora/                every image the two screens use
.rockbox/backdrops/Aurora.bmp       the background of the menus
.rockbox/fonts/*.fnt                the fonts, in Rockbox's own bitmap format
.rockbox/icons/*.bmp                the small icons next to the menu entries
```

The `.cfg` is a short list of settings. The `.wps` and `.sbs` are written in a small markup language, where every element sits in a **viewport**: a rectangle with its own position, size, font and colors. Inside it, short tags such as `%it` (the title) or `%cH:%cM` (the clock) say what to draw, and conditions such as `%?mp<…|…|…>` pick a branch for each state (stopped, playing, paused and so on).

Two things about your player's screen shape every decision you make. Most color Rockbox players, the H2 among them, have a **16 bit screen** (RGB565), so a smooth gradient turns into visible bands unless you dither it; a monochrome or grayscale screen has only a few shades to play with. And the screen is small on every player (**320x240 pixels** on the H2), so every pixel counts: one pixel off is visible, and fonts are bitmaps with fixed sizes, not something you can scale.

You don't have to learn the markup to follow this guide. Egle writes it for you and shows you the result. It's still good to know it's there: the [markup section](#-the-markup-what-the-canvas-writes-for-you) shows what the canvas writes for each thing you do.

[⬆️ Back to contents](#-contents)

---

## ✨ Start a Rockbox theme in Egle: the four ways

**From a cover, from your palette, from a theme you already have, or from scratch.**

Connect the player, open **Rockbox Studio** and go to the **Studio** tab. **New theme** asks where you start from. Whatever you make stays on your PC until you install it.

<p align="center"><img src="rockbox-themes/img/app-new-theme.png" alt="The New theme window: From a cover, From Egle's palette, From an installed theme, From scratch"></p>

- **From a cover**: pick an image, usually an album cover. Egle makes a backdrop at the exact size of your screen, takes the colors from the image and lays out the two screens of the premium template that fits your player. The quickest way to something that looks finished.
- **From Egle's palette**: the same, with the colors of the palette you're using in Egle instead of an image.
- **From an installed theme**: pick a theme on the player, then the way. **Project with its colours** copies colors, bars, font and icons, and the screens start again from a template. **Mod of this theme** copies it whole, screens included, so you can change it on the canvas and install it next to the original. The Edit button on a theme card does the same as this second way.
- **From scratch**: two empty screens and the canvas. It asks only for a name, which is also the name the theme gets on the player.

Vinyl and Aurora were both started **From scratch**, because that shows every step. For your theme any of the four is a good start: whatever it gives you can be changed afterwards on the canvas.

<p align="center"><img src="rockbox-themes/img/app-from-scratch.png" alt="A project from scratch: the menu with the player's own entries and an empty now playing screen, the Layers and Inspector columns on the right" width="100%"></p>

[⬆️ Back to contents](#-contents)

---

## 🧰 The editor: canvas, layers, inspector and simulated state

**Three columns side by side, and a pretend player under the screens.**

The editor has three columns side by side, each with its own scroll:

- **the canvas**, with the two screens at the real resolution of your player, menu on the left and now playing on the right. They look just as they will on the player, down to its fonts. The menu entries come out in the language your player is set to. **Menu** and **Now playing** in the canvas toolbar pick the screen you're working on
- **Layers**, every element of that screen, with the condition that shows or hides it. The top row is drawn on top, and dragging a row changes the order
- **Inspector**, the properties of what you selected. It has two tabs: **Element** for the selection (the tab takes the name of what you selected), **Theme · .cfg** for the theme settings. Its sections fold up and show a short summary of what they hold.

Drag the border between two columns to make one wider; a double click puts it back, and Egle remembers the sizes. In a small window the second screen shrinks next to the first, and Layers and Inspector become two tabs.

<p align="center"><img src="rockbox-themes/img/app-canvas-aurora.png" alt="Aurora open in the editor: canvas, Layers and Inspector side by side, the simulated state under the screens" width="100%"></p>

Under the screens is the **Simulated state**. It plays the part of the player, and you'll use it all the time, because it's how you see the states you're designing for. It starts with **Quick states**, one click each: Playing, Paused, Stopped, Charging, Low battery, Volume changing, Key lock, At night (02:00) and Last track (only the ones your theme actually reads). Below them the rest, in three groups:

- **Playback**: state (stopped, playing, paused, fast forward, rewind), position in the track, whether there's a next track, shuffle, repeat (off, all, one, shuffle, A-B), volume, volume changing
- **Player**: battery level, charger connected, charging, key lock, clock time with a 12 hour switch, USB connected, card access, sleep timer, and the screen the player is on (for the menu bar)
- **Track**: the cover art (**Now playing**, **None**, or an album **From the Library…**), the fields the theme can find missing (no year, no album and so on), format and length.

Bright rows are the ones your theme reads, dim rows aren't, so you can see at a glance which states matter. If the theme animates, **Time** runs or stops the animations, and a button puts the time back to zero. The track you see comes from your Egle Library: the album you pick, the one playing, or an album with its cover when nothing plays. The next track comes from the Library too. On the free tier the Library holds its first 500 tracks, so **From the Library…** lists the albums among them. If the album you picked isn't there (or has left the Library), the canvas goes back to **Now playing**, or to the album it uses when nothing plays, and a line under the cover tells you: the cover and the title always belong to the same track.

<p align="center"><img src="rockbox-themes/img/app-sim-state.png" alt="The Simulated state: Quick states on top, then Playback, Player and Track"></p>

A few things the editor does for you, so you don't have to think about them:

- **Undo** and **Redo** (Ctrl+Z, Ctrl+Y) are in the toolbar, and both survive a reload and a restart of Egle. They are kept per project, and dropped only for files changed outside the canvas
- after a restart Rockbox Studio reopens the tab and the theme you were working on, and each project keeps its zoom, the active screen, the selected element, the simulated state and the cover
- the **Theme guide** button at the top of the project opens this page.

> [!NOTE]
> The project lives on your PC until you install it. Nothing goes to the player while you work.

[⬆️ Back to contents](#-contents)

---

## 🎵 Design the now playing screen (WPS) without writing code

**Add things, place them, style them, and decide when each one shows up.**

The examples here come from Aurora's now playing screen, all done with the mouse, but every step works the same for any layout: the cover on the left or on the right, filling the screen or left out, text only.

### Adding elements

**Add** opens the list of everything the canvas knows how to place, and says at the top which screen it goes into.

- **Text**: a **Fixed text**, and one entry for each track field: Title, Artist, Album, Genre, Year, Track number, File name, Elapsed time, Remaining time, Length, Playlist position, Bitrate, Codec, Next title, Next artist, Format and bitrate, Volume, Sample rate.
- **Elements**: Cover art, Progress bar, Volume bar, VU meters (left and right), Clock, Battery as a number, Text per state, Image…, and the four status strips: Battery strip…, Playback strip…, Shuffle strip…, Repeat strip….

<p align="center"><img src="rockbox-themes/img/app-add-menu.png" alt="The Add menu: text fields on the left, cover art, bars, VU meters, clock, images and status strips on the right"></p>

A click adds the element, always shown. The small arrow next to each entry adds it **Shown when…** a condition, in one step (the list is the one of [When it shows](#when-it-shows)). Only fields that can be long, like the title or the album, start out scrolling.

Then drag it where you want it, or type the position in the inspector. On a screen this small it's worth typing the numbers. In Aurora, for example, the title is at x 146, y 52, 160 by 18 pixels, in 18 px Helvetica Bold, and the artist sits 24 pixels below it. Two pixels of difference show.

The toolbar has the rest: align and distribute, **Bring forward** and **Send backward** (with Shift, straight to the top or the bottom), **Duplicate** (Ctrl+D), **Copy** and **Paste** (Ctrl+C, Ctrl+V), **Remove** (Del, with an Undo in the message), group and ungroup (Ctrl+G), the viewport boxes, snap to edges and a 2x zoom. Arrows move by one pixel, by ten with Shift.

**Copy and paste** works between the two screens and between themes. The element comes with its images, its font and its condition, and Egle tells you what it added to the project, with an Undo. The cover art and the menu box aren't copied, as with Duplicate.

<p align="center"><img src="rockbox-themes/img/app-copy-paste.png" alt="Pasting an element from another theme: the message says what came with it" width="100%"></p>

### Text, fonts, what it shows

For each text the inspector sets the font, the color, the alignment (left, centered, right) and whether it scrolls when it's too long.

The **Font** list starts with the player's own (same as the interface, the player's own system font, the interface font), then the fonts already in the theme and, below them, the fonts on your player. Picking one from the player adds it to the theme for you, and it's taken out again when nothing uses it.

<p align="center"><img src="rockbox-themes/img/app-font-list.png" alt="The Font list: fonts in the theme, then fonts on the player that get added when you pick them"></p>

**What it shows** can be more than one piece: **+** adds a fixed text, another track field, an image, or a part that changes with the state. In Aurora, for example, the line under "UP NEXT" is the next title, then `  -  `, then the next artist. A date field can show **Only the first 4 digits**, which is how Vinyl shows "1996" when the tag says 1996-02-13.

### When it shows

Every element can appear only in some states. Select it, and under **When it shows** pick **When…** and the condition. The short list has what most themes need:

- playing, paused, stopped, a track is loaded, stopped or paused
- charger connected, charging, key lock, volume changing, track has cover art, battery below 20%.

**More…** has the rest: shuffle, repeat, USB connected, card access, track starting, track ending, there's a next track, sleep timer, the screen the player is on, battery high, volume at the maximum, position in the track, the clock hour, the minutes, the hour on a 12 hour clock, and **Player setting…** for anything in `config.cfg`. Once a condition is set, click its chip: conditions with a number (battery, volume, position, the clock) take their threshold there, and "volume changing", "track starting" and "track ending" their duration in seconds.

One element can have several conditions: the **+** next to a condition adds one that must also hold (and), **+ or** adds an alternative. Select several elements and you set one condition for all of them at once.

Aurora uses them like this, to give you an idea:

- "NOW PLAYING" in green when playing, "PAUSED" in amber when paused: two texts in the same spot with opposite conditions
- the bolt shows when the charger is connected, the padlock when the keys are locked
- the progress bar and the three times hide while the volume is changing, and the big volume bar takes their place. "Volume changing" lasts two seconds here.

Your theme can use them for anything else: a different image while paused, a warning when the battery is low, a line that shows only on the last track, a clock that shows only at night.

<p align="center"><img src="rockbox-themes/img/app-when-it-shows.png" alt="The inspector of the charger bolt: When it shows, charger connected"></p>

<p align="center"><img src="rockbox-themes/img/app-when-more.png" alt="The list of conditions, with More… open"></p>

An element whose condition is false right now doesn't show on the canvas and doesn't take the click: pick it from Layers, and **Show it** changes the simulated state just enough to see it. When you add an element that would be invisible, the canvas does this by itself and tells you, with a **Put it back** button.

> [!TIP]
> It's easy to forget a state: try stopped, paused, no cover and low battery at least once.

### Change with… : one element, different content per state

**Change with…** under "What it shows" splits an element into branches, one per state. The list of conditions is the same as above, plus a group **In the track** for track fields: year present, album present and so on, with the missing case as the other branch. **Otherwise** decides what the other states get: **Nothing**, or **The same**, which puts the current content in every branch so you change only the one you need (one image for pause, for example). Clicking a branch's dot switches the simulated state to it. Branches with the same content share one row, which you can split again. Aurora uses it for its sky, but it works on anything: an image for each repeat mode, a different text when the album is missing.

Branches on a number (battery, volume, position, the clock) show as **bands**: "before 5:00", "5:00 to 9:00", "from 21:00". Click a band to move where it **starts** or **ends**, **split it in two** or **remove** it. Each band keeps its content.

For the cover there's a shortcut: **If there is no cover: an image…** sets the picture shown when a track has none.

### Animate…

**Animate…** turns a line into frames that take turns, each with its own duration in tenths of a second. It offers four starting points:

- **Frames**: two identical frames to change, add to or remove
- **Alternate**: title, then artist, then album, three seconds each
- **Blink**: the line and then nothing, half a second each
- **Animates while charging**: for a battery strip, its cells one after another while the player charges.

**From files…** adds one frame per image you pick, in name order, so ten files make ten frames in one go. **Animates** says when it moves: always, or in a state; in the other states the still content stays. Frames shorter than 0.2 seconds are marked, because the player checks them only about every 0.2 seconds. **Time** in the simulated state plays them.

Aurora's equalizer is a still image when stopped or paused and ten frames of 0.2 seconds while playing. In Layers it's called "11 images · playback state": an element made of images is named after how many it uses and what it changes with. An animated line of text takes the name of its first frame with text, and when its frames mix text and images the name also says how many frames there are.

<p align="center"><img src="rockbox-themes/img/app-animation.png" alt="An image that changes with the playback state, with a 10 frame animation in the Playing branch"></p>

The battery uses **Animates while charging**: five cells that fill up in turn while the charger is in. I took out the red "almost empty" cell so it never shows red while charging.

Those are Aurora's choices. The same tool makes a record that spins (Vinyl), a cursor that blinks, a row of images that take turns, a logo that pulses: anything you can draw as frames.

### Bars and VU meters

A **Progress bar** or **Volume bar** can be drawn by the player in the text color, or with your images: in the inspector, **Images** has **Fill**, **Track** and **Knob**. The fill is as wide as the bar and only the played part shows, the track sits underneath, and the knob slides along. Aurora's progress bar uses all three. A thin line, a thick bar with rounded ends, a row of dots: what the bar looks like is up to the images you draw.

<p align="center"><img src="rockbox-themes/img/app-bar-images.png" alt="The progress bar in the inspector, with fill, track and knob images"></p>

**VU meters (left and right)** adds the two channels. The canvas doesn't move them: while playing it draws them at a fixed level (left at 70%, right at 60%), so you can judge where they sit and how they look, and in pause or stop it shows them empty. To see them move, look at the player. On the menu screen the canvas shows them empty, because the player doesn't update them there.

### Status strips

A strip is one image holding all the states one above the other: five battery levels, two or five playback poses, shuffle off and on, two or five repeat modes. **Battery strip…**, **Playback strip…**, **Shuffle strip…** and **Repeat strip…** ask for the image. A playback or repeat strip can have two poses or five, so when the image could be cut either way, Egle shows you both and you pick the one where every piece is a whole pose. The condition is written for you. In What it shows you can pick which cell shows, or swap the file for another of the same size.

[⬆️ Back to contents](#-contents)

---

## 📋 The status bar, the menu box and the .cfg

**What sits over the menus, where the lists go, and the colors of the theme.**

Switch the canvas to **Menu**. The `.sbs` draws over every menu of the player: here goes whatever you want over the menus: the clock, the battery, what is playing, or nothing at all. Add offers the same texts, plus cover art (at the size it has on the now playing screen), the progress bar, text per state and the playback strip.

<p align="center"><img src="rockbox-themes/img/app-status-bar.png" alt="Aurora's menu on the canvas: the title of the track playing in the top bar, shown only when playing or paused" width="100%"></p>

### The menu box

The **Menu box** is the rectangle where the player draws its lists. In Aurora it starts 24 pixels down to leave room for the bar; without a bar it can take the whole screen, or sit on one side next to an image. The list itself belongs to the player: you choose where it goes and its colors, not what is in it.

The box can change with the state. Vinyl's menus use the whole height when nothing plays, and a shorter list while playing or paused, to make room for the small player at the bottom. Give the box a condition in **When it shows** (here "playing or paused"): a second box arrives for **in all other cases**, and each one has its own size and a name you can change with the pencil next to its title.

<p align="center"><img src="rockbox-themes/img/app-menu-box-state.png" alt="Vinyl's menu box: a shorter box while playing or paused, the full one in all other cases" width="100%"></p>

### The .cfg: colors, selection, fonts, icons, backdrop

The **Theme · .cfg** tab of the inspector holds the theme settings, in four sections:

- **Colours**: text color, background color, selection start and end color, selection text color, separator color. Under the selection colors, **Selection style** (solid bar, gradient bar, inverted bar, pointer); under the separator color, **Separator thickness** (off, 1, 2 or 3 px). in Aurora, for example, the selection is a gradient bar that fades from green to violet
- **Font and icons**: the menu font, the **Icons** next to the menu entries and the **File type icons**. Keep the menu font height close to the row height you want, since every row in the list is as tall as the font
- **Backdrop**: the background image of the menus, with how it fits the screen (**Fitting**) and how much to darken it
- **Contrast of what you actually see**: a check of every text against what is behind it, screen by screen.

Every entry can be set to **Leave the player's own**, which removes the line from the `.cfg`.

<p align="center"><img src="rockbox-themes/img/app-cfg-tab.png" alt="The Theme · .cfg tab: colors, selection style, separator, font, icons and backdrop"></p>

[⬆️ Back to contents](#-contents)

---

## 🌈 Images that look right on a 16 bit screen

**A few rules that save you a lot of trial and error.**

Rockbox reads BMP files. A few rules save a lot of trial and error:

- **Exact size.** Make every image at the size it will be drawn. If an image is already the right size and in a format the player reads, Egle uses it exactly as it is. Otherwise Egle converts it, and the result may not be quite what you drew.
- **Magenta is transparent.** In a 16 or 24 bit BMP the color `FF00FF` isn't drawn, and what is underneath shows through. It has to be exactly that value: an editor that smooths edges or saves through JPEG will leave pink fringes.
- **Watch out for pure cyan.** `00FFFF` in a theme image is drawn in the text color, not as cyan. If you need that color, move it by one step.
- **32 bit BMP with alpha** is blended with what is below it. Aurora's rounded corners are a 32 bit image laid over the cover: outside the curve the night color, with a soft edge, and inside fully transparent.
- **Backgrounds at 16 bits.** An image [in the backdrop](#-put-the-album-art-under-other-images-the-spinning-record) gets slightly changed by the player if it's 24 bit, a shade here and there. Save backgrounds as 16 bit BMP and they're drawn exactly as they are.
- **Dither your gradients.** A smooth gradient shows stripes on a 16 bit screen, and Aurora's sky would too. Dithering mixes the two nearest colors in a fine pattern (Aurora uses a 4x4 Bayer pattern) and hides the stripes: at arm's length you can't see it.

<p align="center"><img src="rockbox-themes/img/aurora-four-hours-canvas.png" alt="Aurora's backdrop at 06:30, 10:30, 18:30 and 23:30, drawn by the canvas at twice the size" width="100%"></p>

Egle keeps the project tidy. An image you add that's already in the theme is reused instead of being copied again. Images and fonts that no screen uses anymore stay in the project, so Undo can still bring them back, but they don't go to the player or into the zip. The project bar counts them (**unused files · Remove**): a click lists them with their size, and **Move to Recycle Bin** sends only those files to the Windows Recycle Bin. From there you can still restore them, but Undo no longer can.

<p align="center"><img src="rockbox-themes/img/app-unused-files.png" alt="The unused files of a project, ready to go to the Recycle Bin"></p>

All the images of Vinyl and Aurora were made with small scripts instead of a paint program, so a color could be changed and everything rebuilt. Any editor that saves BMP at 16, 24 or 32 bits will do, and the images can be anything: photos, pixel art, flat colors, a drawing you scanned.

[⬆️ Back to contents](#-contents)

---

## 💿 Put the album art under other images: the spinning record

**The trick behind Vinyl's spinning record and Aurora's rounded corners.**

This section is about a technique: drawing the cover under other images, so that something can sit over it or move around it. Vinyl uses it for a record that spins with the cover on its label, Aurora for a cover with rounded corners, and it works just as well for a cassette with the cover on its sticker, a CD, a frame or an old TV set. It took a while to get this right, and the reason is how the player draws.

The obvious way, an animated record with the cover on top, doesn't work: every frame of the animation would erase the cover. The way that works puts the **cover inside the background**. Tick **In the backdrop** in the inspector of an element and it becomes part of the background. Whatever you put on top can then change or move as much as it likes, and the cover underneath stays where it is.

This is how Vinyl does it:

1. the walnut background is an image **In the backdrop**
2. the cover is **In the backdrop** too, in the spot where the label will be, with **If there is no cover: an image…** set to a plain label
3. the record goes on top: 18 frames of 0.2 seconds each while playing, every one with a round hole in the middle where the cover shows through. The tonearm is part of each frame, on the record in the 18 playing frames and lifted in the still one used for pause and stop.

When you tick In the backdrop, Egle also adds a layer called **Clears the screen** after the backdrop elements: an empty viewport over the whole screen. It looks useless, but leave it there: without it, switching to this theme from another one can leave bits of the old screen on the parts your theme doesn't draw.

<p align="center"><img src="rockbox-themes/img/app-canvas-vinyl.png" alt="Vinyl on the canvas: the record over the walnut, the cover in the label, the backdrop layers and the one that clears the screen" width="100%"></p>

Aurora does the same with its cover and puts the rounded corners on top, as a 32 bit image with alpha. In pause a second image of the same kind adds a dark veil and the pause bars.

[⬆️ Back to contents](#-contents)

---

## 🌅 A Rockbox backdrop that changes with the time of day

**Dawn, day, sunset and night, straight from the player's clock.**

The hour of the player's clock is a condition like the others, so anything that follows the time of day is done on the canvas: two backdrops for day and night, one for every hour, an image that shows only in the evening. How many bands and at which hours is up to you. Aurora has four skies, dawn from 5 to 9, day from 9 to 17, sunset from 17 to 21, night from 21 to 5, and this is how it does it:

1. select the backdrop image, **Change with…**, **More…**, the clock hour ("before 12:00"), with **Otherwise: The same**. You get two bands
2. click the first band and set its end to 5. Then click the second band and **Split in two**: it's cut in half, and both halves keep the same sky. Split the last band again until there are five, and set the ends to 9, 17 and 21
3. in each band swap the image for its sky. The last band, from 21, takes the night again.

<p align="center"><img src="rockbox-themes/img/app-hours-bands.png" alt="Aurora's backdrop in the inspector: five bands on the clock hour, each with its sky, night at both ends"></p>

Click a band's dot, or use **At night** in the Quick states, to see that hour on the canvas.

Two details that aren't obvious:

- **the cover follows the same bands.** When the sky changes, the player wipes the old one, and since the cover sits in the backdrop too, it goes with it and wouldn't come back. Giving the cover the same five bands, each holding the cover, means it's drawn again every time the sky changes
- **the corners change too.** The rounded corners are painted in the color of the sky behind them, so there are four sets of corners and four veils, chosen by the same bands.

Behind the scenes the canvas writes the bands so that the screen changes only four times a day. One branch for every hour would work too, but then the player would redraw the whole backdrop every hour for nothing.

**If the screen is on when the hour changes**, you don't have to do anything: the new sky replaces the old one by itself, cover and corners included. I expected some mess here, but on the player the change is clean.

**What I tested.** On the canvas I checked all four skies with the simulated clock, edges included (04:59 is still night, 05:00 is dawn). On the player I set the clock by hand to each part of the day, and every time the right sky came up, with the cover and the corners in place. I also stayed on the now playing screen from 08:58 to 09:00 and watched dawn turn into day on its own. All of this on one player, a HiFi Walker H2: if Aurora behaves differently on yours, I'd love to hear about it.

<p align="center">
  <img src="rockbox-themes/img/aurora-four-hours-on-the-player.png" alt="Aurora on a HiFi Walker H2 at dawn, day, sunset and night, with the player's clock set by hand" width="49%">
  <img src="rockbox-themes/img/aurora-night-on-the-player.png" alt="Aurora at night on a HiFi Walker H2" width="49%">
</p>

> [!NOTE]
> The hour comes from the player's clock, so set it, and keep in mind that a player without a clock always sees the same sky.

[⬆️ Back to contents](#-contents)

---

## 📝 The markup: what the canvas writes for you

**The file behind the canvas, if you feel like taking a peek.**

> [!TIP]
> You never need the markup to make a theme, so feel free to skip this part: it's here for the curious.

The **Markup** button (the `</>` icon in the canvas toolbar) opens the file as text. Egle checks it as you type, the same way the player does, and points to the line and column of a mistake; **Save** works only when the player would accept the file, so a typo can't reach the player. Clicking a line number selects that element on the canvas, the arrow keys show the meaning of the tag under the cursor, and **Insert** adds tags, images and strips without typing them.

<p align="center"><img src="rockbox-themes/img/app-markup.png" alt="The markup window with Aurora.wps open, and the meaning of the hour condition under the cursor"></p>

When I started these two themes, a few things could only be written by hand. Not anymore: both were rebuilt from scratch on the canvas alone, and they came out the same as the files on the player. The markup is still yours if you want it: the canvas reads what you write and keeps it, and shows most of it as branches and bands you can work on. When it meets a form it can't rewrite, it says **condition not recognized** or **Written by hand**, with an **Open in markup** link to the line.

This is what the canvas writes, so you can recognize it in the file. The snippets come from the two examples: in your theme the names, the positions and the images will be yours.

**Fonts.** Picking a font from the player in the Font list declares it at the top of the screen:

```
%Fl(2,10-Adobe-Helvetica-Bold.fnt)
%Fl(5,18-Adobe-Helvetica-Bold.fnt)
%Fl(6,12-Terminus.fnt)
```

**The year, without empty brackets.** Aurora writes the album followed by the year in brackets, and nothing when the year tag is missing ("Year present" under Change with…):

```
%id%?iy< %(%iy%)|>
```

The brackets are written `%(` and `%)`, because a bracket right after a tag is read as the start of its arguments. Vinyl's "Only the first 4 digits" uses `%ss`, which takes part of a text, and the comma is written `%,` for the same reason:

```
%s%id%?iy<%, %ss(0,4,%iy)|>
```

**The sample rate.** The Sample rate text is `%fk kHz`.

**Bars drawn with images.** Fill, track and knob go inside the bar tag, the fill first, then `backdrop` and the track, then `slider` and the knob:

```
%pb(0,0,288,10,Q,backdrop,R,slider,S)
%pv(0,0,288,12,X,backdrop,Y)
```

**VU meters.** `%pL` and `%pR`, one viewport each.

**The playback icon in the menu bar.** A playback strip with a condition on the playback state:

```
%Vl(play_pause,69,7,8,7,-)
%xl(B,aurora_playback.bmp,0,0,5)
%?mp<%xd(Ba)|%xd(Bb)|%xd(Bc)|%xd(Bd)|%xd(Be)>
```

**In the backdrop.** A viewport marked `%VB`, a static image with `%x` (an `%xl` and `%xd` would be redrawn on every refresh, over the cover), the cover with the image it shows when there is no cover, and the empty viewport that clears the screen:

<details><summary>Show the markup</summary>

```
%V(0,0,320,240,-)%VB
%x(L,vinyl_backdrop_wps.bmp,0,0)
%V(20,98,68,68,-)%VB
%xl(A,vinyl_label.bmp,0,0)
%Cl(0,0,68,68,c,c)%?C<%Cd|%xd(A)>
%V(0,0,320,240,-)
```

</details>

**The time of day.** The four skies loaded at the top of the backdrop viewport and a chain of comparisons on the hour (`%cH`) that picks one, then the cover in the same chain:

<details><summary>Show the markup</summary>

```
%xl(A,aurora_backdrop_wps_night.bmp,0,0)
%xl(Z,aurora_backdrop_wps_dawn.bmp,0,0)
%xl(a,aurora_backdrop_wps_day.bmp,0,0)
%xl(b,aurora_backdrop_wps_evening.bmp,0,0)
%?if(%cH,<,5)<%xd(A)|%?if(%cH,<,9)<%xd(Z)|%?if(%cH,<,17)<%xd(a)|%?if(%cH,<,21)<%xd(b)|%xd(A)>>>>
%V(16,32,112,112,-)%VB
%Cl(0,0,112,112,c,c)%?if(%cH,<,5)<%?C<%Cd|%xd(B)>|%?if(%cH,<,9)<%?C<%Cd|%xd(B)>|…>
```

</details>

`%if(%cH,<,5)` compares the hour as a number.

**The menu box that changes with the state.** Two named boxes, and a line that picks one:

```
%Vi(full,0,26,320,214,-)
%Vi(short,0,26,320,134,-)
%?mp<%VI(full)|%VI(short)|%VI(short)|%VI(full)|%VI(full)>
```

The first box is the one for all other cases. `full` and `short` are the names I gave them in the inspector.

**The selection style.** A line in the `.cfg`, `selector type: bar (gradient)`. The canvas draws the selection the way your player is set at the moment, so on the canvas Aurora's bar may look flat while on the player it fades from green to violet.

[⬆️ Back to contents](#-contents)

---

## ✅ Test on the canvas, then install it on your player

**Try every state first, then one click puts it on the player.**

Before installing, go through the states your theme uses: the Quick states first, then one condition at a time: playing, paused, stopped, no cover, a track without a year, low battery, charging, keys locked, volume changing, shuffle and repeat on, the last track, and the clock at the hours you care about. Then pick a real album **From the Library…** under Cover art, to see the screen with a real cover and a title long enough to scroll.

**Install on the player**, at the top of the project, copies the theme to the player. Like every write Egle makes, it first saves what it's about to replace in a restore point on your PC, so you can go back. It also removes from the player the files the theme no longer uses, in the same restore point, and the summary says how many. If you install over the theme the player is using, Egle asks first. **Save as .zip** writes the same files to a zip you can share.

Then pick the theme on the player (Settings > Theme Settings > Browse Theme Files), again after every reinstall.

To change the name of the project or of its images, click the pencil next to the project name: **Rename project…** or **Rename images…**. The screens that use an image are fixed for you. Ctrl+Z doesn't go back past a rename of the images, and a theme already on the player keeps its old name until you install again.

What to look at on the device, because the canvas can't fully tell you:

- the VU meters, which the canvas draws still, at a fixed level
- colors: the screen of a cheap player isn't the screen of your PC, and dark themes lose detail in the shadows
- the gradient of the selection bar, if you set one
- switching to your theme from another one, and back.

[⬆️ Back to contents](#-contents)

---

## 📸 Take screenshots on a Rockbox player: the Screendump shortcut

**The exact pixels of the screen, no phone camera needed.**

A photo of a screen with a phone never looks like the screen. Rockbox can save the exact pixels as a BMP, but there's no button for it: the debug menu has a **Screendump** entry, and while it's on, plugging in the USB cable saves the screen to a file instead of opening the disk. The debug menu is buried deep, so give it a shortcut.

In Egle, **Controls** tab, **Shortcuts**, **Add shortcut**: type **Debug menu**, entry **Screendump**. Move it to the top and **Save to the player**.

<p align="center"><img src="rockbox-themes/img/app-screendump-shortcut.png" alt="A Screendump shortcut in the Controls tab: type Debug menu, entry Screendump" width="100%"></p>

The player reads its shortcuts only when it starts, so switch it off and on. Then:

1. go to the screen you want to capture
2. open the shortcuts. On the HiFi Walker H2 and the Eros family, hold **Play** for the Quick Screen, then hold **Menu**. On every player they are also in the main menu as **Shortcuts**
3. choose **Screendump**, the player confirms that screendump is enabled
4. go back to your screen and plug in the USB cable. The player saves `dump YYMMDD-HHMMSS.bmp` in the root of the disk, at the real size of its screen (320x240 on the H2). Unplug, change screen or state, plug in again for the next one.

While it's on, the player doesn't show up as a disk, so to copy the files turn it off from the same shortcut, or restart the player (it isn't a saved setting, it's off after every restart). Then plug in and take the BMPs from the root.

> [!TIP]
> Every photo of a player on this page was taken this way. To show them on a web page, scale them by exactly 2x with "nearest neighbor", so the pixels stay sharp.

[⬆️ Back to contents](#-contents)

---

## 📐 Other screen sizes

**Every screen works, but a finished theme doesn't travel.**

Rockbox Studio isn't tied to one screen. Connect any Rockbox player and everything in this guide works the same way at its size: the canvas, **New theme** with its templates (there are families for wide, tall, small and monochrome screens), **Add**, the inspector and the install. What doesn't travel is a finished theme. Positions in a theme are absolute pixels, so a 320x240 theme doesn't fit any other screen. To bring a theme to a different player, one of yours or one of the two examples:

1. connect that player, so the canvas works at its real resolution
2. start a project **From scratch** and rebuild the layout. Copy and paste brings the elements over from the other project with their images, fonts and conditions, then you move and resize them
3. redraw the images that depend on the size (backgrounds, bars, the record) at the new size, and swap them in.

For a new idea it's simpler to skip the porting: connect the player you're making it for and start at the size of its screen.

[⬆️ Back to contents](#-contents)

---

## 🔧 Troubleshooting

**Something went wrong? It's probably one of these.**

**The player shows its default screen instead of my theme.** One of the files has a mistake in it. Open it in the Markup window: Egle checks it the way the player does and points you to the line and the column. The usual culprits are a bracket or a comma right after a tag, written by hand, which must be `%(`, `%)` and `%,`.

**I installed a new version and nothing changed.** The player still has the old one in memory. Pick the theme again in Theme Settings.

**An image label of two letters doesn't work.** The player reads `%xd(AA)` as image `A`, piece 27, and the whole screen fails to load. Use one letter, or three. Egle never writes labels of two letters.

**Bits of another theme stay on screen after switching to mine.** Check that the **Clears the screen** layer is still there, right after your backdrop elements. Egle adds it when you tick In the backdrop.

**The cover flashes as a square, or disappears when something animates on top of it.** Put the cover **In the backdrop**, as in [the spinning record](#-put-the-album-art-under-other-images-the-spinning-record).

**I added an element and I can't see it.** Its condition is false in the simulated state. Pick it from Layers and click **Show it**.

**There is a pink edge around an image.** The transparent color has to be exactly `FF00FF`. Turn off edge smoothing and don't save through JPEG.

**My gradient has bands.** Dither it, and save backgrounds as 16 bit BMP.

**A font is missing.** The theme falls back to the player's own font for that viewport, and the inspector marks it **missing on the player**. The zips on this page include their fonts. For your own themes, download `rockbox-fonts.zip` from the Rockbox website and install it from the Themes tab like any theme: Egle shows it as the font pack, with a restore point like everything else.

**The year shows as a full date.** That's what the tag holds. Set the year to **Only the first 4 digits** in What it shows.

**The VU meters stand still on the canvas.** The canvas draws them at a fixed level and doesn't move them. Judge the motion on the device.

[⬆️ Back to contents](#-contents)

---

Made a theme of your own? Share the zip on the [Patreon](https://www.patreon.com/cw/egleMusic) page, or on [themes.rockbox.org](https://themes.rockbox.org), where most Rockbox users go looking for one.

<div align="center">

**[🎼 Rockbox Studio](rockbox-studio.md)** · **[📖 All the features](features.md)** · **[⬇️ Download Egle](../README.md#%EF%B8%8F-download)**

</div>
