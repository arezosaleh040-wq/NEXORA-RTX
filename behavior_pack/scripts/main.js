import { world, system } from "@minecraft/server";

const ENTITY_ID = "thelastplayer:mystery_villager";
const nearbyTicks = new Map();
const nextSpawnTickByPlayer = new Map();
const sleepEvents = new Map();
const entityMood = new Map();
const firstSeenTick = new Map();
const awakenedEntities = new Set();

const AUTO_SPAWN_INTERVAL = 20 * 30;
const SPAWN_COOLDOWN = 20 * 180;
const RETRY_DELAY = 20 * 30;
const EXISTING_ENTITY_RADIUS = 64;
const AI_INTERVAL = 20;
const PURSUIT_RADIUS = 8;
const REQUIRED_CLOSE_CHECKS = 6;

function distanceSquared(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return dx * dx + dy * dy + dz * dz;
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function findSurface(dimension, x, z) {
  try {
    const probe = { x: x + 0.5, y: 80, z: z + 0.5 };
    if (!dimension.isChunkLoaded(probe)) return undefined;
    const surface = dimension.getTopmostBlock({ x, z });
    if (!surface) return undefined;
    const y = surface.location.y;
    const above = dimension.getBlock({ x, y: y + 1, z });
    const above2 = dimension.getBlock({ x, y: y + 2, z });
    if (!above?.isAir || !above2?.isAir) return undefined;

    const typeId = surface.typeId;
    const unsafe = ["water", "lava", "leaves", "cactus", "fire", "magma", "campfire"];
    if (unsafe.some((part) => typeId.includes(part))) return undefined;
    return { x: x + 0.5, y: y + 1, z: z + 0.5 };
  } catch {
    return undefined;
  }
}

function findSpawnLocation(dimension, origin, minDistance = 20, maxDistance = 32) {
  for (let attempt = 0; attempt < 14; attempt++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = randomBetween(minDistance, maxDistance);
    const x = Math.floor(origin.x + Math.cos(angle) * distance);
    const z = Math.floor(origin.z + Math.sin(angle) * distance);
    const location = findSurface(dimension, x, z);
    if (location) return location;
  }
  return undefined;
}

function nearestPlayer(entity, maxDistance = 40) {
  let nearest;
  let best = maxDistance * maxDistance;
  for (const player of entity.dimension.getPlayers()) {
    const d2 = distanceSquared(entity.location, player.location);
    if (d2 < best) {
      best = d2;
      nearest = player;
    }
  }
  return nearest ? { player: nearest, distanceSquared: best } : undefined;
}

function safeLook(entity, location) {
  try { entity.lookAt(location); } catch { /* entity may have unloaded */ }
}

function safeRemove(entity) {
  try { entity.remove(); } catch { /* entity may already be gone */ }
}

function isPlayerLookingAt(player, entity) {
  try {
    return player.getEntitiesFromViewDirection({ maxDistance: 40 })
      .some((hit) => hit.entity.id === entity.id);
  } catch {
    return false;
  }
}

// Find a safe position where a solid block lies between the player and villager.
// This makes the villager duck behind an actual tree, wall or house corner.
function findHidingSpot(dimension, playerLocation, currentLocation) {
  for (let attempt = 0; attempt < 22; attempt++) {
    const angle = (Math.PI * 2 * attempt) / 22 + randomBetween(-0.18, 0.18);
    const distance = randomBetween(7, 13);
    const x = Math.floor(playerLocation.x + Math.cos(angle) * distance);
    const z = Math.floor(playerLocation.z + Math.sin(angle) * distance);
    const candidate = findSurface(dimension, x, z);
    if (!candidate) continue;
    if (distanceSquared(candidate, currentLocation) < 9) continue;

    const dx = candidate.x - playerLocation.x;
    const dy = (candidate.y + 0.8) - (playerLocation.y + 1.5);
    const dz = candidate.z - playerLocation.z;
    const length = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const steps = Math.max(3, Math.floor(length * 2));
    let blocked = false;

    for (let step = 2; step < steps - 1; step++) {
      const t = step / steps;
      const bx = Math.floor(playerLocation.x + dx * t);
      const by = Math.floor(playerLocation.y + 1.5 + dy * t);
      const bz = Math.floor(playerLocation.z + dz * t);
      try {
        const block = dimension.getBlock({ x: bx, y: by, z: bz });
        if (block && !block.isAir && !block.typeId.includes("leaves") &&
            !block.typeId.includes("glass") && !block.typeId.includes("water")) {
          blocked = true;
          break;
        }
      } catch {
        // Ignore unloaded ray samples.
      }
    }

    if (blocked) return candidate;
  }
  return undefined;
}

function hideFromPlayer(entity, player) {
  const spot = findHidingSpot(entity.dimension, player.location, entity.location);
  if (!spot) return false;
  try {
    entity.clearVelocity();
    return entity.tryTeleport(spot, { facingLocation: player.location });
  } catch {
    return false;
  }
}

// Automatic Overworld appearances. The spawn position is selected only from
// chunks that are already loaded, so this does not force distant chunk loads.
let spawnClock = 0;
system.runInterval(() => {
  spawnClock += AUTO_SPAWN_INTERVAL;
  let overworld;
  try {
    overworld = world.getDimension("overworld");
  } catch {
    return;
  }

  for (const player of overworld.getPlayers()) {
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
      nextSpawnTickByPlayer.set(player.id, spawnClock + RETRY_DELAY);
    }
  }
}, AUTO_SPAWN_INTERVAL);

