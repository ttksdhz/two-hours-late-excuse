"use strict";

// Candidate one-liners for the "Two Hours Late, One Perfect Excuse" bounty.
// The first candidate is the chosen submission; generateEntry() always
// returns it deterministically (no randomness, no time dependence).
const candidates = [
  "Morning — my snooze button promoted itself to CEO overnight and approved two extra hours. I'm on my way, coffee first, dignity later.",
  "Sorry I'm two hours late — my alarm clock unionized, demanded weekends off, and won. I'm here now, coffee in hand.",
  "Two hours late because my bed filed a restraining order against my alarm. Anyway, I'm here and only mildly horizontal.",
];

function generateEntry() {
  return candidates[0];
}

module.exports = { generateEntry, candidates };
