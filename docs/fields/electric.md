# Electric Terrain (UI and engine: Electric)

Reference: https://rejuvenation.wiki.gg/wiki/Electric_Terrain (v14, checked 2026-11-29).

This commit updates Transistor, Battery, Teravolt, Plus/Minus, Hadron Engine,
Quark Drive, Quick Feet and Steadfast; adds the missing Hydro Vortex, Wildbolt
Storm and Psyblade power bonuses; fixes Surge Surfer applying twice; fixes
secondary Electric typing triggering absorption; implements electrified Spikes,
Volt Absorb recovery, Thunder Cage trapping, Wild Charge recoil removal and
Parabolic Charge recovery. Focus Punch correctly returns zero damage.

The overlay selector represents an already-active Electric overlay. It preserves
the underlying field and uses the reduced Electric boost. Use the existing stat
stage controls for switch-in and end-of-turn boosts. The calculator does not
advance terrain timers or simulate turns.

Regression tests: `calc/src/test/electric-field.test.ts`.
