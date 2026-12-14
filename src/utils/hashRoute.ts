import type {ActiveModuleId, ParsedHashRoute, RouteId} from '../types/domain';
import {getActiveModuleById} from '../config/modules';

const VALID_MODULE_IDS: readonly ActiveModuleId[] = [
  'awareness',
  'legal',
  'sos',
  'quiz',
  'settings',
];

export function parseHashState(hash: string): ParsedHashRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned) {
    return {route: 'home', topicId: null};
  }

  const segments = cleaned.split('/').filter(Boolean);
  const candidate = segments[0];
  if (
    VALID_MODULE_IDS.includes(candidate as ActiveModuleId) &&
    getActiveModuleById(candidate)
  ) {
    let topicId: number | null = null;
    if (
      (candidate === 'awareness' || candidate === 'legal') &&
      segments[1] &&
      /^\d+$/.test(segments[1])
    ) {
      const parsed = Number.parseInt(segments[1], 10);
      if (parsed >= 1 && parsed <= 40) {
        topicId = parsed;
      }
    }
    return {route: candidate as ActiveModuleId, topicId};
  }

  return {route: 'home', topicId: null};
}

export function parseHashRoute(hash: string): RouteId {
  return parseHashState(hash).route;
}

export function buildHashRoute(
  route: RouteId,
  topicId?: number | null
): string {
  if (route === 'home') {
    return '#/';
  }
  if (
    (route === 'awareness' || route === 'legal') &&
    typeof topicId === 'number' &&
    topicId >= 1 &&
    topicId <= 40
  ) {
    return `#/${route}/${topicId}`;
  }
  return `#/${route}`;
}
