# Field coverage

These notes describe the damage-calculator scope of each implemented field, including inputs needed for effects that depend on prior turns. Regression suites cover selected damage interactions; they do not claim to simulate every battle event.

The current completion pass adds dedicated rules/tests for [Back Alley](back-alley.md), [City](city.md), [Dragon's Den](dragons-den.md) and [Deep Earth](deep-earth.md). Refer to each note for manual state and status-effect limits.

Mirror Arena remains a legacy option for older scenarios. The [wiki's Mirror Arena page](https://rejuvenation.wiki.gg/wiki/Mirror_Arena) explicitly says it was removed in V13.5 (checked 2026-12-04); it is excluded from current-v14 completeness claims even though the navigation list still includes it.

## Website controls

The field panel contains field selections only. Concert Venue uses No/Low/Hyped/Super stage buttons, like Short-Circuit and Flower Garden. Extra move, ability, and event-state inputs were removed from this panel; the engine still accepts these optional states through its API. The website uses their defaults unless an existing control supplies them. Fever Pitch defaults to volume 8, with Concert stage extrema applied automatically.
