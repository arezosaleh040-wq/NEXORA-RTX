# The Last Player — Nightmare Edition

Minecraft Bedrock Mobile horror add-on targeting the **1.26.x release family**.

## Mystery Villager
The Mystery Villager keeps the standard vanilla Villager model and texture. Its mystery comes from subtle randomized animations and unusual behavior.

- Can spawn across the Overworld.
- Has an additional, higher-weight spawn condition when a player is near a village, making village encounters more likely without limiting all appearances to villages.
- Has a basic flee response when approached.\n- If a player keeps pursuing it nearby for about three seconds, it abruptly disappears.
- Has subtle idle movement, rare head twitches, and occasional sideways glances.
- Manual summon: `/summon thelastplayer:mystery_villager`.

The behavior pack includes a scripted disappearance after sustained close pursuit. It does not yet respawn at a different location.

## Unique house
The Mystery Villager is intended to have a separate, recognizable house unlike ordinary village homes. The structure and discovery behavior are not implemented yet.

## Project layout
- `behavior_pack/` — entity behavior and spawn rules.
- `resource_pack/` — standard Villager appearance and animation controller.
- `docs/FEATURES.md` — implementation checklist and compatibility notes.

## Status
This is source code, not a packaged or runtime-tested `.mcaddon`. Advanced stalker behavior, the unique house, haunted house, cemetery, Shadow, sleep encounters, and secret events remain in the implementation plan. The script uses stable `@minecraft/server` 2.8.0 and requires Bedrock 1.26.30 or later.

## Compatibility
Target: Minecraft Bedrock **1.26.x** on mobile. Exact compatibility must be verified on the intended 1.26.x patch builds.