// Small, randomized behavior loop: watching, staring, fleeing and vanishing
// to a new nearby position when the player gets too close for too long.
system.runInterval(() => {
  for (const dimensionId of ["overworld", "nether", "the_end"]) {
    let dimension;
    try {
      dimension = world.getDimension(dimensionId);
    } catch {
      continue;
    }

    let entities = [];
    try { entities = dimension.getEntities({ type: ENTITY_ID }); } catch { continue; }

    for (const entity of entities) {
      try {
        const key = entity.id;
        const nearby = nearestPlayer(entity, 36);
        if (!nearby) {
          entityMood.delete(key);
          nearbyTicks.delete(key);
          firstSeenTick.delete(key);
          awakenedEntities.delete(key);
          continue;
        }

        const player = nearby.player;
        const d2 = nearby.distanceSquared;
        const beingWatched = isPlayerLookingAt(player, entity);
        const now = system.currentTick;
        if (!firstSeenTick.has(key)) firstSeenTick.set(key, now);

        // A newly spawned figure acts like an ordinary villager for six seconds.
        // It only enters its horror behavior after the player notices it or gets close.
        if (now - firstSeenTick.get(key) < 120) continue;
        if (!awakenedEntities.has(key)) {
          if (!beingWatched && d2 > 10 * 10) continue;
          awakenedEntities.add(key);
          const dx = entity.location.x - player.location.x;
          const dz = entity.location.z - player.location.z;
          const length = Math.max(0.01, Math.sqrt(dx * dx + dz * dz));
          try {
            entity.applyImpulse({
              x: (dx / length) * 0.34,
              y: 0.08,
              z: (dz / length) * 0.34
            });
            dimension.playSound("mob.villager.no", entity.location, {
              volume: 0.85,
              pitch: 0.55
            });
          } catch { /* optional scare cue */ }
          entityMood.set(key, { mode: "watch", until: now + 35 });
          continue;
        }

        // If the player catches sight of it, try to move behind a real obstacle.
        // If no cover exists, it makes a quick retreat instead of vanishing.
        if (beingWatched && d2 > 5 * 5 && Math.random() < 0.72) {
          const hid = hideFromPlayer(entity, player);
          if (hid) {
            nearbyTicks.delete(key);
            entityMood.set(key, { mode: "hidden", until: system.currentTick + Math.floor(randomBetween(50, 100)) });
            continue;
          }
        }

        if (d2 <= PURSUIT_RADIUS * PURSUIT_RADIUS) {
          const closeCount = (nearbyTicks.get(key) ?? 0) + 1;
          nearbyTicks.set(key, closeCount);

          // Flee more strongly if the player is sprinting or keeps following.
          if (player.isSprinting || closeCount >= 2) {
            const dx = entity.location.x - player.location.x;
            const dz = entity.location.z - player.location.z;
            const length = Math.max(0.01, Math.sqrt(dx * dx + dz * dz));
            entity.applyImpulse({
              x: (dx / length) * 0.22,
              y: 0.04,
              z: (dz / length) * 0.22
            });
          }

          if (closeCount >= REQUIRED_CLOSE_CHECKS) {
            const escapeSpot = findSpawnLocation(dimension, player.location, 16, 25);
            nearbyTicks.delete(key);
            if (escapeSpot) {
              entity.teleport(escapeSpot, { facingLocation: player.location });
              entityMood.set(key, { mode: "watch", until: system.currentTick + 80 });
            } else {
              safeRemove(entity);
            }
          }
          continue;
        }

        nearbyTicks.delete(key);
        const mood = entityMood.get(key);
        const now = system.currentTick;

        if (mood && now < mood.until) {
          if (mood.mode === "stare" || mood.mode === "watch" || mood.mode === "hidden") {
            entity.clearVelocity();
            safeLook(entity, player.location);
          }
          continue;
        }

        // Re-roll behavior after each short mood, so it does not follow a loop.
        const roll = Math.random();
        if (roll < 0.22) {
          entityMood.set(key, { mode: "stare", until: now + Math.floor(randomBetween(50, 100)) });
          entity.clearVelocity();
          safeLook(entity, player.location);
        } else if (roll < 0.42) {
          entityMood.set(key, { mode: "watch", until: now + Math.floor(randomBetween(70, 150)) });
          safeLook(entity, player.location);
        } else if (roll < 0.52 && d2 < 24 * 24) {
          // Play the clue at a separate nearby point, not at the player's camera.
          const soundLocation = {
            x: player.location.x + randomBetween(-9, 9),
            y: player.location.y,
            z: player.location.z + randomBetween(-9, 9)
          };
          try {
            dimension.playSound("mob.villager.idle", soundLocation, {
              volume: 0.5,
              pitch: 0.62
            });
          } catch { /* optional sound */ }
          entityMood.set(key, { mode: "wander", until: now + 100 });
        } else {
          // When the player is not looking, it sometimes edges closer, then stops.
          if (!beingWatched && d2 > 12 * 12 && d2 < 34 * 34 && Math.random() < 0.48) {
            const dx = player.location.x - entity.location.x;
            const dz = player.location.z - entity.location.z;
            const length = Math.max(0.01, Math.sqrt(dx * dx + dz * dz));
            entity.applyImpulse({ x: (dx / length) * 0.055, y: 0, z: (dz / length) * 0.055 });
          }
          entityMood.set(key, { mode: "wander", until: now + Math.floor(randomBetween(100, 180)) });
        }
      } catch {
        // Ignore an entity that unloads during its behavior update.
      }
    }
  }
}, AI_INTERVAL);

