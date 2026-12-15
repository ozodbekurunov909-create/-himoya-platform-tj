import assert from 'node:assert/strict';
import test from 'node:test';
import type {LanguageCode} from '../../types/domain';
import {
  ALL_TOPICS,
  filterTopics,
  getTopicById,
  getTopicsBySection,
} from './index';

const LANGUAGES: readonly LanguageCode[] = ['tg', 'ru', 'uz', 'en'];

test('ALL_TOPICS contains all 40 unique topics numbered 1 through 40', () => {
  assert.equal(ALL_TOPICS.length, 40);

  const ids = ALL_TOPICS.map((t) => t.id);
  const uniqueIds = new Set(ids);
  assert.equal(uniqueIds.size, 40);

  for (let expected = 1; expected <= 40; expected += 1) {
    assert.ok(getTopicById(expected), `Expected topic ${expected} to exist`);
  }
});

test('every topic includes exact date, official source, and full 4-language structured guidance', () => {
  for (const topic of ALL_TOPICS) {
    assert.equal(
      topic.publishedDate,
      '13.12.2026',
      `Topic ${topic.id} must have verified date 13.12.2026`
    );
    assert.ok(
      topic.officialSource.trim().length > 8,
      `Topic ${topic.id} must cite an official source`
    );
    assert.ok(
      topic.sections.length >= 1,
      `Topic ${topic.id} must belong to awareness or legal`
    );

    for (const lang of LANGUAGES) {
      assert.ok(topic.categoryLabel[lang].trim().length > 0);
      const copy = topic.translations[lang];
      assert.ok(copy.title.trim().length > 0, `Missing title for #${topic.id} (${lang})`);
      assert.ok(copy.summary.trim().length > 0, `Missing summary for #${topic.id} (${lang})`);
      assert.ok(
        copy.paragraphs.length >= 2,
        `Topic #${topic.id} (${lang}) should have at least 2 paragraphs`
      );
      assert.ok(
        copy.warningSigns.length >= 2,
        `Topic #${topic.id} (${lang}) should list warning signs`
      );
      assert.ok(
        copy.practicalTips.length >= 2,
        `Topic #${topic.id} (${lang}) should list practical tips`
      );
      assert.ok(
        copy.videoChapters.length >= 2,
        `Topic #${topic.id} (${lang}) should include briefing chapters`
      );
      assert.ok(copy.videoDuration.trim().length > 0);
    }
  }
});

test('section and search filters locate awareness and legal topics cleanly', () => {
  const awareness = getTopicsBySection('awareness');
  const legal = getTopicsBySection('legal');

  assert.ok(awareness.length >= 25);
  assert.ok(legal.length >= 15);

  const byArticle = filterTopics(ALL_TOPICS, 'tg', '130¹', '');
  assert.ok(byArticle.some((topic) => topic.id === 40));

  const byTopicNumber = filterTopics(ALL_TOPICS, 'uz', 'pasport', '');
  assert.ok(byTopicNumber.length >= 1);

  const byHashtag = filterTopics(ALL_TOPICS, 'tg', '#1096', '');
  assert.ok(byHashtag.length >= 1);
});
