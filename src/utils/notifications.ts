import {Capacitor} from '@capacitor/core';
import {LocalNotifications} from '@capacitor/local-notifications';
import {PushNotifications} from '@capacitor/push-notifications';
import {
  app,
  FIREBASE_VAPID_KEY,
  savePushTokenToFirestore,
} from '../config/firebase';
import type {LanguageCode} from '../types/domain';

export const HIMOYA_ANDROID_CHANNEL_ID = 'himoya_security_alerts';
let pushListenersBound = false;

export type NotificationStatusState =
  | 'granted'
  | 'denied'
  | 'default'
  | 'unsupported';

export type NotificationInitDecision =
  | 'already-granted'
  | 'request-permission'
  | 'silent-pending'
  | 'blocked-or-denied'
  | 'unsupported';

export interface NotificationInitOptions {
  requestPermission?: boolean;
  language?: LanguageCode;
}

export interface InstantNotificationOptions {
  tag?: string;
  icon?: string;
}

export interface AlertPoolItem {
  title: string;
  body: string;
}

export const ALERTS_POOL: Record<LanguageCode, readonly AlertPoolItem[]> = {
  tg: [
    {
      title: 'ҲИМОЯ — Огоҳии амниятӣ',
      body: 'Пеш аз қабули пешниҳоди кор ё сафар ба хориҷа шартномаи расмӣ ва иҷозатномаро ҳатман санҷед.',
    },
    {
      title: 'ҲИМОЯ — Ҳифзи ҳуҷҷатҳои шахсӣ',
      body: 'Шиноснома ва ҳуҷҷатҳои шахсии худро ба ашхоси бегона ё миёнаравҳои ношинос насупоред.',
    },
    {
      title: 'ҲИМОЯ — Ёддошти ҳуқуқӣ',
      body: 'Дар сурати эҳсоси хатар ё таҳдид фавран ба рақамҳои боварии расмӣ ва мақомоти ваколатдор муроҷиат намоед.',
    },
  ],
  ru: [
    {
      title: 'ҲИМОЯ — Предупреждение безопасности',
      body: 'Перед согласием на работу или поездку за рубеж обязательно проверьте официальный договор и лицензию.',
    },
    {
      title: 'ҲИМОЯ — Защита личных документов',
      body: 'Никому не передавайте свой паспорт и личные документы посторонним лицам или непроверенным посредникам.',
    },
    {
      title: 'ҲИМОЯ — Правовое напоминание',
      body: 'При подозрении на опасность или угрозу незамедлительно обращайтесь на официальные горячие линии и в ведомства.',
    },
  ],
  uz: [
    {
      title: 'ҲИМОЯ — Xavfsizlik ogohlantirishi',
      body: 'Xorijda ish yoki safar takliflarini qabul qilishdan oldin rasmiy shartnoma va litsenziyani albatta tekshiring.',
    },
    {
      title: 'ҲИМОЯ — Shaxsiy hujjatlar himoyasi',
      body: 'Pasport va shaxsiy ma’lumotlaringizni begona shaxslar yoki tasdiqlanmagan vositachilarga topshirmang.',
    },
    {
      title: 'ҲИМОЯ — Huquqiy eslatma',
      body: 'Shubhali holat yoki tahdid sezilsa, zudlik bilan rasmiy ishonch telefonlari va vakolatli organlarga murojaat qiling.',
    },
  ],
  en: [
    {
      title: 'ҲИМОЯ — Safety Alert',
      body: 'Always verify written employment contracts and official agency licenses before accepting work or travel offers abroad.',
    },
    {
      title: 'ҲИМОЯ — Protect Personal Documents',
      body: 'Never hand over your passport or personal identity documents to strangers or unverified intermediaries.',
    },
    {
      title: 'ҲИМОЯ — Legal Reminder',
      body: 'If you encounter suspicious conditions or threats, contact official hotlines and authorized agencies immediately.',
    },
  ],
};

export function buildPeriodicAlerts(
  language: LanguageCode = 'tg',
  nowMs: number = Date.now()
) {
    const pool = ALERTS_POOL[language] ?? ALERTS_POOL.tg;
  return pool.map((item, idx) => ({
    id: 100 + idx,
    title: item.title,
    body: item.body,
    channelId: HIMOYA_ANDROID_CHANNEL_ID,
    schedule: {
      at: new Date(nowMs + (idx + 1) * 6 * 60 * 60 * 1000),
      allowWhileIdle: true,
    },
  }));
}

