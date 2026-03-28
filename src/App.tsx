import { useState, useEffect, useCallback, useRef } from 'react';
import { Header, InputSection, ResultSection, HistorySection, SettingsPanel } from './components';
import type { TaskInput, TaskRecord, AIResult } from './types';
import { loadRecords, addRecord, deleteRecord, updateRecord, clearAllRecords, loadSettings } from './lib/storage';
import { generateTaskBreakdown, APIError } from './api/minimax';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function App() {
  const [records, setRecords] = useState<TaskRecord[]>([]);
  const [currentResult, setCurrentResult] = useState<AIResult | null>(null);
  const [currentInput, setCurrentInput] = useState<TaskInput | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentRecordId, setCurrentRecordId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  }, []);

  const scrollToResult = useCallback(() => {
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, []);

  const handleSubmit = useCallback(async (input: TaskInput) => {
    const settingsData = loadSettings();

    if (!settingsData.apiKey) {
      setError('请先在设置中配置 API Key');
      setSettingsOpen(true);
      return;
    }

    setCurrentInput(input);
    setLoading(true);
    setError(null);

    try {
      const result = await generateTaskBreakdown(input, settingsData, false);
      setCurrentResult(result);

      const newRecord: TaskRecord = {
        id: generateId(),
        task: input.task,
        availableTime: input.availableTime,
        energy: input.energy,
        emotion: input.emotion,
        goalLevel: input.goalLevel,
        allowBreak: input.allowBreak,
        result,
        createdAt: Date.now(),
      };

      addRecord(newRecord);
      setRecords(loadRecords());
      setCurrentRecordId(newRecord.id);
      showToast('拆解完成');
      scrollToResult();
    } catch (e) {
      if (e instanceof APIError) {
        setError(e.message);
      } else {
        setError('发生未知错误，请稍后重试');
      }
    } finally {
      setLoading(false);
    }
  }, [showToast, scrollToResult]);

  const handleGentle = useCallback(async () => {
    if (!currentInput || !currentResult) return;

    const settingsData = loadSettings();

    if (!settingsData.apiKey) {
      setError('请先在设置中配置 API Key');
      setSettingsOpen(true);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await generateTaskBreakdown(currentInput, settingsData, true, currentResult);
      setCurrentResult(result);

      if (currentRecordId) {
        updateRecord(currentRecordId, { result });
        setRecords(loadRecords());
        showToast('已重新拆解');
        scrollToResult();
      }
    } catch (e) {
      if (e instanceof APIError) {
        setError(e.message);
      } else {
        setError('发生未知错误，请稍后重试');
      }
    } finally {
      setLoading(false);
    }
  }, [currentInput, currentResult, currentRecordId, showToast, scrollToResult]);

  const handleMarkComplete = useCallback(() => {
    if (!currentRecordId) return;

    const record = records.find(r => r.id === currentRecordId);
    if (record) {
      const newCompleted = !record.completed;
      updateRecord(currentRecordId, { completed: newCompleted });
      setRecords(loadRecords());
      showToast(newCompleted ? '已标记完成' : '已取消完成');
    }
  }, [currentRecordId, records, showToast]);

  const handleDelete = useCallback((id: string) => {
    deleteRecord(id);
    setRecords(loadRecords());
    if (currentRecordId === id) {
      setCurrentRecordId(null);
    }
    showToast('已删除');
  }, [currentRecordId, showToast]);

  const handleClearAll = useCallback(() => {
    if (window.confirm('确定要清空所有历史记录吗？此操作不可恢复。')) {
      clearAllRecords();
      setRecords([]);
      setCurrentRecordId(null);
      showToast('已清空全部记录');
    }
  }, [showToast]);

  const handleSelectRecord = useCallback((record: TaskRecord) => {
    setCurrentResult(record.result);
    setCurrentInput({
      task: record.task,
      availableTime: record.availableTime,
      energy: record.energy,
      emotion: record.emotion,
      goalLevel: record.goalLevel,
      allowBreak: record.allowBreak,
    });
    setCurrentRecordId(record.id);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const currentRecord = records.find(r => r.id === currentRecordId);

  return (
    <div className="min-h-dvh">
      <div className="max-w-2xl mx-auto px-5 py-6">
        <Header onOpenSettings={() => setSettingsOpen(true)} />

        <main className="space-y-8 pb-16">
          <InputSection onSubmit={handleSubmit} />
          <div ref={resultRef}>
            <ResultSection
              result={currentResult}
              loading={loading}
              error={error}
              onGentle={currentResult ? handleGentle : undefined}
              onMarkComplete={currentRecordId ? handleMarkComplete : undefined}
              isCompleted={currentRecord?.completed ?? false}
            />
          </div>
          <HistorySection
            records={records}
            onDelete={handleDelete}
            onSelect={handleSelectRecord}
            onClearAll={records.length > 0 ? handleClearAll : undefined}
            currentRecordId={currentRecordId}
          />
        </main>

        <footer className="pt-8 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
          <p className="text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
            先做一点 · 帮你开始，不催你完成
          </p>
        </footer>
      </div>

      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />

      {toast && (
        <div className="toast">
          {toast}
        </div>
      )}
    </div>
  );
}
