import { world, system } from "@minecraft/server";

const ENTITY_ID = "thelastplayer:mystery_villager";
const nearbyTicks = new Map();
const CHECK_INTERVAL = 10;
const REQUIRED_CHECKS = 6;
const PURSUIT_RADIUS = 10;

function distanceSquared(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return dx * dx + dy * dy + dz * dz;
}

// A player who keeps close to the Mystery Villager for about three seconds
// triggers a quiet disappearance. The entity is removed without particles,
// loot, or a death animation so the moment feels abrupt.
system.runInterval(() => {
  for (const dimensionId of ["overworld", "nether", "the_end"]) {
    let dimension;
    try {
      dimension = world.getDimension(dimensionId);
    } catch {
      continue;
    }

    let entities = [];
    let players = [];
    try {
      entities = dimension.getEntities({ type: ENTITY_ID });
      players = dimension.getPlayers();
    } catch {
      continue;
    }

    for (const entity of entities) {
      let closestDistance = Number.POSITIVE_INFINITY;

      for (const player of players) {
        const d2 = distanceSquared(entity.location, player.location);
        if (d2 < closestDistance) closestDistance = d2;
      }

      const key = entity.id;
      if (closestDistance <= PURSUIT_RADIUS * PURSUIT_RADIUS) {
        const count = (nearbyTicks.get(key) ?? 0) + 1;
        nearbyTicks.set(key, count);

        if (count >= REQUIRED_CHECKS) {
          nearbyTicks.delete(key);
          try {
            entity.remove();
          } catch {
            // The entity may already have despawned or become invalid.
          }
        }
      } else {
        nearbyTicks.delete(key);
      }
    }
  }
}, CHECK_INTERVAL);
