import { useState } from 'react';
import type { TaskRecord } from '../types';
import { Clock, Trash2, CheckCircle, ChevronRight } from 'lucide-react';

interface HistorySectionProps {
  records: TaskRecord[];
  onDelete: (id: string) => void;
  onSelect: (record: TaskRecord) => void;
  onClearAll?: () => void;
  currentRecordId?: string | null;
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60));
      if (minutes < 5) return '刚刚';
      return `${minutes}分钟前`;
    }
    return `${hours}小时前`;
  } else if (days === 1) {
    return '昨天';
  } else if (days < 7) {
    return `${days}天前`;
  } else {
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }
}

export function HistorySection({ records, onDelete, onSelect, onClearAll, currentRecordId }: HistorySectionProps) {
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleDeleteClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirmDelete(id);
  };

  const handleConfirmDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(id);
    setConfirmDelete(null);
  };

  return (
    <section className="py-8 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--color-primary-lighter)] to-[var(--color-accent-green-light)] flex items-center justify-center">
            <Clock className="w-4 h-4 text-[var(--color-primary-start)]" />
          </div>
          <h2 className="text-base font-bold" style={{ color: 'var(--color-text-primary)' }}>
            历史记录
          </h2>
          <span className="text-sm px-2 py-0.5 rounded-full bg-[var(--color-surface-muted)]" style={{ color: 'var(--color-text-muted)' }}>
            {records.length}
          </span>
        </div>
        {onClearAll && (
          <button
            onClick={onClearAll}
            className="text-sm hover:text-[var(--color-red-500)] transition-colors"
            style={{ color: 'var(--color-text-muted)' }}
          >
            清空全部
          </button>
        )}
      </div>

      {records.length === 0 ? (
        <div className="card py-12 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[var(--color-primary-lighter)] to-[var(--color-accent-green-light)] flex items-center justify-center">
            <Clock className="w-6 h-6 text-[var(--color-primary-start)]" />
          </div>
          <p className="text-base font-medium mb-2" style={{ color: 'var(--color-text-secondary)' }}>
            还没有拆解记录
          </p>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            完成一次拆解后会显示在这里
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map((record) => (
            <div
              key={record.id}
              className={`history-card ${currentRecordId === record.id ? 'active' : ''} ${record.completed ? 'completed' : ''}`}
              onClick={() => onSelect(record)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    {record.completed ? (
                      <CheckCircle className="w-4 h-4 text-[var(--color-accent-green)] flex-shrink-0" />
                    ) : currentRecordId === record.id ? (
                      <ChevronRight className="w-4 h-4 text-[var(--color-primary-start)] flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 flex-shrink-0" style={{ borderColor: 'var(--color-border-medium)' }} />
                    )}
                    <p className={`text-sm leading-relaxed ${record.completed ? 'line-through' : ''}`} style={{ color: record.completed ? 'var(--color-text-muted)' : 'var(--color-text-primary)' }}>
                      {record.task}
                    </p>
                  </div>
                  <div className="flex items-center flex-wrap gap-x-3 gap-y-1.5 ml-6 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    <span>{formatDate(record.createdAt)}</span>
                    <span className="w-1 h-1 rounded-full bg-[var(--color-border-medium)]" />
                    <span>{record.availableTime}</span>
                    <span className="w-1 h-1 rounded-full bg-[var(--color-border-medium)]" />
                    <span>{record.emotion}</span>
                    {record.result?.starter_action && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-[var(--color-border-medium)]" />
                        <span className="truncate max-w-[100px]" style={{ color: 'var(--color-text-secondary)' }}>
                          {record.result.starter_action}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  {confirmDelete === record.id ? (
                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={(e) => handleConfirmDelete(record.id, e)}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-red-500)] text-white hover:bg-[var(--color-red-600)] transition-colors"
                      >
                        确认
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmDelete(null);
                        }}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--color-surface-muted)] hover:bg-[var(--color-border-light)] transition-colors"
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        取消
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => handleDeleteClick(record.id, e)}
                      className="p-2 rounded-xl text-[var(--color-text-muted)] hover:text-[var(--color-red-500)] hover:bg-[var(--color-red-50)] opacity-0 group-hover:opacity-100 transition-all"
                      aria-label="删除记录"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
