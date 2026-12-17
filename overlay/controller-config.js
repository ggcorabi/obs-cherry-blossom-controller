// Edit this file to change how the controller looks, then right-click the
// browser source in OBS and choose Refresh.
window.CONTROLLER = {
  // Which controller to show. null = the first one found. 0, 1, 2, 3 = a specific slot.
  padIndex: null,

  // Color preset: "sakura" (cherry blossom pink), "stream" (blue to match the stream overlays) or "night" (black, pink glow).
  // You can also add ?theme=stream to the end of the browser source address to pick one per source.
  theme: "sakura",

  // Change any single color on top of the preset, for example:
  //   colors: { bodyTop: "#cfe8ff", bodyBottom: "#8fc1ff", pressed: "#0a4fb4" }
  // Names you can use: bodyTop, bodyBottom, panel (bumpers + guide panel), trigger, trigDark,
  // button, edge, well (stick sockets), metal, knurl, dish (stick top), pressed, pressedLight,
  // glow, petal, blossom, blossomCenter, branch, rim, rimLight, letterA/B/X/Y.
  colors: {},

  petals: true,             // petals burst out when you press a button
  bloom: true,              // a blossom opens under each press
  idlePetals: true,         // petals keep drifting over the controller
  petalDensity: 1.6,        // 0.5 = calm, 1 = normal, 1.6 = full, 2.5 = blizzard
  branches: true,           // blossom branches on the grips (they shed petals too)
  rimLight: true,           // thin light along the body edge
  backGlow: true,           // soft glow behind the controller
  classicLetters: true,     // green/red/blue/yellow A B X Y (false = white)
  deadzone: 0.08,           // ignore tiny stick wobble (0 to 0.3)
  dimWhenDisconnected: false, // true = fade the controller to 35% when no pad is found
  hideWhenDisconnected: false // true = hide it completely instead
};
