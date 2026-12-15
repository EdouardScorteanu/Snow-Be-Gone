import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_PRICE_CAD,
  buildBookingMessage,
  buildEmailHref,
  buildSmsHref,
  calculateEstimate,
  formatPriceRange,
  generateShareableReferralCode,
  isReferralCodeValid,
  normalizeReferralCode,
  validateBookingForm,
} from './pricing';

test('base price is $15 for a small entrance with light snow and no seasonal discount', () => {
  assert.equal(BASE_PRICE_CAD, 15);
  const res = calculateEstimate({
    size: 'small',
    includePatio: false,
    snowfall: 'light',
    isSeasonal: false,
  });
  assert.equal(res.low, 15);
  assert.equal(res.high, 20);
  assert.equal(res.floor, 15);
  assert.equal(res.hasReferralDiscount, false);
});

test('base price applies 15% seasonal discount for small entrance with light snow', () => {
  const res = calculateEstimate({
    size: 'small',
    includePatio: false,
    snowfall: 'light',
    isSeasonal: true,
  });
  assert.equal(res.low, 13);
  assert.equal(res.high, 17);
  assert.equal(res.floor, 13);
});

test('valid referral code applies a 5% discount and normalizes code', () => {
  assert.equal(normalizeReferralCode(' neighbor5 '), 'NEIGHBOR5');
  assert.equal(isReferralCodeValid('ab'), false);
  assert.equal(isReferralCodeValid('snow-5'), true);

  const res = calculateEstimate({
    size: 'medium',
    includePatio: false,
    snowfall: 'moderate',
    isSeasonal: false,
    referralCode: ' snow-5 ',
  });
  // base=35 * 1.35 = 47.25 -> 47.25*0.95 = 44.8875 -> 45; high = (47.25+15)*0.95 = 59.1375 -> 59
  assert.equal(res.hasReferralDiscount, true);
  assert.equal(res.normalizedReferralCode, 'SNOW-5');
  assert.equal(res.low, 45);
  assert.equal(res.high, 59);
});

test('generateShareableReferralCode creates deterministic valid 5% referral codes', () => {
  const code1 = generateShareableReferralCode('Alex Martin', '123 rue des Érables');
  const code2 = generateShareableReferralCode('Alex Martin', '123 rue des Érables');
  assert.equal(code1, code2);
  assert.ok(code1.startsWith('ALEX-'));
  assert.ok(code1.endsWith('5'));
  assert.equal(isReferralCodeValid(code1), true);
});

test('formatPriceRange formats English and French ranges idiomatically', () => {
  assert.equal(formatPriceRange(15, 20, 'en'), '$15 – $20');
  assert.equal(formatPriceRange(15, 20, 'fr'), '15 $ – 20 $');
});

test('validateBookingForm catches missing fields and invalid referral codes', () => {
  const emptyErrors = validateBookingForm({
    name: '   ',
    contact: '',
    address: '',
    planType: 'seasonal',
    notes: '',
  });
  assert.deepEqual(emptyErrors, {
    name: 'required',
    contact: 'required',
    address: 'required',
  });

  const invalidReferralErrors = validateBookingForm({
    name: 'Alex Martin',
    contact: '(438) 555-0123',
    address: '123 Maple St',
    planType: 'one-time',
    referralCode: 'A!',
    notes: '',
  });
  assert.deepEqual(invalidReferralErrors, {
    referralCode: 'invalid',
  });

  const validEmailErrors = validateBookingForm({
    name: 'Alex Martin',
    contact: 'alex@example.com',
    address: '123 Maple St',
    planType: 'seasonal',
    referralCode: 'NEIGHBOR5',
    notes: '',
  });
  assert.deepEqual(validEmailErrors, {});
});

test('booking message and SMS/Email links include referral code in English and French', () => {
  const msg = buildBookingMessage(
    {
      name: 'Alex Martin',
      contact: '(438) 555-0123',
      address: '123 rue des Érables',
      planType: 'one-time',
      referralCode: 'alex5',
      notes: 'Small entrance ($15 base)',
    },
    'One-Time Shoveling ($15 base)',
    {
      intro: "Hi! I'd like to request snow shoveling.",
      nameLabel: 'Name',
      contactLabel: 'Contact',
      addressLabel: 'Address',
      planLabel: 'Plan',
      referralLabel: 'Referral Code',
      detailsLabel: 'Details',
      subjectPrefix: 'Snow Shoveling Request',
    },
  );

  assert.match(msg, /Name: Alex Martin/);
  assert.match(msg, /Referral Code: ALEX5/);
  assert.match(msg, /Details: Small entrance \(\$15 base\)/);

  const sms = buildSmsHref('+14388133482', msg);
  assert.ok(sms.startsWith('sms:+14388133482?&body='));
  assert.ok(sms.includes('ALEX5'));

  const email = buildEmailHref(
    'edouardscorteanu@gmail.com',
    'Demande de déneigement',
    '123 rue des Érables',
    msg,
  );
  assert.ok(email.startsWith('mailto:edouardscorteanu@gmail.com?subject='));
  assert.ok(email.includes('Demande%20de%20d%C3%A9neigement'));
});
