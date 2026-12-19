# Feature plan — The Last Player: Nightmare Edition

Target platform: Minecraft Bedrock Mobile, 1.26.x family.

## Implemented in this first source commit
- [x] Behavior Pack and Resource Pack manifests.
- [x] Custom summonable entity identifier: `thelastplayer:mystery_villager`.
- [x] Basic wandering and occasional player-looking behavior.
- [x] Low-weight surface spawn rule with a dark-brightness condition.
- [ ] In-game validation across 1.26.x patch builds.

## Not implemented yet
- [ ] Randomized stalker state machine reacting to player distance, following, ignoring, and returning home.
- [ ] Hide/peek/run-away/disappear-behind-obstacles behaviors.
- [ ] Door interaction, entering player homes, window encounters, and sleep-time appearances.
- [ ] Chest interaction and item theft.
- [ ] Village bell, light, sound, and other environmental clues.
- [ ] Mystery Villager house, haunted house, and cemetery structures.
- [ ] Structure placement in villages / world generation.
- [ ] Shadow entity and rare encounter logic.
- [ ] Haunted-house escalation, atmosphere effects, and non-repeating secret events.
- [ ] Mobile performance, multiplayer, and save/reload testing.

## Compatibility and design constraints
Bedrock 1.26.x is a release family, not one single API target. The Script API dependency must be chosen based on the oldest patch build supported. The first commit intentionally uses data-driven entity components and does not declare a Script API dependency yet.

Automatic structure placement requires structure assets and valid feature/feature-rule definitions; it cannot be achieved by the entity spawn rule alone. A supplied `.mcstructure` file can be integrated after its format and placement requirements are checked.

## Test command
`/summon thelastplayer:mystery_villager`

Test in a disposable Creative world with both packs enabled. This prototype is source code only and has not yet been packaged or runtime-tested.