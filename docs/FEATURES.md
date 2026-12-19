# Feature plan — The Last Player: Nightmare Edition

Target: Minecraft Bedrock Mobile, 1.26.x release family.

## Mystery Villager
- [x] Standard vanilla Villager appearance and texture.
- [x] Subtle idle movement, rare twitches, and sideways glances.
- [x] Natural spawn rule can run across the Overworld.
- [x] Separate village-near-player spawn condition has a higher weight, so encounters are biased toward villages without restricting all spawns to villages.
- [x] Basic flee response when a player approaches (component AI).
- [ ] Scripted vanish-after-being-followed event; the current flee goal only makes it run away and does not guarantee a disappearance.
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
- [ ] Vanish/disappear event after pursuit and obstacle-based hiding.
- [ ] Door interaction, entering player homes, window encounters, and sleep appearances.
- [ ] Chest interaction and item theft.
- [ ] Bell, light, sound, and environmental clues.
- [ ] Unique Mystery Villager house structure and discovery sequence.
- [ ] Haunted house and cemetery structures / placement.
- [ ] Shadow entity and rare encounters.
- [ ] Haunted-house escalation and randomized secret events.
- [ ] Mobile performance, multiplayer, and save/reload testing.
- [ ] Package as an installable `.mcaddon`.

## Compatibility
Bedrock 1.26.x is a release family, not one single API target. The packs declare minimum engine version 1.26.0. Source files still require in-game validation on the supported 1.26.x patch builds.

The spawn rule uses the documented player-in-village filter as an additional weighted condition. The general Overworld condition remains active, so the entity is not village-exclusive. Relative spawn weights do not guarantee an exact number or schedule of encounters.

Automatic structure placement requires structure assets and valid feature/feature-rule definitions or a compatible scripted placement system. A supplied `.mcstructure` can be integrated after its format and placement requirements are checked.

## Test command
`/summon thelastplayer:mystery_villager`

This repository contains source files and is not yet a tested, install-ready add-on.