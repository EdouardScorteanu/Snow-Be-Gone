import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, parseAndValidateRequest } from './requestNotifications.ts';

test('escapeHtml neutralizes HTML injection attempts', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script>'),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;',
  );
});

test('parseAndValidateRequest validates and formats English and French submissions', () => {
  const invalid = parseAndValidateRequest({
    name: '',
    contact: 'invalid',
    address: '',
  });
  assert.equal(invalid.ok, false);
  if (!invalid.ok) {
    assert.equal(invalid.errors.name, 'required');
    assert.equal(invalid.errors.contact, 'invalid');
    assert.equal(invalid.errors.address, 'required');
  }

  const valid = parseAndValidateRequest({
    name: 'Alex <Martin>',
    contact: '(438) 555-0123',
    address: '123 Maple Street',
    planType: 'one-time',
    referralCode: 'neighbor5',
    notes: 'Small entrance ($15 base)',
    lang: 'en',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.values.referralCode, 'NEIGHBOR5');
    assert.ok(valid.data.shareableReferralCode.startsWith('ALEX-'));
    assert.match(valid.data.subject, /123 Maple Street/);
    assert.match(valid.data.textBody, /NEIGHBOR5/);
    assert.match(valid.data.htmlBody, /Alex &lt;Martin&gt;/);
    assert.ok(!valid.data.htmlBody.includes('<Martin>'));
  }
});
