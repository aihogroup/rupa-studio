"use client";

import { useId, useState } from "react";
import { Pause, Play, SkipForward } from "lucide-react";
import { albums, type AlbumId } from "./content";
import s from "./styles.module.css";

/**
 * Visual-only turntable (no audio): pick a record, play/pause spins the disc
 * and lowers the tonearm; "next" steps through the track list.
 */
export function Turntable() {
  const id = useId();
  const [albumId, setAlbumId] = useState<AlbumId>("senja");
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);
  const album = albums.find((a) => a.id === albumId)!;

  return (
    <div className={s.turntableWrap}>
      <div className={s.deck}>
        <div
          className={s.platter}
          data-playing={playing || undefined}
          style={{ "--l1": album.label[0], "--l2": album.label[1] } as React.CSSProperties}
          aria-hidden
        >
          <div className={s.record}>
            <span className={s.label}>
              <span>{album.title}</span>
            </span>
          </div>
        </div>
        <span className={s.tonearm} data-playing={playing || undefined} aria-hidden />
        <div className={s.controls}>
          <button type="button" className={s.roundBtn} aria-pressed={playing} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Jeda" : "Putar"}>
            {playing ? <Pause size={22} aria-hidden /> : <Play size={22} aria-hidden />}
          </button>
          <button type="button" className={s.roundBtn} onClick={() => setTrack((t) => (t + 1) % album.tracks.length)} aria-label="Lagu berikutnya">
            <SkipForward size={20} aria-hidden />
          </button>
        </div>
      </div>

      <div className={s.sleeve}>
        <p className={s.nowPlaying} aria-live="polite">
          {playing ? "Sedang diputar" : "Dijeda"} · Sisi A, lagu {track + 1}: <strong>{album.tracks[track]}</strong>
        </p>
        <fieldset className={s.crate}>
          <legend>Pilih piringan</legend>
          {albums.map((a) => (
            <label key={a.id} className={s.crateItem}>
              <input
                type="radio"
                name={`${id}-album`}
                value={a.id}
                checked={albumId === a.id}
                onChange={() => {
                  setAlbumId(a.id);
                  setTrack(0);
                }}
              />
              <span style={{ "--l1": a.label[0], "--l2": a.label[1] } as React.CSSProperties}>
                <span className={s.miniDisc} aria-hidden />
                <span>
                  <strong>{a.title}</strong>
                  <small>
                    {a.artist} · {a.year} · {a.genre}
                  </small>
                </span>
              </span>
            </label>
          ))}
        </fieldset>
        <ol className={s.tracks}>
          {album.tracks.map((t, i) => (
            <li key={t} aria-current={i === track ? "true" : undefined}>
              <span>A{i + 1}</span> {t}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
