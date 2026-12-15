export const defaults = {focus: 25, short: 5, long: 15};

export function ready(phase = "focus", completed = 0, minutes = defaults) {
  return {phase, completed, minutes, end: 0, remaining: minutes[phase] * 60000};
}

// Derive the break from the saved deadline, even after sleeping or leaving the page.
// Start new work only on request, so an unattended timer never earns more rounds.
export function atTime(saved, now) {
  if (!saved) return ready();
  if (!saved.phase) {
    // Older versions stored only the time at which a one-off timer ended.
    if (!(saved.end > now)) return ready();
    const focus = Math.max(defaults.focus, Math.ceil((saved.end - now) / 60000));
    return {...ready("focus", 0, {...defaults, focus}), end: saved.end};
  }
  if (!saved.end || now < saved.end) return saved;
  const {phase, minutes, completed, end} = saved;
  if (phase !== "focus") return ready("focus", completed === 4 ? 0 : completed, minutes);
  const next = ready(completed === 3 ? "long" : "short", completed + 1, minutes);
  next.end = end + next.remaining;
  return atTime(next, now);
}

export function advance(saved, action, now) {
  const state = atTime(saved, now);
  const {phase, end, remaining, completed, minutes} = state;
  if (action === "toggle") {
    return end ? {...state, end: 0, remaining: end - now} : {...state, end: now + remaining};
  }
  if (action === "reset") return ready(phase, completed, minutes);
  if (action === "skip") return ready(phase === "focus" ? "short" : "focus", completed % 4, minutes);
  return ready(action, action === "focus" ? completed % 4 : completed, minutes);
}
