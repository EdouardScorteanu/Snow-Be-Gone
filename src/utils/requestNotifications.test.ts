import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, parseAndValidateRequest } from './requestNotifications.ts';

test('escapeHtml neutralizes HTML injection attempts', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script>'),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;',
  );
});

test('parseAndValidateRequest requires phone, keeps email and time slots optional, and formats 25% name-based referral', () => {
  const invalid = parseAndValidateRequest(
    {
      name: '',
      phone: '',
      email: 'not-an-email',
      address: '',
      preferredDate: '',
      preferredTimeSlots: ['06:00'],
    },
    '2026-12-16',
  );
  assert.equal(invalid.ok, false);
  if (!invalid.ok) {
    assert.equal(invalid.errors.name, 'required');
    assert.equal(invalid.errors.phone, 'required');
    assert.equal(invalid.errors.email, 'invalid');
    assert.equal(invalid.errors.address, 'required');
    assert.equal(invalid.errors.preferredDate, 'required');
    assert.equal(invalid.errors.preferredTimeSlots, 'invalid');
  }

  const validNoEmailNoHour = parseAndValidateRequest(
    {
      name: 'Sam Lee',
      phone: '514-555-0199',
      address: '88 Pine Rd',
      planType: 'seasonal',
      preferredDate: '2026-12-20',
      preferredTimeSlots: [],
      lang: 'en',
    },
    '2026-12-16',
  );
  assert.equal(validNoEmailNoHour.ok, true);
  if (validNoEmailNoHour.ok) {
    assert.match(validNoEmailNoHour.data.htmlBody, /Flexible/);
    assert.match(validNoEmailNoHour.data.htmlBody, /15% off/);
  }

  const valid = parseAndValidateRequest(
    {
      name: 'Alex <Martin>',
      phone: '(438) 555-0123',
      email: 'alex@example.com',
      address: '123 Maple Street',
      planType: 'one-time',
      preferredDate: '2026-12-19',
      preferredTimeSlots: ['10:00', '06:30'],
      includeCarClearing: true,
      referralCode: 'Sophie Tremblay',
      notes: 'Small entrance ($20 base)',
      lang: 'en',
    },
    '2026-12-16',
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.values.referralCode, 'Sophie Tremblay');
    assert.equal(valid.data.values.preferredDate, '2026-12-19');
    assert.deepEqual(valid.data.values.preferredTimeSlots, ['06:30', '10:00']);
    assert.equal(valid.data.hasEarlyMorning, true);
    assert.equal(valid.data.values.includeCarClearing, true);
    assert.ok(valid.data.shareableReferralCode.startsWith('ALEX-'));
    assert.ok(valid.data.shareableReferralCode.endsWith('25'));
    assert.match(valid.data.subject, /123 Maple Street \(2026-12-19\)/);
    assert.match(valid.data.textBody, /Sophie Tremblay/);
    assert.match(valid.data.textBody, /6:30 AM, 10:00 AM/);
    assert.match(valid.data.textBody, /\+\$10/);
    assert.match(valid.data.htmlBody, /Alex &lt;Martin&gt;/);
    assert.match(valid.data.htmlBody, /25% off next shoveling/);
    assert.ok(!valid.data.htmlBody.includes('<Martin>'));
  }

  const morningSlotOnly = parseAndValidateRequest(
    {
      name: 'Sam Lee',
      phone: '(438) 555-0199',
      address: '45 Pine Ave',
      planType: 'seasonal',
      preferredDate: '2026-12-20',
      preferredTimeSlots: ['08:00'],
      includeCarClearing: false,
      lang: 'en',
    },
    '2026-12-16',
  );
  assert.equal(morningSlotOnly.ok, true);
  if (morningSlotOnly.ok) {
    assert.equal(morningSlotOnly.data.hasEarlyMorning, true);
    assert.match(morningSlotOnly.data.textBody, /Morning Slot \(6:30 AM – 8:30 AM\): \+\$10/);
  }
});
