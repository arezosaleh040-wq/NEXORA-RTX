# The Last Player — Nightmare Edition

Minecraft Bedrock Mobile horror add-on targeting the **1.26.x release family**.

## Mystery Villager
The Mystery Villager keeps the standard vanilla Villager model and texture. Its mystery comes from subtle randomized animations and unusual behavior.

- Can spawn across the Overworld.
- Has an additional, higher-weight spawn condition when a player is near a village, making village encounters more likely without limiting all appearances to villages.
- Has a basic flee response when approached.
- Has subtle idle movement, rare head twitches, and occasional sideways glances.
- Manual summon: `/summon thelastplayer:mystery_villager`.

The flee component makes it run away; a scripted vanish-on-pursuit sequence is still pending.

## Unique house
The Mystery Villager is intended to have a separate, recognizable house unlike ordinary village homes. The structure and discovery behavior are not implemented yet.

## Project layout
- `behavior_pack/` — entity behavior and spawn rules.
- `resource_pack/` — standard Villager appearance and animation controller.
- `docs/FEATURES.md` — implementation checklist and compatibility notes.

## Status
This is source code, not a packaged or runtime-tested `.mcaddon`. The stalker AI, vanish event, unique house, haunted house, cemetery, Shadow, sleep encounters, and secret events remain in the implementation plan.

## Compatibility
Target: Minecraft Bedrock **1.26.x** on mobile. Exact compatibility must be verified on the intended 1.26.x patch builds.
