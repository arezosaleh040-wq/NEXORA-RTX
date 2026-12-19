import { world, system } from "@minecraft/server";

const ENTITY_ID = "thelastplayer:mystery_villager";
const nearbyTicks = new Map();
const nextSpawnTickByPlayer = new Map();

const CHECK_INTERVAL = 10;
const REQUIRED_CHECKS = 6;
const PURSUIT_RADIUS = 10;

const AUTO_SPAWN_INTERVAL = 20 * 30; // Check every 30 seconds.
const SPAWN_COOLDOWN = 20 * 180; // One successful appearance per player every 3 minutes.
const RETRY_DELAY = 20 * 30;
const EXISTING_ENTITY_RADIUS = 64;

function distanceSquared(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return dx * dx + dy * dy + dz * dz;
}

// Find a clear surface position 20–32 blocks from the player.
// Only already-loaded chunks are considered.
function findSpawnLocation(dimension, playerLocation) {
  for (let attempt = 0; attempt < 10; attempt++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 20 + Math.random() * 12;
    const x = Math.floor(playerLocation.x + Math.cos(angle) * distance);
    const z = Math.floor(playerLocation.z + Math.sin(angle) * distance);
    const probe = { x: x + 0.5, y: playerLocation.y, z: z + 0.5 };

    try {
      if (!dimension.isChunkLoaded(probe)) continue;

      const surface = dimension.getTopmostBlock({ x, z });
      if (!surface) continue;

      const y = surface.location.y;
      const above = dimension.getBlock({ x, y: y + 1, z });
      const above2 = dimension.getBlock({ x, y: y + 2, z });
      if (!above?.isAir || !above2?.isAir) continue;

      const typeId = surface.typeId;
      if (
        typeId.includes("water") ||
        typeId.includes("lava") ||
        typeId.includes("leaves") ||
        typeId.includes("cactus") ||
        typeId.includes("fire") ||
        typeId.includes("magma") ||
        typeId.includes("campfire")
      ) continue;

      return { x: x + 0.5, y: y + 1, z: z + 0.5 };
    } catch {
      // Skip unloaded or unsuitable candidate locations.
    }
  }

  return undefined;
}

// Automatic Overworld appearances. The script is a reliable fallback to
// natural spawn rules, which can be limited by light, spawn weight and caps.
let spawnClock = 0;
system.runInterval(() => {
  spawnClock += AUTO_SPAWN_INTERVAL;

  let overworld;
  let players;
  try {
    overworld = world.getDimension("overworld");
    players = overworld.getPlayers();
  } catch {
    return;
  }

  for (const player of players) {
    try {
      const playerId = player.id;
      const nextAllowed = nextSpawnTickByPlayer.get(playerId) ?? 0;
      if (spawnClock < nextAllowed) continue;

      const nearby = overworld.getEntities({
        type: ENTITY_ID,
        location: player.location,
        maxDistance: EXISTING_ENTITY_RADIUS
      });

      if (nearby.length > 0) {
        nextSpawnTickByPlayer.set(playerId, spawnClock + RETRY_DELAY);
        continue;
      }

      const location = findSpawnLocation(overworld, player.location);
      if (!location) {
        nextSpawnTickByPlayer.set(playerId, spawnClock + RETRY_DELAY);
        continue;
      }

      overworld.spawnEntity(ENTITY_ID, location);
      nextSpawnTickByPlayer.set(playerId, spawnClock + SPAWN_COOLDOWN);
    } catch {
      // A player may leave or a chunk may unload while this check runs.
      nextSpawnTickByPlayer.set(player.id, spawnClock + RETRY_DELAY);
    }
  }
}, AUTO_SPAWN_INTERVAL);

// A player who keeps close to the Mystery Villager for about three seconds
// triggers a quiet disappearance.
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
