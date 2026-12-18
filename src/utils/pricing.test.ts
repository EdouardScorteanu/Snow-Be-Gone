import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_PRICE_CAD,
  DAYTIME_TIME_SLOTS,
  MORNING_TIME_SLOTS,
  buildBookingMessage,
  buildEmailHref,
  buildSmsHref,
  calculateEstimate,
  formatPriceRange,
  formatTimeSlot,
  generateShareableReferralCode,
  hasEarlyMorningSelection,
  isEarlyMorningSlot,
  isReferralCodeValid,
  isValidScheduledDate,
  isValidTimeSlot,
  normalizeReferralCode,
  sortTimeSlots,
  validateBookingForm,
} from './pricing';

test('estimator small no-patio light snow base is $15 with no discount', () => {
  assert.equal(BASE_PRICE_CAD, 20);
  const res = calculateEstimate({
    size: 'small',
    includePatio: false,
    snowfall: 'light',
    isSeasonal: false,
  });
  assert.equal(res.low, 15);
  assert.equal(res.high, 15);
  assert.equal(res.floor, 15);
  assert.equal(res.hasReferralDiscount, false);
});

test('estimator applies +5 medium, +10 large, +5 moderate, +10 heavy, +10 patio, +10 car', () => {
  const medMod = calculateEstimate({
    size: 'medium',
    includePatio: false,
    snowfall: 'moderate',
    isSeasonal: false,
  });
  assert.equal(medMod.low, 25); // 15 + 5 + 5
  assert.equal(medMod.high, 25);

  const largeHeavyPatioCar = calculateEstimate({
    size: 'large',
    includePatio: true,
    includeCar: true,
    snowfall: 'heavy',
    isSeasonal: false,
  });
  assert.equal(largeHeavyPatioCar.low, 55); // 15 + 10 + 10 + 10 + 10
  assert.equal(largeHeavyPatioCar.high, 55);
});

test('estimator applies 15% seasonal discount cleanly', () => {
  const res = calculateEstimate({
    size: 'small',
    includePatio: false,
    snowfall: 'light',
    isSeasonal: true,
  });
  assert.equal(res.low, 13); // Math.round(15 * 0.85) = 13
  assert.equal(res.high, 13);
  assert.equal(res.floor, 13);
});

test('car snow clearing adds $10 to estimator', () => {
  const res = calculateEstimate({
    size: 'small',
    includePatio: false,
    includeCar: true,
    snowfall: 'light',
    isSeasonal: false,
  });
  assert.equal(res.low, 25); // 15 + 10
  assert.equal(res.high, 25);
});

test('referral accepts friend names and applies 25% discount preview', () => {
  assert.equal(normalizeReferralCode('  Alex   Martin '), 'Alex Martin');
  assert.equal(isReferralCodeValid('A'), false);
  assert.equal(isReferralCodeValid('Alex Martin'), true);
  assert.equal(isReferralCodeValid('Marie-Élise'), true);

  const res = calculateEstimate({
    size: 'medium',
    includePatio: false,
    snowfall: 'moderate',
    isSeasonal: false,
    referralCode: ' Alex Martin ',
  });
  assert.equal(res.hasReferralDiscount, true);
  assert.equal(res.normalizedReferralCode, 'Alex Martin');
  // (15 + 5 + 5) * 0.75 = 18.75 -> 19
  assert.equal(res.low, 19);
  assert.equal(res.high, 19);
});

test('generateShareableReferralCode creates deterministic valid 25% reference codes', () => {
  const code1 = generateShareableReferralCode('Alex Martin', '123 rue des Érables');
  const code2 = generateShareableReferralCode('Alex Martin', '123 rue des Érables');
  assert.equal(code1, code2);
  assert.ok(code1.startsWith('ALEX-'));
  assert.ok(code1.endsWith('25'));
  assert.equal(isReferralCodeValid(code1), true);
});

test('formatPriceRange formats single values and ranges in English and French', () => {
  assert.equal(formatPriceRange(15, 15, 'en'), '$15');
  assert.equal(formatPriceRange(15, 15, 'fr'), '15 $');
  assert.equal(formatPriceRange(20, 25, 'en'), '$20 – $25');
  assert.equal(formatPriceRange(20, 25, 'fr'), '20 $ – 25 $');
});

test('time slot helpers start at 6:30 AM, group morning 6:30–8:30 AM, and format EN/FR', () => {
  assert.deepEqual([...MORNING_TIME_SLOTS], [
    '06:30',
    '07:00',
    '07:30',
    '08:00',
    '08:30',
  ]);
  assert.equal(DAYTIME_TIME_SLOTS[0], '09:00');
  assert.equal(DAYTIME_TIME_SLOTS[DAYTIME_TIME_SLOTS.length - 1], '20:00');

  assert.equal(isValidTimeSlot('06:00'), false);
  assert.equal(isValidTimeSlot('05:30'), false);
  assert.equal(isValidTimeSlot('06:30'), true);
  assert.equal(isValidTimeSlot('20:00'), true);
  assert.equal(isValidTimeSlot('21:00'), false);

  assert.equal(isEarlyMorningSlot('06:30'), true);
  assert.equal(isEarlyMorningSlot('07:00'), true);
  assert.equal(isEarlyMorningSlot('07:30'), true);
  assert.equal(isEarlyMorningSlot('08:00'), true);
  assert.equal(isEarlyMorningSlot('08:30'), true);
  assert.equal(isEarlyMorningSlot('09:00'), false);
  assert.equal(hasEarlyMorningSelection(['08:00', '10:00']), true);
  assert.equal(hasEarlyMorningSelection(['09:00', '19:30']), false);
  assert.deepEqual(sortTimeSlots(['14:00', '06:30', '14:00', '06:00']), [
    '06:30',
    '14:00',
  ]);
  assert.equal(formatTimeSlot('06:30', 'en'), '6:30 AM');
  assert.equal(formatTimeSlot('20:00', 'en'), '8:00 PM');
  assert.equal(formatTimeSlot('20:00', 'fr'), '20 h 00');
});

