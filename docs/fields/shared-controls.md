# Shared field controls

Sources checked 2026-12-04: https://rejuvenation.wiki.gg/wiki/Rocky_Field and https://rejuvenation.wiki.gg/wiki/New_World

Select each side's active Shelter type to halve incoming damage of that primary move type. Inactive is the default. This records the already-active protection and does not simulate using Shelter, its Defense boosts, duration, or choosing its type. Select the type corresponding to the actual field or overlay when Shelter activated; New World uses Dark rather than its random Mimicry type. The selected type persists when cloning field state and works independently of later field changes. Field-added secondary types alone do not activate the reduction.

The Rocky Substitute checkbox records an existing Substitute for Rocky Field's Bulletproof effect. It blocks bullet moves on Rocky Field even without positive Defense stages. Hotshot bypasses the field-granted protection. This does not model Substitute HP or damage interception on other fields.

## Field transition damage

Source: https://rejuvenation.wiki.gg/wiki/Field_Effect (checked 2026-12-05), with transition lists checked against Cave, Murkwater Surface, Factory and Short-Circuit field pages.

Enable **Attack changes the base field (1.3×)** only for the damaging attack that actually transforms the base field. This multiplies base power once, alongside intrinsic field bonuses and before ability/item modifiers. It replaces unconditional transition-only multipliers throughout the field tables. Intrinsic modifiers, including Murkwater Electric power, Crystal light attacks, and Short-Circuit Dark/Ghost moves, remain independent. For example, Factory Discharge is 96 BP normally and 124.8 BP when it changes the field; Cave Power Gem is 120 BP normally and 156 BP on a transition.

Leave the control disabled for overlay removal alone (Defog, Ice Spinner or Steel Roller), a buildup hit that does not yet transform the field, or an attack prevented from transforming the field. Fixed damage and failed attacks do not gain the boost. The control records the selected event; it does not validate eligibility, count prior moves, check all weather/history requirements, or automatically select the next field. Select the resulting field manually for the next calculation. For a move with multiple hits, this represents one selected field state for the calculation; transitions between individual hits are not simulated.
