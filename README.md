# Ripple Effect

[Try it on your phone](https://nihal-nihal.github.io/ripple-effect/)

Travelling waves refract a field of dots. Multiple taps interfere and fade independently.

**Gesture** — Tap the dots or trail a finger across them. Use the circular arrow to reset.

A standalone HTML Canvas study by Nihal Ghotale. Inspired by [Philip Davis’s SwiftUI experiment](https://x.com/philipcdavis/status/1583110933940879361). Independent browser implementation, with no embedded reference footage or third-party runtime.

## Run locally

Serve this folder with `python3 -m http.server 8080`, then visit http://localhost:8080.
Use the HTTPS demo on mobile for device sensors where supported. Touch and mouse also work.

- `effect.js` contains the drawing and simulation.
- `input.js` handles resizing, animation timing and input.