export function resolveNotificationDecision(params: {
  supported: boolean;
  permission: NotificationPermission | 'unsupported';
  requestPermission: boolean;
}): NotificationInitDecision {
  if (!params.supported || params.permission === 'unsupported') {
    return 'unsupported';
  }
  if (params.permission === 'granted') {
    return 'already-granted';
  }
  if (params.permission === 'denied') {
    return 'blocked-or-denied';
  }
  return params.requestPermission ? 'request-permission' : 'silent-pending';
}

export function getNotificationPermissionState(): NotificationStatusState {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  const perm = window.Notification.permission;
  if (perm === 'granted' || perm === 'denied' || perm === 'default') {
    return perm;
  }
  return 'unsupported';
}

export async function getDeviceNotificationPermissionState(): Promise<NotificationStatusState> {
  if (Capacitor.isNativePlatform()) {
    try {
      const perm = await LocalNotifications.checkPermissions();
      if (perm.display === 'granted') return 'granted';
      if (perm.display === 'denied') return 'denied';
      return 'default';
    } catch {
      return 'unsupported';
    }
  }
  return getNotificationPermissionState();
}

export function getPublishNotificationCopy(
  language: LanguageCode,
  recordTitle: string,
  recordLocation: string
): AlertPoolItem {
  const locationSuffix = recordLocation.trim() ? ` (${recordLocation.trim()})` : '';
  switch (language) {
    case 'ru':
      return {
        title: 'ҲИМОЯ — Опубликован новый официальный материал',
        body: `${recordTitle}${locationSuffix}`,
      };
    case 'uz':
      return {
        title: 'ҲИМОЯ — Yangi rasmiy ma’lumot joylandi',
        body: `${recordTitle}${locationSuffix}`,
      };
    case 'en':
      return {
        title: 'ҲИМОЯ — New Official Record Published',
        body: `${recordTitle}${locationSuffix}`,
      };
    case 'tg':
    default:
      return {
        title: 'ҲИМОЯ — Маводи нави расмӣ нашр шуд',
        body: `${recordTitle}${locationSuffix}`,
      };
  }
}

export async function ensureAndroidNotificationChannel(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await LocalNotifications.createChannel({
      id: HIMOYA_ANDROID_CHANNEL_ID,
      name: 'ҲИМОЯ — Огоҳиномаҳои расмӣ ва амният',
      description:
        'System lock-screen and notification-shade alerts for verified bulletins and safety reminders.',
      importance: 5,
      visibility: 1,
      sound: 'default',
      vibration: true,
    });
  } catch {
    // Ignore channel creation error on non-Android platforms
  }
}

export async function registerNativePushNotifications(
  language: LanguageCode = 'tg'
): Promise<boolean> {
  if (!Capacitor.isNativePlatform()) {
    return false;
  }

  try {
    let perm = await PushNotifications.checkPermissions();
    if (perm.receive === 'prompt') {
      perm = await PushNotifications.requestPermissions();
    }
    if (perm.receive !== 'granted') {
      return false;
    }

    if (!pushListenersBound) {
      pushListenersBound = true;
      await PushNotifications.addListener('registration', (token) => {
        const platform = Capacitor.getPlatform() === 'ios' ? 'ios' : 'android';
        void savePushTokenToFirestore(token.value, platform, language).catch(
          () => {
            // Firestore sync is optional until Firebase Auth is linked
          }
        );
      });

      await PushNotifications.addListener('pushNotificationReceived', (notif) => {
        const title = notif.title || 'ҲИМОЯ — Огоҳиномаи расмӣ';
        const body =
          notif.body ||
          'Маводи нави тасдиқшуда дар платформаи «ҲИМОЯ» нашр шуд.';
        void sendInstantNotification(title, body, {
          tag: `himoya-fcm-${Date.now()}`,
        });
      });
    }

    await PushNotifications.register();
    return true;
  } catch {
    return false;
  }
}

