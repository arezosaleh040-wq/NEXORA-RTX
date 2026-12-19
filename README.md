# The Last Player — Nightmare Edition

A Minecraft Bedrock Edition mobile horror add-on project for the **1.26.x release family**.

> Compatibility note: Bedrock add-on compatibility is determined by the exact game build, content format versions, and Script API module versions. This repository starts with a conservative data-driven foundation. It is not yet a tested, install-ready `.mcaddon`; each feature must be implemented and tested in the target 1.26.x builds.

## Project layout
- `behavior_pack/` — custom entity behavior and spawn rules.
- `resource_pack/` — custom entity client definition and visual assets.
- `docs/FEATURES.md` — requested feature checklist and implementation notes.

## Current prototype
- Registers `thelastplayer:mystery_villager`.
- Adds a night-biased natural spawn rule.
- Gives the entity basic wandering, player-looking, and random-looking behavior.
- Keeps the requested manual summon identifier: `/summon thelastplayer:mystery_villager`.

## Planned systems
The stalking state machine, sleep encounters, house/haunted-house/cemetery structures, Shadow, sound cues, chest interactions, and randomized secret events are **not implemented yet**. They need additional scripting, structure assets, and in-game validation.

## Install / test
Import the completed `.mcaddon` into Minecraft Bedrock, enable both packs in a test world, and verify the custom summon command. This repository currently contains source files, not a packaged add-on.

## Compatibility
Target: Minecraft Bedrock **1.26.x** on mobile. Do not assume every 1.26.x patch has identical Script API support. The eventual script module dependency must be selected against the oldest 1.26.x build we decide to support.