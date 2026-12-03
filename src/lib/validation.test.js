import { describe, expect, it } from 'vitest';
import { LANDING } from '../content/landing.js';
import { normalizeMobile, validateEmail, validateFirstName, validateMobile } from './validation.js';

const copy = LANDING.form.validation;

describe('validateFirstName', () => {
  it('requires at least two characters', () => {
    expect(validateFirstName('')).toBe(copy.nameRequired);
    expect(validateFirstName('  A ')).toBe(copy.nameShort);
    expect(validateFirstName(' Al ')).toBe('');
    expect(validateFirstName("O'Brien")).toBe('');
  });
});

describe('validateEmail', () => {
  it('requires a normal email address', () => {
    expect(validateEmail('')).toBe(copy.emailRequired);
    expect(validateEmail('alex')).toBe(copy.emailInvalid);
    expect(validateEmail('alex@example')).toBe(copy.emailInvalid);
    expect(validateEmail(' a@b.c ')).toBe(copy.emailInvalid);
    expect(validateEmail(' alex@example.com ')).toBe('');
  });
});

describe('validateMobile', () => {
  it('allows a blank mobile and accepts Australian mobiles', () => {
    expect(validateMobile('')).toBe('');
    expect(validateMobile('   ')).toBe('');
    expect(validateMobile('0412 345 678')).toBe('');
    expect(validateMobile('0412345678')).toBe('');
    expect(validateMobile('+61 412 345 678')).toBe('');
    expect(validateMobile('61412345678')).toBe('');
    expect(normalizeMobile('0412 345 678')).toBe('+61412345678');
  });

  it('rejects numbers that are not Australian mobiles', () => {
    expect(validateMobile('02 1234 5678')).toBe(copy.mobileInvalid);
    expect(validateMobile('0412 345')).toBe(copy.mobileInvalid);
    expect(validateMobile('0412 345 6789')).toBe(copy.mobileInvalid);
    expect(normalizeMobile('02 9876 5432')).toBe('');
  });
});
