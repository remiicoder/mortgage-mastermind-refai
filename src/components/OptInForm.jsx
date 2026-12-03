import { useActionState, useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LANDING } from '../content/landing.js';
import { buildLeadPayload, submitLead } from '../lib/submitLead.js';
import { trackLead } from '../lib/tracking.js';
import { normalizeMobile, validateEmail, validateFirstName, validateMobile } from '../lib/validation.js';
import Button from './Button.jsx';
import { LockIcon } from './Icons.jsx';
import styles from './OptInForm.module.css';

const copy = LANDING.form;

export default function OptInForm() {
  const navigate = useNavigate();
  const firstNameId = useId();
  const emailId = useId();
  const mobileId = useId();
  const firstNameErrorId = useId();
  const emailErrorId = useId();
  const mobileErrorId = useId();
  const hintId = useId();

  const [fields, setFields] = useState({ firstName: '', email: '', mobile: '' });
  const [errors, setErrors] = useState({ firstName: '', email: '', mobile: '' });
  const [formError, setFormError] = useState('');
  const [succeeded, setSucceeded] = useState(false);

  function onChange(event) {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setFormError('');
  }

  function onBlur(event) {
    const { name, value } = event.target;
    const message =
      name === 'firstName' ? validateFirstName(value) : name === 'email' ? validateEmail(value) : validateMobile(value);
    setErrors((current) => ({ ...current, [name]: message }));
  }

  async function action(_previous, formData) {
    const firstName = String(formData.get('firstName') || '');
    const email = String(formData.get('email') || '');
    const mobile = String(formData.get('mobile') || '');
    const honeypot = String(formData.get('mm_hp') || '').trim();
    const nextErrors = {
      firstName: validateFirstName(firstName),
      email: validateEmail(email),
      mobile: validateMobile(mobile),
    };
    setErrors(nextErrors);
    setSucceeded(false);

    if (nextErrors.firstName || nextErrors.email || nextErrors.mobile) {
      setFormError('');
      const invalid = nextErrors.firstName ? 'firstName' : nextErrors.email ? 'email' : 'mobile';
      document.querySelector(`#opt-in [name="${invalid}"]`)?.focus();
      return;
    }

    const payload = buildLeadPayload({
      firstName: firstName.trim(),
      email: email.trim(),
      mobile: normalizeMobile(mobile),
    });

    if (!honeypot) {
      const result = await submitLead(payload);
      if (!result.ok) {
        setFormError(result.error || copy.error);
        return;
      }
      trackLead();
    }

    setFormError('');
    setSucceeded(true);
    navigate('/thank-you');
  }

  const [, formAction, isPending] = useActionState(action, null);

  return (
    <form id="opt-in" className={styles.form} action={formAction} noValidate aria-busy={isPending}>
      {formError ? (
        <p className="form-banner" role="alert">
          {formError}
        </p>
      ) : null}
      {succeeded ? (
        <p className="form-success" role="status">
          {copy.success}
        </p>
      ) : null}
      <div className="field">
        <label className="field-label" htmlFor={firstNameId}>
          {copy.firstNameLabel}
          <span className="visually-hidden"> required</span>
        </label>
        <input
          id={firstNameId}
          className="text-input"
          name="firstName"
          type="text"
          autoComplete="given-name"
          autoCapitalize="words"
          required
          minLength={2}
          maxLength={80}
          value={fields.firstName}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={errors.firstName ? 'true' : 'false'}
          aria-describedby={errors.firstName ? firstNameErrorId : undefined}
          disabled={isPending}
        />
        {errors.firstName ? (
          <p id={firstNameErrorId} className="field-error" role="alert">
            {errors.firstName}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label className="field-label" htmlFor={emailId}>
          {copy.emailLabel}
          <span className="visually-hidden"> required</span>
        </label>
        <input
          id={emailId}
          className="text-input"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck="false"
          required
          maxLength={254}
          value={fields.email}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? emailErrorId : undefined}
          disabled={isPending}
        />
        {errors.email ? (
          <p id={emailErrorId} className="field-error" role="alert">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label className="field-label" htmlFor={mobileId}>
          {copy.mobileLabel} <span className="field-hint">{copy.mobileHint}</span>
        </label>
        <input
          id={mobileId}
          className="text-input"
          name="mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0412 345 678"
          maxLength={20}
          value={fields.mobile}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={errors.mobile ? 'true' : 'false'}
          aria-describedby={errors.mobile ? mobileErrorId : hintId}
          disabled={isPending}
        />
        <span id={hintId} className="visually-hidden">
          Optional. {copy.mobileHint}.
        </span>
        {errors.mobile ? (
          <p id={mobileErrorId} className="field-error" role="alert">
            {errors.mobile}
          </p>
        ) : null}
      </div>
      <input type="hidden" name="source" value={copy.source} />
      <div className={styles.honeypot} aria-hidden="true">
        <label>
          {copy.honeypotLabel}
          <input name="mm_hp" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <Button type="submit" block disabled={isPending}>
        {isPending ? (
          <>
            <span className={styles.spinner} aria-hidden="true" />
            {copy.pending}
          </>
        ) : (
          copy.submit
        )}
      </Button>
      <p className={styles.micro}>
        <LockIcon />
        <span>{copy.micro}</span>
      </p>
    </form>
  );
}