// Sleep encounter: the villager stays nearby for a short interval, watches,
// then moves away before the player wakes. It does not pop out instantly.
system.runInterval(() => {
  let overworld;
  try { overworld = world.getDimension("overworld"); } catch { return; }

  for (const player of overworld.getPlayers()) {
    const state = sleepEvents.get(player.id);
    let sleeping = false;
    try { sleeping = player.isSleeping; } catch { /* player may be leaving */ }

    if (sleeping && !state) {
      const location = findSpawnLocation(overworld, player.location, 4, 7);
      if (!location) continue;
      try {
        const entity = overworld.spawnEntity(ENTITY_ID, location);
        safeLook(entity, player.location);
        sleepEvents.set(player.id, {
          entityId: entity.id,
          started: system.currentTick,
          leaveAt: system.currentTick + Math.floor(randomBetween(70, 110))
        });
      } catch { /* no valid spawn this time */ }
      continue;
    }

    if (!state) continue;
    if (system.currentTick >= state.leaveAt) {
      try {
        const entity = overworld.getEntities({ type: ENTITY_ID }).find((e) => e.id === state.entityId);
        if (entity) {
          const escapeSpot = findSpawnLocation(overworld, player.location, 18, 28);
          if (escapeSpot) entity.teleport(escapeSpot, { facingLocation: player.location });
          else safeRemove(entity);
        }
      } catch { /* entity may have unloaded */ }
      sleepEvents.delete(player.id);
    } else if (!sleeping && system.currentTick - state.started > 10) {
      // If the player wakes early, let the figure retreat rather than vanish instantly.
      try {
        const entity = overworld.getEntities({ type: ENTITY_ID }).find((e) => e.id === state.entityId);
        if (entity) {
          const escapeSpot = findSpawnLocation(overworld, player.location, 14, 22);
          if (escapeSpot) entity.teleport(escapeSpot, { facingLocation: player.location });
          else safeRemove(entity);
        }
      } catch { /* entity may have unloaded */ }
      sleepEvents.delete(player.id);
    }
  }
}, 10);
