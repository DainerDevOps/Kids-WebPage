/**
 * puzzleImages.js
 * Genera escenas SVG vectoriales coloridas para el juego de Rompecabezas.
 * Se devuelven como data URLs para poder usarse directamente en
 * background-image, sin depender de archivos de imagen externos.
 */

function toDataUrl(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const ROCKET_SCENE = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3730A3"/>
      <stop offset="100%" stop-color="#06B6D4"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#sky)"/>
  <circle cx="60" cy="60" r="3" fill="#fff"/>
  <circle cx="120" cy="40" r="2" fill="#fff"/>
  <circle cx="320" cy="70" r="3" fill="#fff"/>
  <circle cx="350" cy="150" r="2" fill="#fff"/>
  <circle cx="40" cy="200" r="2" fill="#fff"/>
  <circle cx="300" cy="30" r="2" fill="#fff"/>
  <circle cx="80" cy="300" r="55" fill="#F59E0B"/>
  <circle cx="60" cy="280" r="10" fill="#B45309" opacity="0.5"/>
  <circle cx="100" cy="320" r="14" fill="#B45309" opacity="0.5"/>
  <g transform="translate(190,150) rotate(45)">
    <rect x="-25" y="-70" width="50" height="110" rx="25" fill="#FFFFFF"/>
    <polygon points="-25,-70 25,-70 0,-120" fill="#EC4899"/>
    <circle cx="0" cy="-40" r="14" fill="#06B6D4"/>
    <polygon points="-25,30 -45,70 -25,55" fill="#EC4899"/>
    <polygon points="25,30 45,70 25,55" fill="#EC4899"/>
    <polygon points="-12,40 0,90 12,40" fill="#F59E0B"/>
  </g>
  <circle cx="280" cy="250" r="30" fill="#22C55E"/>
  <circle cx="270" cy="245" r="8" fill="#15803D"/>
  <circle cx="295" cy="260" r="6" fill="#15803D"/>
</svg>`;

const GARDEN_SCENE = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#06B6D4"/>
  <circle cx="320" cy="80" r="45" fill="#F59E0B"/>
  <path d="M0 260 Q100 220 200 260 T400 260 V400 H0 Z" fill="#22C55E"/>
  <path d="M40 320 Q60 260 90 320 Z" fill="#15803D"/>
  <path d="M260 330 Q285 270 310 330 Z" fill="#15803D"/>
  <g transform="translate(120,300)">
    <circle r="14" fill="#EC4899"/>
    <circle cx="20" cy="0" r="14" fill="#EC4899"/>
    <circle cx="-20" cy="0" r="14" fill="#EC4899"/>
    <circle cx="0" cy="20" r="14" fill="#EC4899"/>
    <circle cx="0" cy="-20" r="14" fill="#EC4899"/>
    <circle r="10" fill="#F59E0B"/>
  </g>
  <g transform="translate(230,340)">
    <circle r="12" fill="#4F46E5"/>
    <circle cx="17" cy="0" r="12" fill="#4F46E5"/>
    <circle cx="-17" cy="0" r="12" fill="#4F46E5"/>
    <circle cx="0" cy="17" r="12" fill="#4F46E5"/>
    <circle cx="0" cy="-17" r="12" fill="#4F46E5"/>
    <circle r="8" fill="#F59E0B"/>
  </g>
  <path d="M40 80 A80 80 0 0 1 200 80" stroke="#EC4899" stroke-width="10" fill="none"/>
  <path d="M40 100 A60 60 0 0 1 180 100" stroke="#F59E0B" stroke-width="10" fill="none"/>
  <path d="M40 120 A40 40 0 0 1 160 120" stroke="#22C55E" stroke-width="10" fill="none"/>
</svg>`;

const OCEAN_SCENE = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#06B6D4"/>
      <stop offset="100%" stop-color="#3730A3"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#water)"/>
  <circle cx="60" cy="60" r="6" fill="#FFFFFF" opacity="0.5"/>
  <circle cx="90" cy="40" r="4" fill="#FFFFFF" opacity="0.5"/>
  <circle cx="340" cy="120" r="6" fill="#FFFFFF" opacity="0.5"/>
  <circle cx="300" cy="200" r="4" fill="#FFFFFF" opacity="0.5"/>
  <g transform="translate(160,180)">
    <ellipse rx="60" ry="35" fill="#F59E0B"/>
    <polygon points="55,0 95,-25 95,25" fill="#F59E0B"/>
    <circle cx="-30" cy="-8" r="6" fill="#241F49"/>
  </g>
  <g transform="translate(280,300) scale(0.7)">
    <ellipse rx="50" ry="28" fill="#EC4899"/>
    <polygon points="45,0 80,-20 80,20" fill="#EC4899"/>
    <circle cx="-22" cy="-6" r="5" fill="#241F49"/>
  </g>
  <path d="M0 380 Q100 350 200 380 T400 380 V400 H0 Z" fill="#22C55E"/>
</svg>`;

export const PUZZLE_SCENES = [
  { id: "cohete", label: "Cohete espacial", svg: ROCKET_SCENE },
  { id: "jardin", label: "Jardín soleado", svg: GARDEN_SCENE },
  { id: "oceano", label: "Fondo del mar", svg: OCEAN_SCENE },
];

export function getPuzzleImageUrl(sceneId) {
  const scene = PUZZLE_SCENES.find((s) => s.id === sceneId) || PUZZLE_SCENES[0];
  return toDataUrl(scene.svg);
}
