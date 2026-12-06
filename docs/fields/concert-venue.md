# Concert Venue
Sources: https://rejuvenation.wiki.gg/wiki/Concert_Venue and https://rejuvenation.wiki.gg/wiki/Fever_Pitch (indexed wiki checked 2026-12-04).

Hype is explicitly selected (No/Low/Hyped/Super), preserved by clone. Implements sound/named move boosts, extreme damage rolls, listed variable-power extrema, 80 BP Technician threshold, entry boosts, Normal Mimicry/Terrain Pulse, Hyper Voice Nature Power and Synthetic Seed's Special Attack + Helping Hand. Super Hype exposes a separate Previous uses input under each move. Enter successful consecutive uses before the current attack: 0 is the first attack, and the bonus caps at five previous uses. Changing the selected move resets its counter. The counter is ignored outside Super Hype and does not stack with the Metronome item.

Fever Pitch is a Fire-type special sound move targeting all adjacent Pokémon. Its selected volume (5–11) determines base power (40/50/65/70/85/100/130); No Hype forces 40 and Super Hype forces 130 before sound boosts. The calculator evaluates the selected outcome rather than averaging the random volume distribution. Using it clears the user's sleep.

Hyped and Super Hype clear sleep and suppress Comatose. Enable the side's pending Concert wake-up control to deduct one quarter maximum HP before the attack; leave it off when current HP already reflects that event. The pending control is consumed in the returned field state, and a Pokémon fainting from this damage cannot attack or receive another hit.

Hype changes after actions are not automatically simulated; select the current stage. Status moves, duration changes, field transitions and entry-triggered Hype changes use manual controls. Variable-power item moves still respect existing engine failure checks. Shelter uses separate shared controls where available.
