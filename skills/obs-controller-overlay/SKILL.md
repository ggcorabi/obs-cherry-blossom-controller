---
name: obs-controller-overlay
description: Build a live Xbox controller overlay for OBS that shows button presses, sticks, triggers and D-pad on stream, with a cherry blossom theme and recolorable presets (pink, blue, black). Use when someone wants a controller display, input overlay, or controller graphic in OBS or Streamlabs, or wants to recolor or restyle the one they have.
---

# OBS controller overlay

Makes a transparent browser-source page that mirrors the streamer's real Xbox controller. No plugin and nothing to keep running besides OBS: the page reads the controller through the browser Gamepad API.

Assets in `assets/`:
- `controller.html`: an Xbox One-style controller drawn as inline SVG. Every input reacts: A/B/X/Y, LB/RB, analog LT/RT, both sticks (movement and click), D-pad, View/Menu and Guide. Cherry blossom styling is built in: swaying blossom branches on the grips and bottom edge, a rim light, twinkles, petals drifting and shedding over the controller, and a blossom that opens under every press.
- `controller-config.js`: every option the streamer will want to change.

## Themes

Three presets live in `controller.html` (the `PRESETS` object). Pick one with `theme` in the config, or per OBS source by adding `?theme=<name>` to the end of the source's address, so one scene can show pink and another blue.

| Theme | Look |
|---|---|
| `sakura` (default) | Cherry blossom pink body, white buttons, deep rose pressed state, white blossoms |
| `stream` | Cyan/teal blue (matched to one streamer's overlay), white buttons, dark blue pressed state |
| `night` | Black body, pink glow and pink pressed state |

To match a streamer's own colors, copy a preset, give it a new name, and set its values from their overlay colors (body top/bottom, panel for bumpers and guide panel, trigger, pressed). Check that pressed buttons contrast with resting buttons, and set `labelOn` (the letter color on a pressed button) so it is readable. Single colors can also be overridden under `colors` in the config without a new preset.

## Steps

1. **Ask the streamer (one question at a time, skip what they've told you):**
   - Which colors? Offer the three presets, or ask for their overlay colors (read them from their stream config if available) and build a matching preset.
   - Which effects: petals on press, drifting petals, branches? (Calmer: `petalDensity: 0.5`; plain: `branches: false`.)
   - Which controller slot, if more than one pad is plugged in (default: first found).
2. **Copy both assets** into the streamer's overlay folder (keep them side by side; the HTML loads `controller-config.js`). Apply their answers by editing `controller-config.js`, plus a new preset in `controller.html` if they want custom colors.
3. **Preview without a controller** by opening `controller.html?demo=1` in a browser (it animates fake input). Then check with the real controller: open the page without `?demo=1`, press every button, and move both sticks. Pressed buttons must be clearly different from resting ones. When testing in a preview browser after editing, force-reload: browsers cache the HTML and config.
4. **Add to OBS:** Sources > + > Browser > name it "Controller", tick **Local file**, choose `controller.html` (add `?theme=...` after the path if using a theme other than the config's), set Width **985**, Height **820**. Untick **Shutdown source when not visible** and **Refresh browser when scene becomes active**. Resize and place it in a corner of the scene; it scales to any size with that shape.
5. If it will sit over gameplay, suggest about 25-35% of the canvas width and a bottom corner.

## Troubleshooting

- **Nothing moves:** browsers only report a controller after a button is pressed once. Press any button. In OBS, right-click the source > Interact and press a button, or just play.
- **Works in preview, frozen in OBS:** "Shutdown source when not visible" is still ticked.
- **Wrong controller reacts:** set `padIndex` (0 to 3) in `controller-config.js`.
- **Stick drifts on screen:** raise `deadzone` (try 0.12).
- **Changes don't show / looks faded:** OBS caches the page. Source Properties > **Refresh cache of current page**, then OK. (The overlay itself is always full brightness; set `dimWhenDisconnected: true` only if you want it to fade when no pad is found.)
- **PlayStation or Switch pad:** the standard Gamepad mapping matches Xbox button numbers, but the A/B/X/Y labels will be wrong; edit the label text in the SVG.
- **Streamlabs Desktop:** same steps with a Browser Source widget; the Gamepad API works there too.

## Sharing it

- Whole skill: zip the `obs-controller-overlay` folder; the other person unzips it into `~/.claude/skills/` (Claude Code) or uploads the zip in Claude's skills settings.
- Overlay only: send `controller.html` and `controller-config.js`; they add them as a Browser Source (985x820) with the two "shutdown/refresh" boxes unticked.
- Tip: put the controller in its own scene (a copy of the gaming scene plus the controller) so the normal scene stays clean.

## Notes for the assistant

- Button indexes follow the standard mapping: 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 Back/View, 9 Start/Menu, 10 L3, 11 R3, 12-15 D-pad up/down/left/right, 16 Guide. Axes 0/1 left stick, 2/3 right stick.
- Each input element in the SVG is tagged `data-btn="<index>"`; the pressed state is the `.on` class.
- To test pressed states without hardware, load the page without `?demo=1` and override `navigator.getGamepads` to return a fake pad with the buttons you want held.
- The Guide button shows a blossom, not the Xbox logo (the logo is a trademark). Streamers can swap in their own artwork.
- Keep petals subtle and capped so the overlay never distracts from the game.
