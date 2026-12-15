import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createOfficialMediaRecord,
  filterMediaBulletins,
  OFFICIAL_MEDIA_BULLETINS,
  validateOfficialMediaDraft,
} from './mediaBulletins';
import {
  ALL_MAPPED_OFFICIAL_SOURCES,
  getLocalizedOfficialSource,
} from './officialSources';
import type {LanguageCode} from '../types/domain';

test('Every official media bulletin includes exact ISO date, authorized publisher, and mapped statutory source', () => {
  const langs: LanguageCode[] = ['tg', 'ru', 'uz', 'en'];
  assert.ok(OFFICIAL_MEDIA_BULLETINS.length >= 4);

  for (const item of OFFICIAL_MEDIA_BULLETINS) {
    assert.match(item.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(
      Object.prototype.hasOwnProperty.call(ALL_MAPPED_OFFICIAL_SOURCES, item.source),
      `Unmapped official source on media bulletin ${item.id}: ${item.source}`
    );
    assert.ok(item.hashtags.length > 0);
    for (const lang of langs) {
      assert.ok(item.title[lang].trim().length > 8);
      assert.ok(item.publishedBy[lang].trim().length > 5);
      assert.ok(item.location[lang].trim().length > 3);
      assert.ok(getLocalizedOfficialSource(item.source, lang).length > 8);
    }
  }
});

test('filterMediaBulletins filters cleanly by hashtag, region, and keyword across languages', () => {
  const allTg = filterMediaBulletins(OFFICIAL_MEDIA_BULLETINS, 'tg', '');
  assert.equal(allTg.length, OFFICIAL_MEDIA_BULLETINS.length);

  const byTag = filterMediaBulletins(OFFICIAL_MEDIA_BULLETINS, 'tg', '#1096');
  assert.ok(byTag.some((m) => m.id === 'media-law-1096'));

  const byRegion = filterMediaBulletins(OFFICIAL_MEDIA_BULLETINS, 'ru', 'Хатлон');
  assert.equal(byRegion.length, 1);
  assert.equal(byRegion[0]?.id, 'media-safe-migration');

  const empty = filterMediaBulletins(OFFICIAL_MEDIA_BULLETINS, 'uz', 'nonexistent-query-999');
  assert.equal(empty.length, 0);
});

test('validateOfficialMediaDraft blocks unauthorized, undated, or unsourced posts and creates valid records', () => {
  const validDraft = {
    agencyName: 'ВКД Ҷумҳурии Тоҷикистон',
    agencyVerified: true,
    publishedAt: '2026-12-14',
    source: 'Қонуни ҶТ № 1096',
    location: 'Душанбе',
    title: 'Тадбирҳои нави пешгирӣ дар фасли зимистон',
    description: 'Тавсияҳои расмӣ оид ба санҷиши шартномаҳои корӣ пеш аз сафар.',
    hashtagsRaw: 'Ҳимоя, Қонун1096',
    privacyConfirmed: true,
  };

  assert.deepEqual(validateOfficialMediaDraft(validDraft, 'tg'), {ok: true});

  const noAuth = validateOfficialMediaDraft({...validDraft, agencyVerified: false}, 'tg');
  assert.equal(noAuth.ok, false);

  const badDate = validateOfficialMediaDraft({...validDraft, publishedAt: '14-12'}, 'ru');
  assert.equal(badDate.ok, false);

  const noSource = validateOfficialMediaDraft({...validDraft, source: 'abc'}, 'uz');
  assert.equal(noSource.ok, false);

  const noPrivacy = validateOfficialMediaDraft({...validDraft, privacyConfirmed: false}, 'en');
  assert.equal(noPrivacy.ok, false);

  const record = createOfficialMediaRecord({
    ...validDraft,
    attachment: {
      name: 'official_notice.pdf',
      type: 'application/pdf',
      size: 2048,
    },
  });
  assert.ok(record.id.startsWith('media-official-'));
  assert.equal(record.publishedAt, '2026-12-14');
  assert.deepEqual(record.hashtags, ['#Ҳимоя', '#Қонун1096']);
  assert.equal(record.title.tg, validDraft.title);
  assert.equal(record.title.uz, validDraft.title);
  assert.equal(record.fileName?.tg, 'official_notice.pdf');
  assert.equal(record.attachmentMime, 'application/pdf');
  assert.equal(record.attachmentSize, 2048);

  const abuseRejected = validateOfficialMediaDraft(
    {...validDraft, description: 'Бул муроҷиат дар бораи худаш гунаҳкор будани шахс аст.'},
    'tg'
  );
  assert.equal(abuseRejected.ok, false);
  if (!abuseRejected.ok) {
    assert.ok(abuseRejected.reason.includes('ҷабрдида'));
  }

  const rumorRejected = validateOfficialMediaDraft(
    {...validDraft, title: 'Tasdiqlanmagan mish-mish va vahima xabari'},
    'uz'
  );
  assert.equal(rumorRejected.ok, false);
  if (!rumorRejected.ok) {
    assert.ok(rumorRejected.reason.includes('Qoida buzilishi'));
  }
});
