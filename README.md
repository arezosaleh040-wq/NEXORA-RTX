# The Last Player — Nightmare Edition

A Minecraft Bedrock Edition mobile horror add-on targeting the **1.26.x release family**.

## Mystery Villager
The Mystery Villager keeps the **ordinary vanilla Villager appearance**: standard model and texture, with no monster-face redesign. Its unsettling character comes from restrained randomized animations:
- barely noticeable idle head/body movement;
- rare short head twitches;
- occasional slow sideways glances, as if it noticed something behind it.

Manual summon:
```mcfunction
/summon thelastplayer:mystery_villager
```

## Project layout
- `behavior_pack/` — entity behavior and spawn rules.
- `resource_pack/` — standard Villager appearance and custom animation controller.
- `docs/FEATURES.md` — implementation checklist and compatibility notes.

## Current status
The ordinary-looking Villager and its first animation pass are in the source repository. The animations and entity setup still require in-game validation on Bedrock 1.26.x. The larger horror systems (stalking AI, sleep encounters, structures, cemetery, Shadow, chest events, and randomized secrets) are not implemented yet.

## Compatibility
Target: Minecraft Bedrock **1.26.x** on mobile. Bedrock patch builds can differ in supported content/API versions. This repository is source code, not yet a packaged or runtime-tested `.mcaddon`.
