export interface GradientStop {
  color: string;
  position: number; // 0-1
}

export interface GradientPreset {
  id: string;
  name: string;
  stops: GradientStop[];
  angle: number; // degrees, for linear gradients
  type: 'linear' | 'radial';
}

export const GRADIENT_PRESETS: GradientPreset[] = [
  {
    id: 'purple-blue',
    name: 'Aurora',
    stops: [
      { color: '#7c3aed', position: 0 },
      { color: '#2563eb', position: 0.5 },
      { color: '#06b6d4', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    stops: [
      { color: '#f97316', position: 0 },
      { color: '#ec4899', position: 0.5 },
      { color: '#7c3aed', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    stops: [
      { color: '#0ea5e9', position: 0 },
      { color: '#14b8a6', position: 0.5 },
      { color: '#22c55e', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    stops: [
      { color: '#0f0c29', position: 0 },
      { color: '#302b63', position: 0.5 },
      { color: '#24243e', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold',
    stops: [
      { color: '#f43f5e', position: 0 },
      { color: '#fb923c', position: 0.5 },
      { color: '#fbbf24', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'forest',
    name: 'Forest',
    stops: [
      { color: '#064e3b', position: 0 },
      { color: '#065f46', position: 0.4 },
      { color: '#4ade80', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'candy',
    name: 'Candy',
    stops: [
      { color: '#f0abfc', position: 0 },
      { color: '#818cf8', position: 0.5 },
      { color: '#67e8f9', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'lava',
    name: 'Lava',
    stops: [
      { color: '#1a1a2e', position: 0 },
      { color: '#e94560', position: 0.5 },
      { color: '#f5a623', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'ice',
    name: 'Ice',
    stops: [
      { color: '#e0f2fe', position: 0 },
      { color: '#bae6fd', position: 0.3 },
      { color: '#7dd3fc', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'cosmic',
    name: 'Cosmic',
    stops: [
      { color: '#2d1b69', position: 0 },
      { color: '#11998e', position: 0.5 },
      { color: '#38ef7d', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'peach',
    name: 'Peach',
    stops: [
      { color: '#ffecd2', position: 0 },
      { color: '#fcb69f', position: 0.5 },
      { color: '#ff9a9e', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'neon',
    name: 'Neon',
    stops: [
      { color: '#08fdd8', position: 0 },
      { color: '#851ed4', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'dark-mesh',
    name: 'Dark Mesh',
    stops: [
      { color: '#1a1a2e', position: 0 },
      { color: '#16213e', position: 0.5 },
      { color: '#0f3460', position: 1 },
    ],
    angle: 225,
    type: 'linear',
  },
  {
    id: 'radial-purple',
    name: 'Nebula',
    stops: [
      { color: '#7c3aed', position: 0 },
      { color: '#1e1b4b', position: 0.6 },
      { color: '#0a0a0a', position: 1 },
    ],
    angle: 0,
    type: 'radial',
  },
  {
    id: 'solid-black',
    name: 'Void',
    stops: [
      { color: '#0a0a0a', position: 0 },
      { color: '#111111', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
  {
    id: 'solid-white',
    name: 'Paper',
    stops: [
      { color: '#f8fafc', position: 0 },
      { color: '#e2e8f0', position: 1 },
    ],
    angle: 135,
    type: 'linear',
  },
];

export const DEFAULT_GRADIENT = GRADIENT_PRESETS[0];
