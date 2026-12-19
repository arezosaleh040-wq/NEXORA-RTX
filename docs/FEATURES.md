# Feature status — The Last Player: Nightmare Edition

Target: Minecraft Bedrock Mobile, **1.26.30+ within the 1.26.x family**.

## Implemented in source

- [x] Custom entity identifier: `thelastplayer:mystery_villager`.
- [x] Vanilla Villager geometry and texture (appearance is not yet custom).
- [x] Spawnable and summonable entity flags.
- [x] Spawn egg color definition in the client entity.
- [x] Natural Overworld spawn rules, including a weighted village-near-player condition.
- [x] Basic wandering, player looking, and randomized idle/twitch/glance/stare animation controller.
- [x] Scripted delayed activation, staring, watching, obstacle-based hiding attempts, fleeing, and occasional displaced villager sounds.
- [x] Sleep encounter that places the entity near a sleeping player and moves it away later.
- [x] Manual test command: `/summon thelastplayer:mystery_villager`.

## Still to build

- [ ] Custom texture and a staged visual transformation.
- [ ] Unique Mystery Villager house and discovery sequence.
- [ ] Haunted house and cemetery structures and placement rules.
- [ ] Door interaction, entering player homes, and window encounters.
- [ ] Chest interaction and item theft.
- [ ] Bell and light interactions.
- [ ] Shadow entity and additional randomized events.
- [ ] Mobile performance, multiplayer, save/reload, and natural-spawn testing.
- [ ] Final installable `.mcaddon` package and Android installation test.

## Compatibility

The behavior pack declares stable `@minecraft/server` 2.8.0 and minimum engine version 1.26.30. Microsoft’s Bedrock 1.26.30 creator notes identify `@minecraft/server` v2.8.0 as shipped in that release. Earlier 1.26.x versions are not claimed as supported.

Natural spawn weights do not guarantee an exact number or schedule of encounters. The source must be tested in the target game build to confirm actual spawning, script APIs, animation rendering, and spawn egg behavior.

## Validation status

JSON syntax and repository structure can be checked statically. Runtime behavior has **not** been tested inside Minecraft on Android, so this project is not yet labeled as fully tested.
