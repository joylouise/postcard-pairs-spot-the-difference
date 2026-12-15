// Postcard Pairs — the six postcards, in play order, easiest first.
import {
  LANTERN_HARBOR, MARIGOLD_MARKET, COPPER_KETTLE_BAKERY,
} from './scenes-harbor-market-bakery.js';
import {
  PINEWOOD_STATION, WILLOW_CONSERVATORY, OBSERVATORY_HILL,
} from './scenes-station-garden-observatory.js';

export const LEVELS = [
  LANTERN_HARBOR,
  MARIGOLD_MARKET,
  COPPER_KETTLE_BAKERY,
  PINEWOOD_STATION,
  WILLOW_CONSERVATORY,
  OBSERVATORY_HILL,
];

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.differences.length, 0);
}

export function levelById(id) {
  return LEVELS.find((level) => level.id === id) ?? LEVELS[0];
}
