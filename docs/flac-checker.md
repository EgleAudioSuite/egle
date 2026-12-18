<div align="center">

<img src="../assets/logo.png" alt="Egle logo" width="80" />

# 📈 FLAC Authenticity Checker

Not sure that hi-res album really is hi-res? Egle checks it for you, track by track, and you can click the spectrogram to hear what it found.

</div>

<p align="center"><img src="../assets/shots/flac.webp" alt="FLAC authenticity checker" width="100%"></p>

---

## ✅ A verdict and five checks

**No more reading the picture by eye: Egle reads it for you.**

It tells you if a FLAC is the real thing. Egle reads the whole track, not just a slice of it, four files at a time, and gives you a verdict plus five checks:

- **lossy origin**: an MP3 or AAC encoder cuts the highs off like a wall, a drop of 35 dB or more in a handful of frequency bins above 10 kHz. Egle looks for that wall and compares where the music stops with where the sample rate says it should go
- **real bit depth**: a 24 bit file whose lowest 8 bits are always zero is really a 16 bit file in disguise
- **true hi-res**: a 96 or 192 kHz file upsampled from CD quality has a sharp wall at 22 or 24 kHz and nothing above it
- **clipping**: two or more samples in a row stuck at full scale
- **dynamics**: DR, measured the way the classic DR meter does, with loudness (LUFS) and loudness range (LRA) next to it, as in EBU R128

The checks look at the left and right channels separately and never mix them down to mono, because a mono mix can cancel out exactly the high frequencies that give a file away. And the verdict always uses the same fixed analysis settings, so changing how the spectrogram looks never changes the verdict.

<p align="center"><img src="../assets/shots/card-flac-report.webp" alt="The full report: verdict, five checks and every number" width="49%"></p>

---

## 🌈 The spectrogram

**Drag to zoom, click to listen.**

The spectrogram works the way you know it from Spek: color schemes, dynamic range, linear or log scale, FFT size and window, drag to zoom, click to listen from that point.

Under it, the spectrum of the whole track draws the loud passages as a second curve, and that's where an upsampled file gives itself away.

Save the picture as PNG, and the results of a whole album as CSV.

Even a long hi-res track never sits in memory all at once: Egle reads it piece by piece, so a 20 minute 96/24 file takes a few MB instead of a GB.

---

<div align="center">

**[📖 All the features](features.md)** · **[⬇️ Download Egle](../README.md#%EF%B8%8F-download)**

</div>
