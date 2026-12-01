"use client";

import { RotateCcw, Trophy } from "lucide-react";
import { useLocalStorageState } from "@/lib/hooks";
import { teams, type Team } from "./content";
import s from "./styles.module.css";

type Picks = { a: string | null; b: string | null; final: string | null };
const KEY = "na-bracket-v1";
const EMPTY: Picks = { a: null, b: null, final: null };

const byId = (id: string | null) => teams.find((t) => t.id === id) ?? null;

function Match({ label, pair, winner, onPick, disabled }: { label: string; pair: (Team | null)[]; winner: string | null; onPick: (id: string) => void; disabled?: boolean }) {
  return (
    <fieldset className={s.match} disabled={disabled}>
      <legend>{label}</legend>
      {pair.map((t, i) =>
        t ? (
          <button
            key={t.id}
            type="button"
            className={s.slot}
            aria-pressed={winner === t.id}
            data-lost={winner !== null && winner !== t.id ? true : undefined}
            onClick={() => onPick(t.id)}
          >
            <span className={s.seed}>#{t.seed}</span>
            <span className={s.teamName}>{t.name}</span>
            <span className={s.teamTag}>{t.tag}</span>
          </button>
        ) : (
          <span key={i} className={`${s.slot} ${s.slotEmpty}`}>
            Menunggu pemenang…
          </span>
        ),
      )}
    </fieldset>
  );
}

/** Pick winners; the final fills from semifinal picks. Picks persist locally. */
export function Bracket() {
  const [picks, setPicks] = useLocalStorageState<Picks>(KEY, EMPTY);

  const pickSemi = (key: "a" | "b", id: string) =>
    setPicks((p) => {
      const next = { ...p, [key]: id };
      // Changing a semifinal invalidates a final pick that no longer qualifies.
      if (next.final && next.final !== next.a && next.final !== next.b) next.final = null;
      return next;
    });

  const champion = byId(picks.final);

  return (
    <div className={s.bracketWrap}>
      <div className={s.bracket}>
        <div className={s.round}>
          <Match label="Semifinal A" pair={[teams[0], teams[1]]} winner={picks.a} onPick={(id) => pickSemi("a", id)} />
          <Match label="Semifinal B" pair={[teams[2], teams[3]]} winner={picks.b} onPick={(id) => pickSemi("b", id)} />
        </div>
        <div className={s.round}>
          <Match
            label="Grand Final"
            pair={[byId(picks.a), byId(picks.b)]}
            winner={picks.final}
            disabled={!picks.a || !picks.b}
            onPick={(id) => setPicks((p) => ({ ...p, final: id }))}
          />
        </div>
      </div>

      <div className={s.champion} aria-live="polite">
        {champion ? (
          <>
            <Trophy size={28} aria-hidden />
            <p>
              Prediksimu: <strong className={s.glitch} data-text={champion.name}>{champion.name}</strong> juara Nusa Cup!
            </p>
          </>
        ) : (
          <p>Pilih pemenang tiap pertandingan untuk mengunci prediksi juara.</p>
        )}
        {(picks.a || picks.b) && (
          <button type="button" className={s.ghostBtn} onClick={() => setPicks(EMPTY)}>
            <RotateCcw size={16} aria-hidden /> Reset
          </button>
        )}
      </div>
    </div>
  );
}
