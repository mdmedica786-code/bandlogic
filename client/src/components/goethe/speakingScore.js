/**
 * Module result: Teil points + Aussprache (averaged over the Teile with speech).
 * As in the official marking, the total is rounded to a whole number of points.
 * A Teil with `silent: true` was part of the exam but nothing was said: 0 points.
 */
export function summarizeSpeaking(sprechen, evaluations) {
  const done = sprechen.teile.filter((t) => evaluations[t.teil]);
  if (!done.length) return null;
  const teilPoints = done.reduce((s, t) => s + (evaluations[t.teil].teilPoints || 0), 0);
  const teilMax = done.reduce((s, t) => s + t.criteria.reduce((a, c) => a + c.max, 0), 0);
  const spoken = done.filter((t) => !evaluations[t.teil].silent);
  const aussprache = spoken.length ? spoken.reduce((s, t) => s + (evaluations[t.teil].scores?.aussprache || 0), 0) / spoken.length : 0;
  const total = Math.round(teilPoints + aussprache);
  const max = teilMax + sprechen.ausspracheMax;
  const points100 = Math.round((total / max) * 100);
  return { total, max, points100, passed: total / max >= 0.6, complete: done.length === sprechen.teile.length, aussprache };
}
