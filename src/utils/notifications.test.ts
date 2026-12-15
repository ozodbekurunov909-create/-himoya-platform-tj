import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALERTS_POOL,
  buildPeriodicAlerts,
  getDeviceNotificationPermissionState,
  getNotificationPermissionState,
  getPublishNotificationCopy,
  initHimoyaNotifications,
  resolveNotificationDecision,
  sendInstantNotification,
} from './notifications';

test('ALERTS_POOL includes 3 localized preventive alerts for tg, ru, uz, and en', () => {
  for (const lang of ['tg', 'ru', 'uz', 'en'] as const) {
    assert.equal(ALERTS_POOL[lang].length, 3);
    for (const item of ALERTS_POOL[lang]) {
      assert.ok(item.title.includes('ҲИМОЯ'));
      assert.ok(item.body.length >= 40);
    }
  }
});

test('buildPeriodicAlerts schedules every 6 hours with unique sequential IDs and allowWhileIdle', () => {
  const baseTime = Date.UTC(2026, 11, 14, 0, 0, 0);
  const alerts = buildPeriodicAlerts('tg', baseTime);

  assert.equal(alerts.length, 3);
  assert.deepEqual(
    alerts.map((a) => a.id),
    [100, 101, 102]
  );
  assert.equal(
    alerts[0].schedule.at.getTime(),
    baseTime + 6 * 60 * 60 * 1000
  );
  assert.equal(
    alerts[2].schedule.at.getTime(),
    baseTime + 18 * 60 * 60 * 1000
  );
  assert.equal(alerts[0].schedule.allowWhileIdle, true);
});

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

test('getPublishNotificationCopy formats localized record notifications cleanly', () => {
  const tgCopy = getPublishNotificationCopy('tg', 'Дастури амн', 'Душанбе');
  assert.ok(tgCopy.title.includes('ҲИМОЯ'));
  assert.equal(tgCopy.body, 'Дастури амн (Душанбе)');

  const uzCopy = getPublishNotificationCopy('uz', 'Yangi qo‘llanma', 'Xorug‘');
  assert.ok(uzCopy.title.includes('ҲИМОЯ'));
  assert.equal(uzCopy.body, 'Yangi qo‘llanma (Xorug‘)');
});

test('notification service degrades cleanly outside browser or native Android contexts', async () => {
  assert.equal(getNotificationPermissionState(), 'unsupported');
  assert.equal(await getDeviceNotificationPermissionState(), 'unsupported');
  assert.equal(await initHimoyaNotifications(), false);
  assert.equal(
    await sendInstantNotification('ҲИМОЯ', 'Test safety alert'),
    false
  );
});
