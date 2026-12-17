"use client";

import { useState } from "react";

type Who = "user" | "attacker";
type State = { latest: number; holds: Record<Who, number>; revoked: boolean; said: string };

const START: State = {
  latest: 1,
  holds: { user: 1, attacker: 1 },
  revoked: false,
  said: "The attacker has copied RT1. Nobody knows yet. Who refreshes first?",
};
const NAME: Record<Who, string> = { user: "The real user", attacker: "The attacker" };

function refresh(state: State, who: Who): State {
  const token = state.holds[who];
  if (token < state.latest) {
    return {
      ...state,
      revoked: true,
      said: `${NAME[who]} sent RT${token}, which was already used. 401, and the whole family is revoked. Both are logged out.`,
    };
  }
  const latest = state.latest + 1;
  return {
    ...state,
    latest,
    holds: { ...state.holds, [who]: latest },
    said: `${NAME[who]} swapped RT${token} for RT${latest}. RT${token} is now used.`,
  };
}

/** <TokenFamily />: play both sides of a stolen refresh token. */
export function TokenFamily() {
  const [state, setState] = useState(START);
  const { latest, holds, revoked, said } = state;

  return (
    <div className="family">
      <p>One token family. You play both sides.</p>
      <ol>
        {Array.from({ length: latest }, (_, i) => i + 1).map((n) => {
          const status = revoked ? "revoked" : n < latest ? "used" : "valid";
          const holders = (["user", "attacker"] as const).filter((who) => holds[who] === n);
          return (
            <li key={n} data-status={status}>
              <b>RT{n}</b>
              <span>{status}</span>
              <span>{holders.join(" + ")}</span>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="family-said">
        {said}
      </p>
      <div className="shell-keys">
        <button type="button" disabled={revoked} onClick={() => setState((s) => refresh(s, "user"))}>
          Real user refreshes
        </button>
        <button type="button" disabled={revoked} onClick={() => setState((s) => refresh(s, "attacker"))}>
          Attacker refreshes
        </button>
        <button type="button" onClick={() => setState(START)}>
          Start over
        </button>
      </div>
    </div>
  );
}
