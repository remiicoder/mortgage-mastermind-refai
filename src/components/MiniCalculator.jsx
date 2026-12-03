import { useId, useState } from 'react';
import { LANDING } from '../content/landing.js';
import { calculateExtraRepaymentSavings, formatAud, formatTimeSaved } from '../lib/calculator.js';
import { scrollToForm } from '../lib/scrollToForm.js';
import styles from './MiniCalculator.module.css';

const copy = LANDING.calculator;

export default function MiniCalculator() {
  const [balance, setBalance] = useState(String(copy.defaults.balance));
  const [rate, setRate] = useState(String(copy.defaults.rate));
  const [years, setYears] = useState(String(copy.defaults.years));
  const [extra, setExtra] = useState(copy.defaults.extra);
  const extraId = useId();
  const result = calculateExtraRepaymentSavings({
    balance,
    annualRatePercent: rate,
    years,
    extraMonthly: extra,
  });
  const percent = ((extra - copy.extraMin) / (copy.extraMax - copy.extraMin)) * 100;

  return (
    <div className={styles.panel}>
      <div className={styles.inputs}>
        <NumberField label={copy.balanceLabel} prefix="$" value={balance} onChange={setBalance} min="0" step="1000" />
        <NumberField label={copy.rateLabel} suffix="%" value={rate} onChange={setRate} min="0" max="30" step="0.1" />
        <NumberField label={copy.termLabel} suffix={copy.yearsSuffix} value={years} onChange={setYears} min="1" max="40" step="1" />
        <div className="field">
          <label className="field-label" htmlFor={extraId}>
            {copy.extraLabel}
          </label>
          <div className={styles.sliderRow}>
            <input
              id={extraId}
              className={styles.slider}
              type="range"
              min={copy.extraMin}
              max={copy.extraMax}
              step={copy.extraStep}
              value={extra}
              onChange={(event) => setExtra(Number(event.target.value))}
              aria-valuemin={copy.extraMin}
              aria-valuemax={copy.extraMax}
              aria-valuenow={extra}
              aria-valuetext={`${formatAud(extra)} ${copy.perMonth}`}
              style={{ '--fill': `${percent}%` }}
            />
            <output className={styles.output} htmlFor={extraId}>
              {formatAud(extra)}
            </output>
          </div>
        </div>
      </div>
      <div className={styles.results} aria-live="polite">
        {result.valid ? (
          <>
            <p>
              <span className={styles.resultLabel}>{copy.interestLabel}</span>
              <strong className={styles.resultValue}>{formatAud(result.interestSaved)}</strong>
            </p>
            <p>
              <span className={styles.resultLabel}>{copy.timeLabel}</span>
              <strong className={styles.resultValue}>
                {formatTimeSaved(result.yearsSaved, result.remainderMonths)}
              </strong>
            </p>
          </>
        ) : (
          <p className={styles.invalid}>{copy.invalid}</p>
        )}
      </div>
      <a className={styles.toolkit} href="#opt-in" onClick={scrollToForm}>
        {copy.toolkitCta}
      </a>
      <p className={styles.disclaimer}>{copy.disclaimer}</p>
    </div>
  );
}

function NumberField({ label, value, onChange, prefix, suffix, ...rest }) {
  const id = useId();
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <span className={styles.affix}>
        {prefix ? <span aria-hidden="true">{prefix}</span> : null}
        <input
          id={id}
          className="text-input"
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          {...rest}
        />
        {suffix ? <span aria-hidden="true">{suffix}</span> : null}
      </span>
    </div>
  );
}
