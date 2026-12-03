import { describe, expect, it } from 'vitest';
import {
  calculateExtraRepaymentSavings,
  formatAud,
  formatTimeSaved,
  scheduledMonthlyRepayment,
} from './calculator.js';

describe('calculateExtraRepaymentSavings', () => {
  it('returns no savings when the extra repayment is zero', () => {
    const result = calculateExtraRepaymentSavings({
      balance: 600000,
      annualRatePercent: 6,
      years: 30,
      extraMonthly: 0,
    });

    expect(result.valid).toBe(true);
    expect(result.interestSaved).toBe(0);
    expect(result.monthsSaved).toBe(0);
    expect(result.baselineMonths).toBe(360);
  });

  it('matches a hand-worked two-month loan', () => {
    const result = calculateExtraRepaymentSavings({
      balance: 1000,
      annualRatePercent: 12,
      years: 2 / 12,
      extraMonthly: 0,
    });

    expect(scheduledMonthlyRepayment(1000, 12, 2)).toBeCloseTo(507.51243781, 5);
    expect(result.baselineMonths).toBe(2);
    expect(result.baselineInterest).toBeCloseTo(15.02487562, 5);
    expect(result.interestSaved).toBe(0);
  });

  it('saves whole months when the rate is zero', () => {
    const result = calculateExtraRepaymentSavings({
      balance: 12000,
      annualRatePercent: 0,
      years: 1,
      extraMonthly: 1000,
    });

    expect(result.valid).toBe(true);
    expect(result.interestSaved).toBe(0);
    expect(result.monthsSaved).toBe(6);
    expect(result.yearsSaved).toBe(0);
    expect(result.remainderMonths).toBe(6);
    expect(formatTimeSaved(result.yearsSaved, result.remainderMonths)).toBe('6 months');
  });

  it('saves interest and time on the default mastermind example', () => {
    const result = calculateExtraRepaymentSavings({
      balance: 600000,
      annualRatePercent: 6,
      years: 30,
      extraMonthly: 300,
    });

    expect(result.valid).toBe(true);
    expect(result.baselineMonths).toBe(360);
    expect(result.monthsSaved).toBe(65);
    expect(result.yearsSaved).toBe(5);
    expect(result.remainderMonths).toBe(5);
    expect(result.interestSaved).toBeCloseTo(147415.22, 0);
    expect(formatAud(result.interestSaved)).toMatch(/\$147,415/);
    expect(formatTimeSaved(result.yearsSaved, result.remainderMonths)).toBe('5 years 5 months');
  });

  it('saves more when the extra repayment is higher', () => {
    const lower = calculateExtraRepaymentSavings({
      balance: 600000,
      annualRatePercent: 6,
      years: 30,
      extraMonthly: 300,
    });
    const higher = calculateExtraRepaymentSavings({
      balance: 600000,
      annualRatePercent: 6,
      years: 30,
      extraMonthly: 600,
    });

    expect(higher.interestSaved).toBeGreaterThan(lower.interestSaved);
    expect(higher.monthsSaved).toBeGreaterThan(lower.monthsSaved);
  });

  it('rejects balances, rates and terms that cannot be amortised', () => {
    expect(calculateExtraRepaymentSavings({ balance: 0, annualRatePercent: 6, years: 30, extraMonthly: 300 }).valid).toBe(false);
    expect(calculateExtraRepaymentSavings({ balance: 600000, annualRatePercent: -1, years: 30, extraMonthly: 300 }).valid).toBe(false);
    expect(calculateExtraRepaymentSavings({ balance: 600000, annualRatePercent: 6, years: 0, extraMonthly: 300 }).valid).toBe(false);
    expect(calculateExtraRepaymentSavings({ balance: 'nope', annualRatePercent: 6, years: 30, extraMonthly: 300 }).valid).toBe(false);
  });
});

describe('formatters', () => {
  it('formats Australian dollars and time saved', () => {
    expect(formatAud(0)).toMatch(/\$0/);
    expect(formatAud(1234.6)).toMatch(/\$1,235/);
    expect(formatTimeSaved(0, 0)).toBe('0 months');
    expect(formatTimeSaved(1, 0)).toBe('1 year');
    expect(formatTimeSaved(0, 1)).toBe('1 month');
    expect(formatTimeSaved(2, 1)).toBe('2 years 1 month');
  });
});
