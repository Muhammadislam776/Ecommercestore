type ProductArtInput = {
  title: string;
  subtitle: string;
  accentFrom: string;
  accentTo: string;
};

function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function createProductArt({ title, subtitle, accentFrom, accentTo }: ProductArtInput) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" fill="none">
      <defs>
        <linearGradient id="bg" x1="120" y1="120" x2="1080" y2="1080" gradientUnits="userSpaceOnUse">
          <stop stop-color="${accentFrom}"/>
          <stop offset="1" stop-color="${accentTo}"/>
        </linearGradient>
        <radialGradient id="glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(600 420) rotate(90) scale(480)">
          <stop stop-color="white" stop-opacity="0.55"/>
          <stop offset="1" stop-color="white" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="1200" rx="96" fill="url(#bg)"/>
      <circle cx="600" cy="420" r="420" fill="url(#glow)"/>
      <g opacity="0.22">
        <circle cx="1000" cy="180" r="140" fill="white"/>
        <circle cx="190" cy="960" r="180" fill="white"/>
      </g>
      <rect x="170" y="210" width="860" height="540" rx="72" fill="white" fill-opacity="0.16" stroke="white" stroke-opacity="0.2"/>
      <path d="M280 620C400 500 520 438 640 438C760 438 870 494 920 570" stroke="white" stroke-width="34" stroke-linecap="round"/>
      <path d="M360 500H840" stroke="white" stroke-width="18" stroke-linecap="round" stroke-opacity="0.72"/>
      <path d="M360 548H760" stroke="white" stroke-width="18" stroke-linecap="round" stroke-opacity="0.46"/>
      <text x="120" y="916" fill="white" fill-opacity="0.92" font-size="76" font-family="Arial, sans-serif" font-weight="700">${escapeXml(title)}</text>
      <text x="120" y="980" fill="white" fill-opacity="0.78" font-size="32" font-family="Arial, sans-serif">${escapeXml(subtitle)}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}