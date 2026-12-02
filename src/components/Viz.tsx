/** Single-colour line-art illustrations for each project (drawn in the theme's signal colour). */
const C = {
  retail: `<rect class="l" x="70" y="70" width="660" height="410" rx="8"/>${[120, 190, 150, 260, 220, 320, 280]
    .map((h, i) => `<rect class="f" style="opacity:${0.4 + i * 0.09}" x="${110 + i * 84}" y="${440 - h}" width="46" height="${h}" rx="4"/>`)
    .join("")}<path class="s" d="M110 330 C220 280 300 340 400 250 S560 180 690 120" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/><circle class="f" cx="690" cy="120" r="11"/><rect class="f" x="120" y="96" width="150" height="12" rx="3"/>`,
  stock: `<rect class="l" x="70" y="70" width="660" height="410" rx="8"/>${[
    [100, 260, 360], [80, 200, 300], [120, 240, 340], [90, 180, 280], [140, 220, 320], [70, 160, 250], [110, 150, 230], [60, 120, 200],
  ]
    .map((c, i) => {
      const x = 120 + i * 80;
      return `<line class="s" x1="${x}" x2="${x}" y1="${c[0] + 60}" y2="${c[2] + 60}" stroke-width="3"/><rect class="f" style="opacity:${i % 3 ? 1 : 0.45}" x="${x - 14}" y="${c[0] + 100}" width="28" height="${c[1] - c[0]}" rx="3"/>`;
    })
    .join("")}`,
  crypto: `<rect class="l" x="70" y="70" width="660" height="410" rx="8"/><path class="s" d="M110 380 L180 330 L250 360 L320 270 L390 300 L450 220" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path class="f" style="opacity:.22" d="M450 220 L700 120 L700 300 Z"/><path class="s" d="M450 220 L700 210" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/><circle class="f" cx="450" cy="220" r="12"/>`,
  calorie: `<circle class="ring" cx="400" cy="275" r="150" stroke-width="34"/><circle class="s" cx="400" cy="275" r="150" stroke-width="34" stroke-linecap="round" stroke-dasharray="680 940" transform="rotate(-210 400 275)"/><circle class="l" cx="400" cy="275" r="92"/><path class="f" d="M400 215 C440 255 430 300 400 320 C370 300 360 255 400 215Z"/>`,
  eats: `<rect class="l" x="70" y="70" width="660" height="410" rx="8"/><path class="g" d="M70 250 H730 M300 70 V480 M520 70 V480" stroke-width="3"/>${[
    [190, 170, 26], [420, 330, 34], [610, 200, 22], [240, 400, 18], [600, 390, 28],
  ]
    .map((p) => `<circle class="l" style="opacity:.3" cx="${p[0]}" cy="${p[1]}" r="${p[2] + 14}"/><circle class="f" cx="${p[0]}" cy="${p[1]}" r="${p[2] / 2.4}"/>`)
    .join("")}`,
} as const;

export function Viz({ id }: { id: string }) {
  const art = C[id as keyof typeof C] ?? "";
  return (
    <svg
      viewBox="0 0 800 550"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: art }}
    />
  );
}
