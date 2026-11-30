# Services animation: spec

Inspired by the reference video (a Figma tutorial): a card stack rises, shuffles, then fans out while the heading, stickers, text and button appear. Timing from the video: 1.5 s, ease-in-out `cubic-bezier(0.75, 0, 0.24, 1)`, 0.8 s delay.

## Timeline (starts when the cards area is 60% on screen, plays once)

| Time | Phase | What happens |
|------|-------|--------------|
| 0.00 s | `rise` | 4 cards slide up from below into a slightly rotated stack in the centre (0.95 s, staggered 0.07 s) |
| 1.15 s | `lift` | The front card lifts up and tilts (0.35 s) |
| 1.50 s | `drop` | It goes to the back of the stack, the next card is now on top (0.55 s) |
| 2.00 s | `lift` | Second shuffle: top card lifts |
| 2.35 s | `drop` | ...and goes to the back |
| 2.95 s | `fan` | Cards spread into an overlapping row with different tilts (1.5 s, ease 0.75, 0, 0.24, 1, staggered 0.04 s) |
| 3.05 s | | "WHAT I DO" label, "My Core" and "SERVICES" lines reveal from a mask |
| 3.95 s | | Left sticker pops in (spring) |
| 4.15 s | | Right sticker pops in (spring) |
| 3.85 s / 4.05 s | | Description, then "Let's work together" button fade up |
| 4.90 s | `done` | Hover effects turn on: card lifts 30 px, straightens and scales to 1.06 |

## Easing values

- Fan and heading mask: `[0.75, 0, 0.24, 1]`
- Rise, drop, fade-ups: `[0.22, 1, 0.36, 1]`
- Stickers and hover: spring (stiffness 220 / damping 14 and stiffness 260 / damping 22)

## Where to tweak (top of `Services.jsx`)

- `STACK`: position and tilt of the cards inside the stack
- `FAN_ROT`, `FAN_Y`: tilt and vertical offset of each card in the fanned row
- The `at(ms, ...)` calls in the `useEffect`: the time of each phase

## Responsive behaviour

- 1200 px and up: cards 300 px wide
- 980 to 1199 px: cards 250 px wide
- 760 to 979 px: cards 210 px wide
- Under 760 px: 2-column grid, simple fade-up reveal (no fan)
- `prefers-reduced-motion`: shows the final state with no animation
