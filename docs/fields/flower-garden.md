# Flower Garden (stages 1–5)

Source: https://rejuvenation.wiki.gg/wiki/Flower_Garden (checked 2026-11-30).

Implements stage-specific Bug/Grass/Fire modifiers, Grass damage protection,
Cut's Grass effectiveness, Flower Veil bearer/ally protection, automatic Flower
Gift and Overgrow/Swarm thresholds, Ingrain/Synthetic Seed healing, Mimicry,
Nature Power and stage-5 Petal move spread targeting. Existing stage-specific
Infestation and Chlorophyll rules match the canonical page.

The canonical `/Flower_Garden` page gives stage-3 Overgrow 1.6, floral attacks
1.2, Infestation 1/6, Ingrain 1/8 and Chlorophyll only from stage 4. Search
results for the alternate `/Flower_Garden_Field` URL show conflicting values
apparently copied from stage 4; this implementation follows the canonical URL.

Select the stage after any field growth/shrink event; the calculator does not
advance a battle. Use stat controls for Growth/Flower Shield etc. Shared
Use the explicit active Shelter type selector for Shelter. Enable the shared transition control on the hit that changes the base field; turn history is not simulated.
