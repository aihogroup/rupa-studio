"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { destinations, idr } from "./content";
import s from "./styles.module.css";

/**
 * ARIA tabs (arrow keys, Home/End) whose panel headline re-animates letter by
 * letter when the destination changes. Letters are aria-hidden; the heading
 * keeps an accessible label with the full word.
 */
export function DestinationSwitcher() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const d = destinations[index];

  const select = (i: number) => {
    const next = (i + destinations.length) % destinations.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") select(index + 1);
    else if (e.key === "ArrowLeft") select(index - 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(destinations.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className={s.switcher}>
      <div role="tablist" aria-label="Pilih destinasi" className={s.tabs} onKeyDown={onKey}>
        {destinations.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`jt-tab-${x.id}`}
            role="tab"
            type="button"
            aria-selected={i === index}
            aria-controls="jt-panel"
            tabIndex={i === index ? 0 : -1}
            className={s.tab}
            onClick={() => setIndex(i)}
          >
            <span className={s.tabNo}>0{i + 1}</span> {x.word.toLowerCase()}
          </button>
        ))}
      </div>

      <div id="jt-panel" role="tabpanel" aria-labelledby={`jt-tab-${d.id}`} className={s.panel}>
        {/* key forces remount so the letter animation replays on change */}
        <h3 key={d.id} className={s.bigWord} aria-label={d.word}>
          {Array.from(d.word).map((ch, i) => (
            <span key={i} aria-hidden style={{ animationDelay: `${i * 45}ms` }}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </h3>
        <div className={s.panelBody}>
          <div key={`img-${d.id}`} className={s.panelPhoto}>
            <Image src={d.image} alt={d.alt} fill sizes="(min-width: 960px) 50vw, 92vw" className={s.cover} />
          </div>
          <div className={s.panelInfo}>
            <p className={s.region}>{d.region}</p>
            <dl className={s.facts}>
              <div>
                <dt>Durasi</dt>
                <dd>{d.days} hari</dd>
              </div>
              <div>
                <dt>Mulai</dt>
                <dd>{idr.format(d.price)}</dd>
              </div>
            </dl>
            <ul className={s.highlights}>
              {d.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <a href="#jadwal" className={s.btn}>
              Lihat jadwal →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
