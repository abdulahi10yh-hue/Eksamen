/* Tolerances are in the unit of the answer, never a percentage of a grade. */
(() => {
  'use strict';
  function within(actual, expected, margin) {
    if (!Number.isFinite(actual) || !Number.isFinite(expected)) return false;
    if (margin === 0) return actual === expected;
    const epsilon = 4 * Number.EPSILON * Math.max(1, Math.abs(expected));
    return Math.abs(actual - expected) <= margin + epsilon;
  }
  function budgetKind(field) {
    const text = (field.label || field.name || '').toLowerCase();
    if (field.choices || field.unit === 'enheter' || /minste (?:hele )?antall|minste antallet/.test(text)) return 'exact';
    if (text.includes('%') || /\bkg\)|\bkilo \(|\btimer? \(|\(timer\)|\bms kg\b/.test(text)
      || /per (?:enhet|produsert enhet|time|maskintime|omstilling)|kr\/time|internpris|enhetskostnad|akseptable prisen|for én .*enhet/.test(text)) return 'unit';
    return 'money';
  }
  function budget(actual, expected, kind) {
    if (kind === 'exact') return within(actual, expected, 0);
    const margin = kind === 'unit' || Math.abs(expected) < 10 ? 0.5 :
      Math.min(100, Math.max(1, Math.abs(expected) / 10000));
    return within(actual, expected, margin);
  }
  function statistic(actual, expected, part) {
    if (part.tolerance === 0) return within(actual, expected, 0);
    if ((part.percent || /forklaringsgrad/i.test(part.label || '')) && (actual < 0 || actual > 1)) return false;
    if (/korrelasjon/i.test(part.label || '') && Math.abs(actual) > 1) return false;
    if (Number.isInteger(part.decimals)) return within(actual, expected, 0.5 * 10 ** -part.decimals);
    if (part.percent) {
      // A two-decimal table lookup is acceptable when it rounds to that exact value.
      return within(actual, expected, part.tolerance ?? 0.00051) ||
        actual === Number(expected.toFixed(2));
    }
    const margin = Math.max(part.tolerance ?? 0, Math.min(0.5, Math.max(0.01, Math.abs(expected) / 10000)));
    return within(actual, expected, margin);
  }
  window.ExamRounding = {budgetKind, budget, statistic};
})();
