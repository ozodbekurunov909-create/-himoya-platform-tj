import type {
  EducationalTopic,
  LanguageCode,
  TopicSection,
} from '../../types/domain';
import {getLocalizedOfficialSource} from '../officialSources';
import {BATCH_1_TOPICS} from './batch1';
import {BATCH_2_TOPICS} from './batch2';
import {BATCH_3_TOPICS} from './batch3';
import {BATCH_4_TOPICS} from './batch4';

export const ALL_TOPICS: readonly EducationalTopic[] = [
  ...BATCH_1_TOPICS,
  ...BATCH_2_TOPICS,
  ...BATCH_3_TOPICS,
  ...BATCH_4_TOPICS,
].sort((a, b) => a.id - b.id);

export function getTopicsBySection(
  section: TopicSection
): EducationalTopic[] {
  return ALL_TOPICS.filter((topic) => topic.sections.includes(section));
}

export function getTopicById(id: number): EducationalTopic | undefined {
  return ALL_TOPICS.find((topic) => topic.id === id);
}

export function getTopicCategories(
  topics: readonly EducationalTopic[],
  language: LanguageCode
): string[] {
  const unique = new Set<string>();
  for (const topic of topics) {
    unique.add(topic.categoryLabel[language]);
  }
  return Array.from(unique);
}

export function filterTopics(
  topics: readonly EducationalTopic[],
  language: LanguageCode,
  query: string,
  selectedCategory: string
): EducationalTopic[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.replace(/^#+/, ''))
    .filter(Boolean);

  return topics.filter((topic) => {
    const category = topic.categoryLabel[language];
    if (selectedCategory && category !== selectedCategory) {
      return false;
    }

    if (tokens.length === 0) {
      return true;
    }

    const localized = topic.translations[language];
    const localizedSource = getLocalizedOfficialSource(
      topic.officialSource,
      language
    );
    const haystack = [
      String(topic.id),
      localized.title,
      localized.summary,
      category,
      topic.officialSource,
      localizedSource,
      ...localized.paragraphs,
      ...localized.warningSigns,
      ...localized.practicalTips,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}