test('isValidScheduledDate rejects past dates and impossible calendar dates', () => {
  assert.equal(isValidScheduledDate('2026-12-16', '2026-12-16'), true);
  assert.equal(isValidScheduledDate('2027-01-05', '2026-12-16'), true);
  assert.equal(isValidScheduledDate('2026-12-15', '2026-12-16'), false);
  assert.equal(isValidScheduledDate('2027-02-30', '2026-12-16'), false);
  assert.equal(isValidScheduledDate('not-a-date', '2026-12-16'), false);
});

test('validateBookingForm requires phone, makes email and time slots optional, and checks invalid formats', () => {
  const emptyErrors = validateBookingForm(
    {
      name: '   ',
      phone: '',
      email: '',
      address: '',
      planType: 'seasonal',
      preferredDate: '',
      preferredTimeSlots: [],
      notes: '',
    },
    '2026-12-16',
  );
  assert.deepEqual(emptyErrors, {
    name: 'required',
    phone: 'required',
    address: 'required',
    preferredDate: 'required',
  });

  const badEmailAndPhone = validateBookingForm(
    {
      name: 'Alex Martin',
      phone: '123',
      email: 'not-an-email',
      address: '123 Maple St',
      planType: 'one-time',
      preferredDate: '2026-12-18',
      preferredTimeSlots: ['06:00'],
      notes: '',
    },
    '2026-12-16',
  );
  assert.deepEqual(badEmailAndPhone, {
    phone: 'invalid',
    email: 'invalid',
    preferredTimeSlots: 'invalid',
  });

  const phoneOnlyNoHour = validateBookingForm(
    {
      name: 'Alex Martin',
      phone: '(438) 555-0123',
      email: '',
      address: '123 Maple St',
      planType: 'seasonal',
      preferredDate: '2026-12-18',
      preferredTimeSlots: [],
      referralCode: 'Sophie Tremblay',
      notes: '',
    },
    '2026-12-16',
  );
  assert.deepEqual(phoneOnlyNoHour, {});
});

test('booking message and SMS/Email links include phone, optional email, date, optional slots, early surcharge, car clearing, and referrer', () => {
  const msg = buildBookingMessage(
    {
      name: 'Alex Martin',
      phone: '(438) 555-0123',
      email: 'alex@example.com',
      address: '123 rue des Érables',
      planType: 'one-time',
      preferredDate: '2026-12-18',
      preferredTimeSlots: ['06:30', '09:00'],
      includeCarClearing: true,
      referralCode: 'Sophie Tremblay',
      notes: 'Small entrance ($20 base)',
    },
    'One-Time Shoveling ($20 base)',
    {
      intro: "Hi! I'd like to request snow shoveling.",
      nameLabel: 'Name',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      addressLabel: 'Address',
      planLabel: 'Plan',
      dateLabel: 'Preferred Date',
      timeSlotsLabel: 'The shoveling will be done at (prior to)',
      earlyNoteLabel: 'Morning Slot (6:30 AM – 8:30 AM)',
      earlyNoteValue: '+$10 cash surcharge',
      carLabel: 'Unsnow Car',
      carYes: 'Yes (+$10–$20)',
      carNo: 'No',
      referralLabel: 'Referred By',
      detailsLabel: 'Details',
      subjectPrefix: 'Snow Shoveling Request',
    },
    ['6:30 AM', '9:00 AM'],
  );

  assert.match(msg, /Name: Alex Martin/);
  assert.match(msg, /Phone: \(438\) 555-0123/);
  assert.match(msg, /Email: alex@example\.com/);
  assert.match(msg, /Preferred Date: 2026-12-18/);
  assert.match(msg, /The shoveling will be done at \(prior to\): 6:30 AM, 9:00 AM/);
  assert.match(msg, /Morning Slot \(6:30 AM – 8:30 AM\): \+\$10 cash surcharge/);
  assert.match(msg, /Unsnow Car: Yes \(\+\$10–\$20\)/);
  assert.match(msg, /Referred By: Sophie Tremblay/);

  const sms = buildSmsHref('+14388133482', msg);
  assert.ok(sms.startsWith('sms:+14388133482?&body='));
  assert.ok(sms.includes('Sophie'));

  const email = buildEmailHref(
    'edouardscorteanu@gmail.com',
    'Demande de déneigement',
    '123 rue des Érables',
    msg,
  );
  assert.ok(email.startsWith('mailto:edouardscorteanu@gmail.com?subject='));
  assert.ok(email.includes('Demande%20de%20d%C3%A9neigement'));
});
