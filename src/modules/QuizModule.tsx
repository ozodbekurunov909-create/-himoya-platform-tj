import React, {useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {Breadcrumbs} from '../components/ui/Breadcrumbs';
import {getLocalizedOfficialSource} from '../data/officialSources';
import {QUIZ_QUESTIONS} from '../data/quizQuestions';
import {UI_TRANSLATIONS} from '../i18n/translations';
import {evaluateQuizAnswers, isOptionCorrect} from '../utils/quizEngine';
import type {LanguageCode, RouteId} from '../types/domain';

interface QuizModuleProps {
  language: LanguageCode;
  onNavigate: (route: RouteId) => void;
  onOpenTopic: (topicId: number) => void;
}

const QUIZ_COPY: Record<
  LanguageCode,
  {
    subtitle: string;
    questionLabel: string;
    correctBadge: string;
    incorrectBadge: string;
    explanationLabel: string;
    relatedTopicLabel: string;
    nextQuestion: string;
    finishQuiz: string;
    resultsTitle: string;
    scoreSummary: (correct: number, total: number, pct: number) => string;
    tierMessages: Record<'excellent' | 'solid' | 'review', string>;
    restartLabel: string;
  }
> = {
  tg: {
    subtitle:
      'Саволномаи 10-бандии омӯзишӣ барои санҷиши дониш оид ба шартномаи бехатар, ҳифзи шиноснома, махфияти ҷабрдида ва қонунгузории ҶТ бидуни ҷамъоварии маълумоти шахсӣ.',
    questionLabel: 'Савол',
    correctBadge: 'Ҷавоби дуруст',
    incorrectBadge: 'Тавзеҳи ҳуқуқӣ',
    explanationLabel: 'Шарҳи расмӣ',
    relatedTopicLabel: 'Мутолиаи мавзӯи марбут',
    nextQuestion: 'Саволи навбатӣ',
    finishQuiz: 'Дидани натиҷаи ниҳоӣ',
    resultsTitle: 'Натиҷаи санҷиши дониш',
    scoreSummary: (c, t, p) =>
      `Шумо ба ${c} аз ${t} савол посухи дуруст додед (${p}%).`,
    tierMessages: {
      excellent:
        'Омодагии олӣ: шумо қоидаҳои бехатарӣ, ҳифзи ҳуҷҷатҳо ва кафолатҳои Қонуни ҶТ № 1096-ро хуб медонед.',
      solid:
        'Натиҷаи хуб: асосҳои бехатариро медонед, аммо мутолиаи мавзӯъҳои Базаи ҳуқуқӣ донишро боз ҳам мустаҳкам мекунад.',
      review:
        'Тавсия мешавад мавзӯъҳои бахши «Огоҳӣ ва пешгирӣ»-ро бодиққат хонда, санҷишро дубора гузаронед.',
    },
    restartLabel: 'Аз нав оғоз кардани санҷиш',
  },
  ru: {
    subtitle:
      'Обучающий тест из 10 ситуаций для проверки знаний о трудовых договорах, защите паспорта, конфиденциальности и законах РТ без сбора персональных данных.',
    questionLabel: 'Вопрос',
    correctBadge: 'Верный ответ',
    incorrectBadge: 'Правовое разъяснение',
    explanationLabel: 'Официальный комментарий',
    relatedTopicLabel: 'Изучить связанную тему',
    nextQuestion: 'Следующий вопрос',
    finishQuiz: 'Показать итоговый результат',
    resultsTitle: 'Результаты проверки знаний',
    scoreSummary: (c, t, p) =>
      `Вы правильно ответили на ${c} из ${t} вопросов (${p}%).`,
    tierMessages: {
      excellent:
        'Отличная подготовка: вы уверенно ориентируетесь в мерах профилактики и гарантиях Закона РТ № 1096.',
      solid:
        'Хороший результат: основные правила усвоены, но изучение Правовой базы поможет закрепить детали.',
      review:
        'Рекомендуется внимательно ознакомиться с материалами раздела профилактики и пройти тест повторно.',
    },
    restartLabel: 'Пройти тест заново',
  },
  uz: {
    subtitle:
      'Xavfsiz shartnoma, pasportni asrash, jabrlanuvchi maxfiyligi va Tojikiston qonunchiligi bo‘yicha shaxsiy ma’lumotlarsiz 10 savollik bilim sinovi.',
    questionLabel: 'Savol',
    correctBadge: 'To‘g‘ri javob',
    incorrectBadge: 'Huquqiy tushuntirish',
    explanationLabel: 'Rasmiy izoh',
    relatedTopicLabel: 'Tegishli mavzuni o‘qish',
    nextQuestion: 'Keyingi savol',
    finishQuiz: 'Yakuniy natijani ko‘rish',
    resultsTitle: 'Bilim sinovi natijasi',
    scoreSummary: (c, t, p) =>
      `Siz ${t} ta savoldan ${c} tasiga to‘g‘ri javob berdingiz (${p}%).`,
    tierMessages: {
      excellent:
        'A’lo tayyorgarlik: xavfsizlik qoidalari va 1096-sonli Qonun kafolatlarini yaxshi bilasiz.',
      solid:
        'Yaxshi natija: asosiy qoidalarni bilasiz, ammo Huquqiy baza bo‘limidagi mavzularni ham ko‘rib chiqish foydali.',
      review:
        'Ogohlantirish va oldini olish mavzularini diqqat bilan o‘qib chiqib, sinovni qayta topshirish tavsiya etiladi.',
    },
    restartLabel: 'Sinovni qayta boshlash',
  },
  en: {
    subtitle:
      'A 10-question scenario assessment covering contract safety, passport control, victim confidentiality, and Tajikistan law with zero personal data collection.',
    questionLabel: 'Question',
    correctBadge: 'Correct Answer',
    incorrectBadge: 'Legal Clarification',
    explanationLabel: 'Official Explanation',
    relatedTopicLabel: 'Study Related Topic',
    nextQuestion: 'Next Question',
    finishQuiz: 'View Final Results',
    resultsTitle: 'Assessment Summary',
    scoreSummary: (c, t, p) =>
      `You answered ${c} out of ${t} questions correctly (${p}%).`,
    tierMessages: {
      excellent:
        'Strong readiness: you clearly understand prevention safeguards and Tajikistan Law No. 1096.',
      solid:
        'Solid foundation: reviewing the Legal Repository topics will reinforce remaining statutory details.',
      review:
        'Please review the Awareness & Prevention library carefully and retake the assessment.',
    },
    restartLabel: 'Retake Assessment',
  },
};

export const QuizModule: React.FC<QuizModuleProps> = ({
  language,
  onNavigate,
  onOpenTopic,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const copy = QUIZ_COPY[language];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenOptionId = answers[currentQuestion.id];
  const isAnswered = Boolean(chosenOptionId);
  const isCorrect = isOptionCorrect(currentQuestion, chosenOptionId);
  const summary = evaluateQuizAnswers(QUIZ_QUESTIONS, answers);

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleAdvance = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  return (
    <div className="winter-frost-surface py-8 sm:py-10">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            language={language}
            items={[{label: ui.navLabels.quiz, current: true}]}
            onNavigateHome={onNavigate}
          />

          <div className="flex items-center gap-3">
            <span className="tabular-nums text-xs font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
              {copy.questionLabel} {currentIndex + 1} / {QUIZ_QUESTIONS.length}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#C7D8D1] bg-white px-4 py-1.5 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#EBF2F6] dark:border-[#1E4A3B] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.backToHome}</span>
            </button>
          </div>
        </div>

        {/* Module Header */}
        <section className="mb-6 rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm sm:p-7 dark:border-[#1B4234] dark:bg-[#0C261D]">
          <div className="flex flex-wrap items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#0B3B2B]/20 bg-[#EBF2F6] text-[#0B3B2B] dark:border-[#245644] dark:bg-[#103227] dark:text-[#E2EFE9]">
              <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="max-w-2xl">
              <p className="tabular-nums text-xs font-semibold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
                04 · {ui.brandTitle}
              </p>
              <h1 className="font-editorial mt-1 text-2xl font-bold text-[#0B3B2B] sm:text-3xl dark:text-white">
                {ui.moduleTitles.quiz}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#3C5249] sm:text-base dark:text-[#B5CBC2]">
                {copy.subtitle}
              </p>
            </div>
          </div>
        </section>

        {showSummary ? (
          <section className="rounded-2xl border border-[#B8903E]/50 bg-white p-6 shadow-sm sm:p-8 dark:border-[#D4AE5C]/40 dark:bg-[#0C261D]">
            <p className="text-xs font-semibold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
              {ui.moduleTitles.quiz}
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-bold text-[#0B3B2B] sm:text-3xl dark:text-white">
              {copy.resultsTitle}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] p-5 sm:grid-cols-3 dark:border-[#1B4234] dark:bg-[#082017]">
              <div>
                <p className="text-xs text-[#5C736A] dark:text-[#9DBCB0]">
                  {copy.correctBadge}
                </p>
                <p className="tabular-nums font-editorial mt-1 text-3xl font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                  {summary.correctCount} / {summary.totalQuestions}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C736A] dark:text-[#9DBCB0]">%</p>
                <p className="tabular-nums font-editorial mt-1 text-3xl font-bold text-[#0B3B2B] dark:text-white">
                  {summary.percentage}%
                </p>
              </div>
              <div className="sm:col-span-1">
                <p className="text-xs leading-relaxed text-[#11241D] dark:text-[#EDF4F1]">
                  {copy.scoreSummary(
                    summary.correctCount,
                    summary.totalQuestions,
                    summary.percentage
                  )}
                </p>
              </div>
            </div>

            <p className="mt-5 rounded-xl border border-[#0B3B2B]/20 bg-[#EFF5F8] p-4 text-sm leading-relaxed text-[#0B3B2B] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]">
              {copy.tierMessages[summary.tier]}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B3B2B] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{copy.restartLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('awareness')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C7D8D1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{ui.navLabels.awareness}</span>
              </button>
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm sm:p-8 dark:border-[#1B4234] dark:bg-[#0C261D]">
            {/* Progress Strip */}
            <div className="mb-6">
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E3ECE8] dark:bg-[#13382B]">
                <div
                  className="h-full bg-[#0B3B2B] transition-all duration-200 dark:bg-[#D4AE5C]"
                  style={{
                    width: `${
                      ((currentIndex + (isAnswered ? 1 : 0)) /
                        QUIZ_QUESTIONS.length) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>

            <p className="text-xs font-semibold text-[#9A742B] dark:text-[#D4AE5C]">
              {currentQuestion.category[language]}
            </p>
            <h2 className="font-editorial mt-2 text-xl font-bold leading-snug text-[#0B3B2B] sm:text-2xl dark:text-white">
              {currentQuestion.prompt[language]}
            </h2>

            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option) => {
                const selected = chosenOptionId === option.id;
                const optionIsCorrect =
                  option.id === currentQuestion.correctOptionId;

                let stateClasses =
                  'border-[#C7D8D1] bg-[#FBFBF9] text-[#11241D] hover:border-[#0B3B2B] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]';

                if (isAnswered) {
                  if (optionIsCorrect) {
                    stateClasses =
                      'border-[#0B3B2B] bg-[#0B3B2B]/10 text-[#0B3B2B] dark:border-[#D4AE5C] dark:bg-[#D4AE5C]/15 dark:text-[#D4AE5C]';
                  } else if (selected) {
                    stateClasses =
                      'border-[#8C161D] bg-[#8C161D]/10 text-[#8C161D] dark:border-[#C94B56] dark:bg-[#7F1D24]/25 dark:text-[#F5B4BA]';
                  } else {
                    stateClasses =
                      'border-[#DCE7E2] bg-[#F7F9FA] text-[#5C736A] opacity-75 dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#9DBCB0]';
                  }
                }

                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(option.id)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm leading-relaxed transition-colors ${stateClasses}`}
                  >
                    <span className="mt-0.5 font-bold uppercase">
                      {option.id}.
                    </span>
                    <span className="flex-1">{option.text[language]}</span>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="mt-6 space-y-4 border-t border-[#E3ECE8] pt-5 dark:border-[#1B4234]">
                <div
                  className={`rounded-xl border p-4 ${
                    isCorrect
                      ? 'border-[#0B3B2B]/35 bg-[#EFF5F8] text-[#0B3B2B] dark:border-[#D4AE5C]/40 dark:bg-[#082017] dark:text-[#EDF4F1]'
                      : 'border-[#8C161D]/35 bg-[#8C161D]/5 text-[#11241D] dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/20 dark:text-[#EDF4F1]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {isCorrect ? (
                      <CheckCircle2
                        className="h-4 w-4 text-[#0B3B2B] dark:text-[#D4AE5C]"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="h-4 w-4 text-[#8C161D] dark:text-[#F5B4BA]"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {isCorrect ? copy.correctBadge : copy.incorrectBadge}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed">
                    <strong className="font-semibold">
                      {copy.explanationLabel}:{' '}
                    </strong>
                    {currentQuestion.explanation[language]}
                  </p>
                  <p className="mt-2 text-xs text-[#5C736A] dark:text-[#9DBCB0]">
                    {ui.officialSourceLabel}:{' '}
                    {getLocalizedOfficialSource(
                      currentQuestion.officialSource,
                      language
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenTopic(currentQuestion.topicId)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C7D8D1] bg-white px-4 py-2 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#245644] dark:bg-[#082017] dark:text-[#D4AE5C]"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {copy.relatedTopicLabel} (#
                      {String(currentQuestion.topicId).padStart(2, '0')})
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAdvance}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B3B2B] px-6 py-2 text-sm font-semibold text-white hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
                  >
                    <span>
                      {currentIndex + 1 < QUIZ_QUESTIONS.length
                        ? copy.nextQuestion
                        : copy.finishQuiz}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};