export async function schedulePeriodicAlerts(
  language: LanguageCode = 'tg'
): Promise<void> {
  if (!Capacitor.isNativePlatform()) {
    return;
  }

  try {
    await ensureAndroidNotificationChannel();
    const pending = await LocalNotifications.getPending();
    if (pending.notifications.length > 0) {
      await LocalNotifications.cancel({notifications: pending.notifications});
    }

    const notifications = buildPeriodicAlerts(language);
    await LocalNotifications.schedule({notifications});
  } catch {
    // Ignore scheduling errors outside native Capacitor contexts
  }
}

export async function initHimoyaNotifications(
  options: NotificationInitOptions = {}
): Promise<boolean> {
  const requestPermission = options.requestPermission ?? true;
  const language = options.language ?? 'tg';

  if (Capacitor.isNativePlatform()) {
    try {
      await ensureAndroidNotificationChannel();
      const permStatus = await LocalNotifications.checkPermissions();
      let finalState = permStatus.display;

      if (finalState !== 'granted' && requestPermission) {
        const req = await LocalNotifications.requestPermissions();
        finalState = req.display;
      }

      if (finalState !== 'granted') {
        return false;
      }

      await schedulePeriodicAlerts(language);
      if (requestPermission) {
        void registerNativePushNotifications(language);
      }
      return true;
    } catch {
      return false;
    }
  }

  const supported =
    typeof window !== 'undefined' && 'Notification' in window;
  const currentPermission = supported
    ? window.Notification.permission
    : 'unsupported';

  const decision = resolveNotificationDecision({
    supported,
    permission: currentPermission,
    requestPermission,
  });

  if (decision === 'already-granted') {
    void registerWebPushNotifications(language);
    return true;
  }
  if (decision !== 'request-permission') {
    return false;
  }

  try {
    const result = await window.Notification.requestPermission();
    if (result === 'granted') {
      void registerWebPushNotifications(language);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export async function registerWebPushNotifications(
  language: LanguageCode = 'tg'
): Promise<boolean> {
  if (
    Capacitor.isNativePlatform() ||
    !app ||
    !FIREBASE_VAPID_KEY.trim() ||
    typeof window === 'undefined' ||
    !('PushManager' in window) ||
    !('serviceWorker' in navigator)
  ) {
    return false;
  }

  try {
    const [{getMessaging, getToken, isSupported}, swReg] = await Promise.all([
      import('firebase/messaging'),
      navigator.serviceWorker.ready,
    ]);
    const supported = await isSupported();
    if (!supported) return false;
    const messaging = getMessaging(app);
    const token = await getToken(messaging, {
      vapidKey: FIREBASE_VAPID_KEY.trim(),
      serviceWorkerRegistration: swReg,
    });
    if (!token) return false;
    await savePushTokenToFirestore(token, 'web', language);
    return true;
  } catch {
    return false;
  }
}

export async function sendInstantNotification(
  title: string,
  body: string,
  options: InstantNotificationOptions = {}
): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    try {
      await ensureAndroidNotificationChannel();
      const perm = await LocalNotifications.checkPermissions();
      if (perm.display !== 'granted') {
        return false;
      }
      await LocalNotifications.schedule({
        notifications: [
          {
            id: Math.max(1, Math.floor(Date.now() % 100000)),
            title,
            body,
            channelId: HIMOYA_ANDROID_CHANNEL_ID,
            schedule: {at: new Date(Date.now() + 300)},
          },
        ],
      });
      return true;
    } catch {
      return false;
    }
  }

  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    try {
      const ch = new BroadcastChannel('himoya_notifications_v1');
      ch.postMessage({title, body, tag: options.tag ?? 'himoya-official-alert'});
      ch.close();
    } catch {
      // Ignore BroadcastChannel errors
    }
  }

  if (getNotificationPermissionState() !== 'granted') {
    return false;
  }

  const baseUrl =
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/';
  const icon = options.icon ?? `${baseUrl}pwa-192x192.png`;
  const tag = options.tag ?? 'himoya-official-alert';

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const registration = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise<null>((resolve) => {
          window.setTimeout(() => resolve(null), 500);
        }),
      ]);
      if (registration && typeof registration.showNotification === 'function') {
        await registration.showNotification(title, {
          body,
          icon,
          badge: icon,
          tag,
        });
        return true;
      }
    } catch {
      // Fallback cleanly to window.Notification
    }
  }

  try {
    new window.Notification(title, {
      body,
      icon,
      tag,
    });
    return true;
  } catch {
    return false;
  }
}
