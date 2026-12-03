const MONTHS_IN_YEAR = 12;

function invalidResult() {
  return {
    valid: false,
    interestSaved: 0,
    monthsSaved: 0,
    yearsSaved: 0,
    remainderMonths: 0,
    baselineInterest: 0,
    acceleratedInterest: 0,
    baselineMonths: 0,
    acceleratedMonths: 0,
  };
}

/**
 * Standard principal-and-interest repayment for a fixed monthly rate.
 * A zero rate is a straight division of the balance across the term.
 */
export function scheduledMonthlyRepayment(balance, annualRatePercent, termMonths) {
  if (termMonths <= 0) return 0;
  const monthlyRate = annualRatePercent / 100 / MONTHS_IN_YEAR;
  if (monthlyRate === 0) return balance / termMonths;
  const growth = (1 + monthlyRate) ** termMonths;
  return (balance * monthlyRate * growth) / (growth - 1);
}

/**
 * Walk a loan month by month. The final month pays whatever is left,
 * so a schedule that starts on the exact amortising repayment finishes
 * on the original term.
 */
export function amortise({ balance, annualRatePercent, monthlyPayment, maxMonths }) {
  if (!(balance > 0)) return { months: 0, interest: 0, paidOff: true };

  const monthlyRate = annualRatePercent / 100 / MONTHS_IN_YEAR;
  let remaining = balance;
  let interest = 0;
  let months = 0;
  const cap = maxMonths ?? MONTHS_IN_YEAR * 100;

  while (remaining > 0.005 && months < cap) {
    const interestDue = remaining * monthlyRate;
    if (monthlyPayment <= interestDue + 1e-6) {
      return { months: null, interest: null, paidOff: false };
    }

    const owed = remaining + interestDue;
    if (monthlyPayment >= owed - 1e-6) {
      interest += interestDue;
      remaining = 0;
      months += 1;
      break;
    }

    interest += interestDue;
    remaining = owed - monthlyPayment;
    months += 1;
  }

  return { months, interest, paidOff: remaining <= 0.005 };
}

/**
 * Interest and time saved by adding a constant extra monthly repayment.
 * Assumes the interest rate stays constant and repayments are principal and interest.
 */
export function calculateExtraRepaymentSavings({
  balance,
  annualRatePercent,
  years,
  extraMonthly,
} = {}) {
  const principal = Number(balance);
  const rate = Number(annualRatePercent);
  const termYears = Number(years);
  const extra = Number(extraMonthly);

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(rate) ||
    !Number.isFinite(termYears) ||
    !Number.isFinite(extra) ||
    principal <= 0 ||
    rate < 0 ||
    termYears <= 0 ||
    extra < 0
  ) {
    return invalidResult();
  }

  const termMonths = Math.round(termYears * MONTHS_IN_YEAR);
  if (termMonths <= 0) return invalidResult();

  const basePayment = scheduledMonthlyRepayment(principal, rate, termMonths);
  const shared = { balance: principal, annualRatePercent: rate, maxMonths: termMonths + 1 };
  const baseline = amortise({ ...shared, monthlyPayment: basePayment });
  const accelerated = amortise({ ...shared, monthlyPayment: basePayment + extra });

  if (!baseline.paidOff || !accelerated.paidOff) return invalidResult();

  const interestSaved = Math.max(0, baseline.interest - accelerated.interest);
  const monthsSaved = Math.max(0, baseline.months - accelerated.months);

  return {
    valid: true,
    interestSaved,
    monthsSaved,
    yearsSaved: Math.floor(monthsSaved / MONTHS_IN_YEAR),
    remainderMonths: monthsSaved % MONTHS_IN_YEAR,
    baselineInterest: baseline.interest,
    acceleratedInterest: accelerated.interest,
    baselineMonths: baseline.months,
    acceleratedMonths: accelerated.months,
  };
}

export function formatAud(amount) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(Math.round(Number(amount) || 0));
}

export function formatTimeSaved(yearsSaved, remainderMonths) {
  const years = Number(yearsSaved) || 0;
  const months = Number(remainderMonths) || 0;
  if (years === 0 && months === 0) return '0 months';

  const yearLabel = years === 1 ? '1 year' : `${years} years`;
  const monthLabel = months === 1 ? '1 month' : `${months} months`;
  if (years === 0) return monthLabel;
  if (months === 0) return yearLabel;
  return `${yearLabel} ${monthLabel}`;
}
