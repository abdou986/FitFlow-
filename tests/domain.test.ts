import { describe, expect, it } from 'vitest';
import { isAdult, parseBirthDate } from '../src/lib/age';
import { enqueue } from '../src/lib/diary';
import { computePlan, scale, totals } from '../src/lib/nutrition';
import type { MealEntry, Profile } from '../src/types';

const today = new Date(2026, 11, 17);
const adult: Profile = { displayName: 'A', birthDate: '1998-01-01', sex: 'female', weightKg: 67, heightCm: 171, activity: 'moderate', goal: 'loss' };
const entry: MealEntry = { id: '1', date: '2026-12-17', meal: 'lunch', name: 'x', grams: 200, source: 'demo', per100g: { kcal: 50, protein: null, carbs: 0, fat: 1 } };

describe('age gate', () => {
  it('turns adult on the 18th birthday, not before', () => {
    expect(isAdult('2008-12-17', today)).toBe(true);
    expect(isAdult('2008-12-18', today)).toBe(false);
    expect(isAdult(null, today)).toBe(false);
  });
  it('rejects impossible and future dates', () => {
    expect(parseBirthDate('31/02/2000', today)).toBeNull();
    expect(parseBirthDate('01/01/2030', today)).toBeNull();
  });
});

describe('plan', () => {
  it('is never computed for a minor or without consent', () => {
    expect(computePlan({ ...adult, birthDate: '2010-01-01' }, true, today)).toBeNull();
    expect(computePlan(adult, false, today)).toBeNull();
    expect(computePlan({ ...adult, goal: 'none' }, true, today)).toBeNull();
  });
  it('never targets below basal metabolic rate', () => {
    const plan = computePlan({ ...adult, activity: 'sedentary' }, true, today)!;
    expect(plan.target).toBeGreaterThanOrEqual(plan.bmr);
  });
});

describe('nutrients', () => {
  it('keeps unknown as null, and zero as zero', () => {
    expect(scale(entry.per100g, 200)).toEqual({ kcal: 100, protein: null, carbs: 0, fat: 2 });
    expect(totals([entry]).protein).toEqual({ value: null, partial: true });
    expect(totals([entry]).carbs).toEqual({ value: 0, partial: false });
  });
});

describe('offline queue', () => {
  it('keeps one create per entry, and cancels it on delete', () => {
    const created = enqueue([], { opId: 'a', kind: 'create', entry });
    const edited = enqueue(created, { opId: 'b', kind: 'update', entry: { ...entry, grams: 10 } });
    expect(edited).toHaveLength(1);
    expect(edited[0]).toMatchObject({ opId: 'a', kind: 'create' });
    expect(enqueue(edited, { opId: 'c', kind: 'delete', entryId: '1' })).toHaveLength(0);
  });
});
