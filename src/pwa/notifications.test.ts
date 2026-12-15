import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNotificationPermissionState,
  initHimoyaNotifications,
  resolveNotificationDecision,
  sendInstantNotification,
} from './notifications';

test('resolveNotificationDecision enforces silent check vs explicit prompt boundaries', () => {
  assert.equal(
    resolveNotificationDecision({
      supported: false,
      permission: 'unsupported',
      requestPermission: true,
    }),
    'unsupported'
  );
  assert.equal(
    resolveNotificationDecision({
      supported: true,
      permission: 'granted',
      requestPermission: false,
    }),
    'already-granted'
  );
  assert.equal(
    resolveNotificationDecision({
      supported: true,
      permission: 'denied',
      requestPermission: true,
    }),
    'blocked-or-denied'
  );
  assert.equal(
    resolveNotificationDecision({
      supported: true,
      permission: 'default',
      requestPermission: false,
    }),
    'silent-pending'
  );
  assert.equal(
    resolveNotificationDecision({
      supported: true,
      permission: 'default',
      requestPermission: true,
    }),
    'request-permission'
  );
});

test('notification helpers degrade safely outside browser contexts', async () => {
  assert.equal(getNotificationPermissionState(), 'unsupported');
  assert.equal(await initHimoyaNotifications(), false);
  assert.equal(
    await sendInstantNotification('ҲИМОЯ', 'Test notification'),
    false
  );
});
