# Feature plan — The Last Player: Nightmare Edition

Target: Minecraft Bedrock Mobile, 1.26.x release family.

## Mystery Villager
- [x] Standard vanilla Villager appearance and texture.
- [x] Subtle idle movement, rare twitches, and sideways glances.
- [x] Natural spawn rule can run across the Overworld.
- [x] Separate village-near-player spawn condition has a higher weight, so encounters are biased toward villages without restricting all spawns to villages.\n- [x] Script-controlled Overworld spawn fallback: checks every 30 seconds, searches for a clear surface 20–32 blocks away, and enforces a 3-minute per-player cooldown after a successful appearance.
- [x] Basic flee response when a player approaches (component AI).
- [x] Scripted disappearance after a player stays within pursuit range for about three seconds.
- [ ] Random watching, hiding behind cover, stopping and looking back, and leading the player to clues.
- [ ] A unique Mystery Villager house, visually and structurally distinct from normal village houses.
- [ ] Scripted placement/discovery logic for the unique house.

## Existing foundation
- [x] Behavior Pack and Resource Pack manifests.
- [x] Custom summonable entity: `thelastplayer:mystery_villager`.
- [x] Basic wandering and occasional player-looking behavior.
- [x] Randomized animation controller for subtle unsettling movements.
- [x] Overworld spawning with a stronger village-area spawn condition.

## Not implemented yet
- [ ] Full randomized stalker state machine reacting to player actions.
- [x] Abrupt disappearance after sustained pursuit (scripted).\n- [ ] Obstacle-based hiding and reappearance at a new location.
- [ ] Door interaction, entering player homes, window encounters, and sleep appearances.
- [ ] Chest interaction and item theft.
- [ ] Bell, light, sound, and environmental clues.
- [ ] Unique Mystery Villager house structure and discovery sequence.
- [ ] Haunted house and cemetery structures / placement.
- [ ] Shadow entity and rare encounters.
- [ ] Haunted-house escalation and randomized secret events.
- [ ] Mobile performance, multiplayer, and save/reload testing for automatic spawning.
- [ ] Package as an installable `.mcaddon`.

## Compatibility
The script dependency uses stable `@minecraft/server` 2.8.0, which is available from Bedrock 1.26.30. The behavior pack therefore declares minimum engine version 1.26.30. Source files still require in-game validation on supported 1.26.x patch builds.

The spawn rule uses the documented player-in-village filter as an additional weighted condition. The general Overworld condition remains active, so the entity is not village-exclusive. Relative spawn weights do not guarantee an exact number or schedule of encounters. A script-controlled fallback also attempts to spawn one Mystery Villager near each player in the Overworld when none is already within 64 blocks. It searches loaded chunks for a clear surface 20–32 blocks away and applies a 3-minute cooldown after success. This logic is source-implemented but still requires in-game testing.

Automatic structure placement requires structure assets and valid feature/feature-rule definitions or a compatible scripted placement system. A supplied `.mcstructure` can be integrated after its format and placement requirements are checked.

## Test command
`/summon thelastplayer:mystery_villager`

This repository contains source files and is not yet a tested, install-ready add-on.