import React, {useState} from 'react';
import {CheckCircle2, MessageSquare, ShieldAlert, UserPlus} from 'lucide-react';
import {SECURITY_TRANSLATIONS} from '../../i18n/securityTranslations';
import {canSubmitPublicFeedback} from '../../security/rbac';
import type {
  LanguageCode,
  PublicFeedbackItem,
  UserRole,
} from '../../types/domain';

interface TopicFeedbackPanelProps {
  topicId: number;
  language: LanguageCode;
  activeRole: UserRole;
  feedbackItems: PublicFeedbackItem[];
  onSubmitFeedback: (
    topicId: number,
    message: string,
    language: LanguageCode
  ) => boolean;
  onGoToAccessPortal: () => void;
}

const BANNED_ABUSE_PATTERNS = [
  /аҳмақ|лаънат|дузд|фоҳиша/i,
  /дурак|идиот|шлюха|сама виновата/i,
  /ahmoq|axmoq|la'nat|aybdor/i,
  /idiot|stupid|blame the victim|slut/i,
];

export const TopicFeedbackPanel: React.FC<TopicFeedbackPanelProps> = ({
  topicId,
  language,
  activeRole,
  feedbackItems,
  onSubmitFeedback,
  onGoToAccessPortal,
}) => {
  const sec = SECURITY_TRANSLATIONS[language];
  const canPost = canSubmitPublicFeedback(activeRole);
  const topicFeedback = feedbackItems.filter((item) => item.topicId === topicId);

  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    setSavedNotice(false);

    const trimmed = message.trim();
    const hasBlockedTerm = BANNED_ABUSE_PATTERNS.some((rx) => rx.test(trimmed));
    if (trimmed.length < 6 || hasBlockedTerm) {
      setErrorMsg(sec.feedbackModerationError);
      return;
    }

    const ok = onSubmitFeedback(topicId, trimmed, language);
    if (ok) {
      setMessage('');
      setSavedNotice(true);
    } else {
      setErrorMsg(sec.feedbackModerationError);
    }
  };

  return (
    <section className="rounded-xl border border-[#DCE7E2] bg-[#FBFBF9] p-5 dark:border-[#1B4234] dark:bg-[#082017]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h3>{sec.feedbackTitle}</h3>
        </div>
        <span className="tabular-nums text-xs font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
          {topicFeedback.length}
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
        {sec.feedbackSubtitle}
      </p>

      {!canPost ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#B8903E]/45 bg-white p-4 dark:border-[#D4AE5C]/40 dark:bg-[#0C261D]">
          <p className="max-w-xl text-xs leading-relaxed text-[#11241D] dark:text-[#EDF4F1]">
            {sec.feedbackLoginPrompt}
          </p>
          <button
            type="button"
            onClick={onGoToAccessPortal}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0B3B2B] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{sec.feedbackLoginButton}</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div className="flex items-start gap-2 rounded-lg border border-[#B8903E]/35 bg-white px-3 py-2 text-[11px] text-[#5C736A] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#9DBCB0]">
            <ShieldAlert
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A742B] dark:text-[#D4AE5C]"
              aria-hidden="true"
            />
            <span>{sec.feedbackRuleNotice}</span>
          </div>

          <textarea
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={sec.feedbackPlaceholder}
            aria-label={sec.feedbackTitle}
            className="w-full rounded-xl border border-[#C7D8D1] bg-white p-3 text-xs leading-relaxed text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#0C261D] dark:text-white"
          />

          {errorMsg && (
            <p
              role="alert"
              className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
            >
              {errorMsg}
            </p>
          )}

          {savedNotice && (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{sec.feedbackSuccessNotice}</span>
            </p>
          )}

          <div>
            <button
              type="submit"
              className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#0B3B2B] px-5 py-1.5 text-xs font-semibold text-white hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
            >
              {sec.feedbackSubmitButton}
            </button>
          </div>
        </form>
      )}

      <div className="mt-4 space-y-2.5 border-t border-[#DCE7E2] pt-3 dark:border-[#1B4234]">
        {topicFeedback.length === 0 ? (
          <p className="text-xs text-[#5C736A] dark:text-[#9DBCB0]">
            {sec.feedbackEmptyList}
          </p>
        ) : (
          topicFeedback.map((entry) => (
            <article
              key={entry.id}
              className="rounded-lg border border-[#E3ECE8] bg-white p-3 text-xs dark:border-[#1B4234] dark:bg-[#0C261D]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                  {entry.authorName}
                </span>
                <span className="tabular-nums text-[#5C736A] dark:text-[#9DBCB0]">
                  {entry.createdAt}
                </span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#11241D] dark:text-[#EDF4F1]">
                {entry.message}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
};
