import test from 'node:test';
import assert from 'node:assert/strict';
import {
  digestPassportIdentity,
  MAX_ATTACHMENT_BYTES,
  validateMediaAttachment,
  validatePassportInputs,
} from './devicePermissions';

test('validatePassportInputs rejects single-word names and invalid passport strings, masks valid ones', () => {
  assert.deepEqual(validatePassportInputs('Ali', 'AA1234567'), {
    ok: false,
    reason: 'name',
  });
  assert.deepEqual(validatePassportInputs('Алиев Сорбон', '123'), {
    ok: false,
    reason: 'passport',
  });

  const valid = validatePassportInputs('  Алиев   Сорбон ', 'ab 1234567');
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.normalizedName, 'Алиев Сорбон');
    assert.equal(valid.masked, 'AB*****67');
  }
});

test('digestPassportIdentity returns stable 64-char hex digest', async () => {
  const d1 = await digestPassportIdentity('Алиев Сорбон', 'AB 1234567');
  const d2 = await digestPassportIdentity('алиев сорбон', 'ab1234567');
  assert.equal(d1.length, 64);
  assert.match(d1, /^[a-f0-9]{64}$/);
  assert.equal(d1, d2);
});

test('validateMediaAttachment enforces allowed file types and 25MB boundary', () => {
  assert.deepEqual(
    validateMediaAttachment({
      name: 'guide.pdf',
      type: 'application/pdf',
      size: 1024,
    }),
    {ok: true}
  );
  assert.deepEqual(
    validateMediaAttachment({
      name: 'video.mp4',
      type: 'video/mp4',
      size: MAX_ATTACHMENT_BYTES + 1,
    }),
    {ok: false, reason: 'size'}
  );
  assert.deepEqual(
    validateMediaAttachment({
      name: 'malware.exe',
      type: 'application/x-msdownload',
      size: 2048,
    }),
    {ok: false, reason: 'type'}
  );
});
