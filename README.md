# The Last Player — Nightmare Edition

Minecraft Bedrock mobile add-on source targeting **Bedrock 1.26.30 and later 1.26.x patch versions**.

## Current implementation

- Custom summonable entity: `thelastplayer:mystery_villager`.
- Standard vanilla Villager geometry and texture are still used. A custom visual texture has **not** been added yet.
- Creative spawn egg is configured through `is_spawnable: true` and the client entity's `spawn_egg` definition.
- Natural Overworld spawn rules are configured, with a higher relative weight for the village-area condition. Actual frequency depends on Bedrock's spawn rules and has not been tested in-game.
- Scripted behavior includes delayed activation, watching, staring, obstacle-based hiding attempts, fleeing, occasional distant villager sounds, and a sleep encounter.
- Manual summon: `/summon thelastplayer:mystery_villager`.

## Compatibility

The behavior pack uses stable `@minecraft/server` **2.8.0**. Microsoft lists this API version as shipped with Bedrock **1.26.30**. The declared minimum engine version is therefore 1.26.30, not 1.26.0. Earlier 1.26.x builds are not claimed as supported.

## Not implemented yet

- Custom Villager texture / progressive appearance change.
- Unique Villager house, haunted house, cemetery, and structure placement.
- Door, chest, bell, and light interactions.
- Shadow entity and additional randomized events.
- Full device-side testing, multiplayer testing, and packaged `.mcaddon`.

This repository contains source files. Static JSON and source checks do not replace testing inside Minecraft on an Android device.
