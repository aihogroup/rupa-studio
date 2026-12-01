import s from "./styles.module.css";

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;
const U = 34; // px per unit

/** Isometric projection of (x, y, z) to screen coordinates. */
const iso = (x: number, y: number, z: number) => [(x - y) * COS * U, (x + y) * SIN * U - z * U] as const;
const pts = (list: (readonly [number, number])[]) => list.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

function Box({ x, y, z, w, d, h, color, className }: { x: number; y: number; z: number; w: number; d: number; h: number; color: readonly string[]; className?: string }) {
  const top = [iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)];
  const left = [iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)];
  const right = [iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)];
  return (
    <g className={className}>
      <polygon points={pts(left)} fill={color[1]} />
      <polygon points={pts(right)} fill={color[2]} />
      <polygon points={pts(top)} fill={color[0]} />
    </g>
  );
}

/** Windows drawn on the front-left face of a floor. */
function Windows({ x, y, z, w, d }: { x: number; y: number; z: number; w: number; d: number }) {
  const count = Math.max(1, Math.floor(w / 0.9));
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const wx = x + 0.25 + i * ((w - 0.5) / count);
        const ww = (w - 0.5) / count - 0.2;
        const quad = [iso(wx, y + d, z + 0.3), iso(wx + ww, y + d, z + 0.3), iso(wx + ww, y + d, z + 0.75), iso(wx, y + d, z + 0.75)];
        return <polygon key={i} points={pts(quad)} fill="#dff3ff" opacity={0.9} />;
      })}
    </g>
  );
}

/**
 * Pure SVG isometric building. Floors animate in from above (CSS), so changing
 * the floor count visibly "builds" the structure. Crisp at any DPI.
 */
export function IsoBuilding({ floors, w, d, color, label }: { floors: number; w: number; d: number; color: readonly string[]; label: string }) {
  const floorH = 1;
  const ground = ["#d9d4c7", "#bfb8a8", "#a59d8c"];
  return (
    <svg viewBox="-200 -240 400 400" className={s.isoSvg} role="img" aria-label={label}>
      <Box x={-1} y={-1} z={-0.25} w={w + 2} d={d + 2} h={0.25} color={ground} />
      {Array.from({ length: floors }, (_, i) => (
        <g key={i} className={s.floor} style={{ animationDelay: `${i * 90}ms` }}>
          <Box x={0} y={0} z={i * floorH} w={w} d={d} h={floorH} color={color} />
          <Windows x={0} y={0} z={i * floorH} w={w} d={d} />
        </g>
      ))}
      {/* roof slab */}
      <g key={`roof-${floors}`} className={s.floor} style={{ animationDelay: `${floors * 90}ms` }}>
        <Box x={-0.15} y={-0.15} z={floors * floorH} w={w + 0.3} d={d + 0.3} h={0.15} color={["#2b2d42", "#22243a", "#1a1b2e"]} />
      </g>
      {/* crane */}
      <g className={s.crane}>
        <Box x={w + 1.2} y={-0.6} z={0} w={0.25} d={0.25} h={floors + 2.4} color={["#f2a900", "#d99700", "#b37d00"]} />
        <Box x={-0.6} y={-0.6} z={floors + 2.2} w={w + 2.4} d={0.2} h={0.2} color={["#f2a900", "#d99700", "#b37d00"]} />
      </g>
    </svg>
  );
}
