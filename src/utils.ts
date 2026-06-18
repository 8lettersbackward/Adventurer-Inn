/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Import the generated images statically so Vite can resolve them
// @ts-ignore
import tavernImg from './assets/images/guild_haven_tavern_1781657774152.jpg';
// @ts-ignore
import goldenGriffinImg from './assets/images/golden_griffin_suite_1781657793977.jpg';
// @ts-ignore
import silverHunterImg from './assets/images/silver_hunter_chamber_1781657815087.jpg';
// @ts-ignore
import moonlightHavenImg from './assets/images/moonlight_haven_1781657833505.jpg';
// @ts-ignore
import aragornAvatarImg from './assets/images/aragorn_avatar_1781657851538.jpg';
// @ts-ignore
import tavernParlorImg from './assets/images/tavern_parlor_room_1781714204826.jpg';
// @ts-ignore
import tavernAmenitiesImg from './assets/images/tavern_washrooms_amenities_1781714222043.jpg';
// @ts-ignore
import tavernFiresideImg from './assets/images/tavern_fireside_chamber_1781714243555.jpg';
// @ts-ignore
import tavernOverlookImg from './assets/images/tavern_overlook_balcony_1781714266421.jpg';

/**
 * Maps abstract image names to the dynamically generated assets.
 */
export function getAssetUrl(key: string): string {
  if (!key) return '';
  if (key.startsWith('http://') || key.startsWith('https://') || key.startsWith('/') || key.startsWith('data:')) {
    return key;
  }
  switch (key) {
    case 'tavern-parlor-room':
    case 'tavern_parlor_room':
      return tavernParlorImg;
    case 'tavern-washrooms-amenities':
    case 'tavern_washrooms_amenities':
      return tavernAmenitiesImg;
    case 'tavern-fireside-chamber':
    case 'tavern_fireside_chamber':
      return tavernFiresideImg;
    case 'tavern-overlook-balcony':
    case 'tavern_overlook_balcony':
      return tavernOverlookImg;
    case 'guild-haven-tavern':
    case 'guild_haven_tavern':
      return tavernImg;
    case 'golden-griffin-main':
    case 'golden_griffin_suite':
      return goldenGriffinImg;
    case 'silver-hunter-main':
    case 'silver_hunter_chamber':
      return silverHunterImg;
    case 'moonlight-haven-main':
    case 'moonlight_haven':
      return moonlightHavenImg;
    case 'aragorn-avatar-main':
    case 'aragorn_avatar':
      return aragornAvatarImg;
    default:
      // Return a reliable placeholder from picsum base
      if (key.includes('alt')) {
        // Return interesting variations of cozy fantasy rooms
        return `https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800`;
      }
      return `https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800`;
  }
}

/**
 * Formats values to standard Phippine Peso currency ₱
 */
export function formatCurrency(value: number): string {
  return `₱${value.toLocaleString('en-US')}`;
}

/**
 * Calculates number of nights between two dates in "YYYY-MM-DD" format
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays || 1;
}

/**
 * Generate a random booking code formatted like GH-YEAR-RANDOM
 */
export function generateBookingCode(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `GH-2026-${randomNum}`;
}

/**
 * Common custom toast utility helper (optional, handled in component state)
 */
export function formatDateBeautifully(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}
