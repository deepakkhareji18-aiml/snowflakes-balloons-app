export interface SnowflakeData {
  id: string;
  left: number; // percentage width (0 to 100)
  size: number; // pixel size representation
  speed: number; // animation duration in seconds
  sway: number; // sway amplitude in pixels
  delay: number; // delay in seconds before falling to create natural stagger
  opacity: number; // subtle transparency variation
}

export interface BalloonData {
  id: string;
  left: number; // percentage width (0 to 100)
  scale: number; // relative size multiplier to maintain medium size variance
  speed: number; // rising animation duration in seconds
  colorIndex: number; // index of custom palette colors
  sway: number; // sway amplitude in horizontal motion
  delay: number; // stagger delay in seconds
  rotation: number; // slight initial tilt
}

export type ActiveEffect = 'snowflakes' | 'balloons' | null;

export const BALLOON_PALETTES = [
  { main: '#3b82f6', dark: '#1d4ed8', name: 'Sapphire Blue' },
  { main: '#ef4444', dark: '#b91c1c', name: 'Crimson Red' },
  { main: '#10b981', dark: '#047857', name: 'Forest Green' },
  { main: '#f59e0b', dark: '#b45309', name: 'Amber Gold' },
  { main: '#8b5cf6', dark: '#6d28d9', name: 'Royal Purple' },
  { main: '#ec4899', dark: '#be185d', name: 'Rose Pink' },
  { main: '#14b8a6', dark: '#0f766e', name: 'Teal Glaze' },
];
