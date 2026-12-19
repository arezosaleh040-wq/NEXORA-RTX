# Feature plan — The Last Player: Nightmare Edition

Target: Minecraft Bedrock Mobile, 1.26.x release family.

## Mystery Villager appearance and animation
- [x] Keep the standard vanilla Villager model and texture. No black eyes, pale skin, torn clothes, or monster redesign.
- [x] Add subtle idle head/body movement.
- [x] Add occasional brief head twitches and slow sideways glances through a randomized animation controller.
- [x] Preserve summon ID: `/summon thelastplayer:mystery_villager`.
- [ ] Verify animation bone names and controller behavior in Bedrock 1.26.x builds.
- [ ] Add contextual animations (stare, turn away, flee) after the behavior script is implemented.

## Existing foundation
- [x] Behavior Pack and Resource Pack manifests.
- [x] Custom summonable entity identifier.
- [x] Basic wandering and occasional player-looking behavior.
- [x] Low-weight surface spawn rule with a dark-brightness condition.

## Not implemented yet
- [ ] Randomized stalker AI reacting to player actions.
- [ ] Hide/peek/run-away/disappear-behind-obstacles behaviors.
- [ ] Door interaction, entering player homes, window encounters, and sleep appearances.
- [ ] Chest interaction and item theft.
- [ ] Bell, light, sound, and environmental clues.
- [ ] Mystery Villager house, haunted house, and cemetery structures.
- [ ] Village structure generation.
- [ ] Shadow entity and rare encounters.
- [ ] Haunted-house escalation and randomized secret events.
- [ ] Mobile performance, multiplayer, and save/reload testing.
- [ ] Package as an installable `.mcaddon`.

## Compatibility
Bedrock 1.26.x is a release family, not one single API target. The packs declare minimum engine version 1.26.0. This source has not yet been runtime-tested against every 1.26.x patch. Feature/API dependencies must be selected against the oldest patch build supported.

Automatic structure placement requires structure assets and valid feature/feature-rule definitions; it cannot be achieved by the entity spawn rule alone. A supplied `.mcstructure` can be integrated after its format and placement requirements are checked.

## Test command
`/summon thelastplayer:mystery_villager`

This repository contains source files and is not yet a tested, install-ready add-on.