export interface EffectParticle {
  id: string;
  x: number;          // Horizontal percentage position (0 - 100)
  size: number;       // Size in pixels
  delay: number;      // Animation delay in seconds
  duration: number;   // Animation duration in seconds
  sway: number;       // Sway amplitude
  rotation: number;   // Spin rate or starting angle
  color?: string;     // Color key or gradient for balloons
}

export type ActiveEffect = 'none' | 'snowflakes' | 'balloons';
