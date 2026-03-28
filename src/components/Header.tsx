import { Settings } from 'lucide-react';

interface HeaderProps {
  onOpenSettings: () => void;
}

export function Header({ onOpenSettings }: HeaderProps) {
  return (
    <header className="py-8 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--color-primary-start)] to-[var(--color-primary-end)] flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h1 style={{ color: 'var(--color-text-primary)' }} className="text-2xl font-bold tracking-tight">
              先做一点
            </h1>
          </div>
          <p className="text-[var(--color-text-secondary)] text-[15px] leading-relaxed max-w-md">
            把压着你的事，拆成今天能开始的轻量一步
          </p>
        </div>
        <button
          onClick={onOpenSettings}
          className="p-3 rounded-xl hover:bg-[var(--color-surface-muted)] transition-all text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] active:scale-95"
          aria-label="打开设置"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
