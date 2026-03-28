import type { AIResult } from '../types';
import { Sparkles, Footprints, Clock3, Flag, MessageCircle, Brain, AlertCircle, CheckCircle2 } from 'lucide-react';

interface ResultSectionProps {
  result: AIResult | null;
  loading?: boolean;
  error?: string | null;
  onGentle?: () => void;
  onMarkComplete?: () => void;
  isCompleted?: boolean;
}

export function ResultSection({
  result,
  loading = false,
  error = null,
  onGentle,
  onMarkComplete,
  isCompleted = false,
}: ResultSectionProps) {
  if (loading) {
    return (
      <section className="py-12">
        <div className="card-elevated p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-[var(--color-primary-start)] to-[var(--color-primary-end)] flex items-center justify-center shadow-lg">
            <div className="w-8 h-8 border-3 border-white border-t-transparent rounded-full animate-spin" />
          </div>
          <p className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
            正在帮你拆解...
          </p>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            找到那个最小的、能让你开始的第一步
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-8">
        <div className="result-card result-card-tips p-5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-red-100)] flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-[var(--color-red-500)]" />
            </div>
            <div>
              <h3 className="font-semibold mb-1" style={{ color: 'var(--color-red-800)' }}>出错了</h3>
              <p className="text-sm" style={{ color: 'var(--color-red-600)' }}>{error}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="py-12 text-center">
        <div className="max-w-sm mx-auto py-10">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-[var(--color-primary-lighter)] to-[var(--color-accent-green-light)] flex items-center justify-center">
            <svg className="w-8 h-8 text-[var(--color-primary-start)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <p className="text-base font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
            准备好开始了
          </p>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            填写上面的信息，我会帮你找到那个可以开始的第一步
          </p>
        </div>
      </section>
    );
  }

  const planItems = Array.isArray(result.fifteen_min_plan)
    ? result.fifteen_min_plan
    : [result.fifteen_min_plan];

  return (
    <section className="py-8 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--color-primary-start)] to-[var(--color-primary-end)] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
            拆解好了
          </h2>
        </div>
        {isCompleted && (
          <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 bg-[var(--color-accent-green-light)] text-[var(--color-accent-green)] rounded-full font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            已完成
          </span>
        )}
      </div>

      <div className="grid gap-4">
        <div className="result-card">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-surface-muted)] flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[var(--color-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                是什么在阻碍你开始？
              </p>
              <p style={{ color: 'var(--color-text-secondary)' }}>{result.friction_source}</p>
            </div>
          </div>
        </div>

        <div className="result-card result-card-highlight">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary-start)] to-[var(--color-primary-end)] flex items-center justify-center flex-shrink-0 shadow-md">
              <Footprints className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: 'var(--color-primary-start)' }}>
                第一步可以做什么？
              </p>
              <p className="text-base font-semibold leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>
                {result.starter_action}
              </p>
            </div>
          </div>
        </div>

        <div className="result-card result-card-highlight">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary-end)] to-[var(--color-accent-green)] flex items-center justify-center flex-shrink-0 shadow-md">
              <Clock3 className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: 'var(--color-primary-end)' }}>
                接下来的15分钟
              </p>
              <ul className="space-y-3">
                {planItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[var(--color-primary-start)] to-[var(--color-primary-end)] text-white text-xs flex items-center justify-center font-bold mt-0.5 shadow-sm">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed" style={{ color: 'var(--color-text-primary)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-surface-muted)] flex items-center justify-center flex-shrink-0">
              <Flag className="w-5 h-5 text-[var(--color-accent-green)]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                今天的最小目标
              </p>
              <p style={{ color: 'var(--color-text-primary)' }}>{result.minimum_goal}</p>
            </div>
          </div>
        </div>

        <div className="result-card result-card-tips">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-amber)]/20 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5 text-[#D4960F]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: '#B8860B' }}>
                温和提醒
              </p>
              <p className="italic" style={{ color: 'var(--color-amber-800)' }}>
                {result.gentle_message}
              </p>
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-surface-muted)] flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 text-[var(--color-text-muted)]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                之后可以想一想
              </p>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{result.reflection_question}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        {onGentle && (
          <button
            onClick={onGentle}
            className="btn-secondary flex-1 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            再轻一点
          </button>
        )}
        {onMarkComplete && (
          <button
            onClick={onMarkComplete}
            className={`btn-primary flex-1 ${isCompleted ? 'bg-[var(--color-accent-green)]' : ''}`}
          >
            {isCompleted ? '已完成 ✓' : '标记完成'}
          </button>
        )}
      </div>
    </section>
  );
}
