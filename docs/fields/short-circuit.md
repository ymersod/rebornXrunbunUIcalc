# Short-Circuit Field

Source: https://rejuvenation.wiki.gg/wiki/Short-Circuit_Field (v14, checked 2026-12-01).

The existing five field choices select the current cycle multiplier. Electric overlay forces 2x without another overlay bonus. Implements current move bonuses, Steel Beam's documented 1.667x and Electric subtyping/full-HP recoil, actual Discharge Nature Power, Mimicry, Download, Defragment and special-only Plus/Minus. Retains Galvanize, Surge Surfer, seed defense/Magnet Rise and Volt Absorb end-turn healing.

Cycle advancement, post-hit absorption healing/stat boosts, status moves and turn timers are not simulated; set subsequent-turn stages manually. Shelter uses the explicit active Shelter type selector. Enable the shared transition control on the hit that changes the base field.

Validation: short-circuit-field.test.ts; TypeScript compile.
