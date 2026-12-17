# Cherry blossom Xbox controller overlay for OBS

A live Xbox controller that reacts to your real controller, with cherry blossom petals. It is an OBS Browser Source, so there is nothing to install. Works with Xbox-style controllers. A Claude skill is included so your Claude can set it up and restyle it.

Themes: pink `sakura` (default), blue `stream`, and `night`.

## Use it in OBS
1. Download this repo (Code > Download ZIP) and unzip it. Keep the `overlay` folder somewhere permanent.
2. In OBS add Sources > + > **Browser**. Tick **Local file** and pick `overlay/controller.html`.
3. Width **985**, Height **820**. **Untick** "Shutdown source when not visible" and "Refresh browser when scene becomes active".
4. Plug in your controller and press any button once (browsers only see a pad after a press).

For another theme, untick Local file and use the URL box, for example
`file:///C:/Users/YOURNAME/Downloads/overlay/controller.html?theme=stream`
(use `%20` for spaces). Add `?demo=1` to preview with no controller.

Settings (theme, colors, petals, controller number, deadzone) are in `overlay/controller-config.js`. After editing, open the source's Properties and click **Refresh cache of current page**.

## Use the Claude skill
Copy the `skills/obs-controller-overlay` folder into `C:\Users\YOURNAME\.claude\skills\` (Claude Code), or zip that folder and upload it in Claude's skills settings. Then ask Claude to set up an OBS controller overlay for you.

## Troubleshooting
- Nothing moves: press a controller button once; check the "Shutdown source" box is unticked.
- Wrong controller reacts: set `padIndex` (0 to 3) in the config.
- Stick drifts: raise `deadzone` to 0.12.
- PlayStation or Switch pads: the A/B/X/Y letters will be wrong until you edit them.
