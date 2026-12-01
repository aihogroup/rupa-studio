import type { Product } from "./content";
import s from "./styles.module.css";

/** Pure-CSS clay product render: no image request, scales crisply at any DPI. */
export function ClayBottle({ shape, tint, size = 96 }: { shape: Product["shape"]; tint: Product["tint"]; size?: number }) {
  return (
    <span
      aria-hidden
      className={`${s.bottle} ${s[`b_${shape}`]}`}
      style={{ "--t1": tint[0], "--t2": tint[1], "--bs": `${size}px` } as React.CSSProperties}
    >
      <span className={s.cap} />
      <span className={s.body}>
        <span className={s.label} />
      </span>
    </span>
  );
}
