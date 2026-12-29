import { describe, expect, it } from 'vitest';
import { buildFacts, describeMonths, monthsBetween, paidExperience, sources } from '@/server/facts';

describe('experience arithmetic', () => {
  it('counts the first and last month', () => {
    expect(monthsBetween('2025-03', '2026-04')).toBe(14);
    expect(monthsBetween('2024-08', '2025-02')).toBe(7);
    expect(monthsBetween('2025-05', '2025-05')).toBe(1);
  });

  it('describes months in words', () => {
    expect(describeMonths(1)).toBe('1 month');
    expect(describeMonths(12)).toBe('1 year');
    expect(describeMonths(21)).toBe('1 year and 9 months');
  });

  it('adds up paid work, in total and per tool', () => {
    const { total, byTool } = paidExperience();
    expect(total).toBe(21);
    expect(byTool.get('Node.js')).toBe(21);
    expect(byTool.get('React')).toBe(7);
  });
});

describe('facts', () => {
  const facts = buildFacts(new Date('2026-12-28'));

  it('give the model the calculated totals', () => {
    expect(facts).toContain('Total: 1 year and 9 months');
  });

  it('only use source ids that have a link', () => {
    const ids = [...facts.matchAll(/^# .*\[(.+)\]$/gm)].map((match) => match[1]);
    expect(ids.length).toBeGreaterThan(5);
    for (const id of ids) expect(sources).toHaveProperty(id);
  });
});
