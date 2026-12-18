<div align="center">

<img src="../assets/logo.png" alt="Egle logo" width="80" />

# 🎚️ AutoEQ to Rockbox EQ Converter

Found your headphones on AutoEQ? Turn the profile into a Rockbox preset and send it straight to the player.

</div>

<p align="center"><img src="../assets/shots/eq.webp" alt="AutoEQ to Rockbox EQ converter" width="100%"></p>

---

## 🎧 From AutoEQ to your player

**Your headphone profile, as a preset Rockbox understands.**

The EQ Converter turns AutoEQ headphone profiles into native Rockbox `.cfg` parametric EQ files, with biquad fitting and a live response graph. Batch import works too, with subfolders to keep things organized.

Every preset shows its curve, and **Send to player** writes it straight into the player's EQ folder, with a restore point first. And a preset that's already on the player opens back in the converter, so you can tweak it.

<p align="center"><img src="../assets/shots/card-rockbox-eq-presets.webp" alt="EQ presets on the player, with their curve" width="49%"></p>

---

## 🔧 What happens under the hood

**AutoEQ and Rockbox don't speak the same EQ, so Egle fits one into the other.**

An AutoEQ profile is a list of filters, each with its own frequency, gain and Q. Rockbox has a fixed set of ten bands instead: a low shelf, eight peak filters and a high shelf. So Egle can't just copy the numbers over, it has to fit them:

- the eight strongest filters of the profile keep their frequencies, and a low and a high shelf go around them
- an optimizer (L-BFGS) then tunes gain and Q of all ten bands until the Rockbox curve matches the AutoEQ one at 600 points from 20 Hz to 20 kHz, with a bit more weight in the middle of the range, around 1 kHz
- every gain stays within 15 dB up or down, and every Q between 0.3 and 10
- the preamp of the profile becomes the Rockbox precut, so the boosts don't clip

The graph lays the AutoEQ curve, the Rockbox one and the difference between them on top of each other (each one can be switched off, and you can zoom in), so you see right away how close the preset gets.

---

<div align="center">

**[📖 All the features](features.md)** · **[⬇️ Download Egle](../README.md#%EF%B8%8F-download)**

</div>
