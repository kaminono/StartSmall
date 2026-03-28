import { useState } from 'react';
import type { TaskInput } from '../types';
import { exampleTasks, timeOptions, energyOptions, emotionOptions, goalLevelOptions } from '../data/mockData';
import { Clock, Zap, Heart, Target, Coffee } from 'lucide-react';

interface InputSectionProps {
  onSubmit: (input: TaskInput) => void;
}

export function InputSection({ onSubmit }: InputSectionProps) {
  const [task, setTask] = useState('');
  const [availableTime, setAvailableTime] = useState('25分钟');
  const [energy, setEnergy] = useState('medium');
  const [emotion, setEmotion] = useState('平静');
  const [goalLevel, setGoalLevel] = useState('easy');
  const [allowBreak, setAllowBreak] = useState(true);

  const handleExampleClick = (example: typeof exampleTasks[0]) => {
    setTask(example.task);
    setAvailableTime(example.availableTime);
    setEnergy(example.energy);
    setEmotion(example.emotion);
    setGoalLevel(example.goalLevel);
    setAllowBreak(example.allowBreak);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!task.trim()) return;
    onSubmit({
      task: task.trim(),
      availableTime,
      energy,
      emotion,
      goalLevel,
      allowBreak,
    });
  };

  return (
    <section className="space-y-5">
      <div className="card p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[var(--color-primary-start)] to-[var(--color-primary-end)] flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h2 style={{ color: 'var(--color-text-primary)' }} className="text-base font-semibold">
              试一个例子
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {exampleTasks.map((example, idx) => (
              <button
                key={idx}
                onClick={() => handleExampleClick(example)}
                className="tag-pill"
              >
                {example.task.length > 10 ? example.task.slice(0, 10) + '...' : example.task}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3" style={{ color: 'var(--color-text-primary)' }}>
              现在最压着你的那件事是什么？
            </label>
            <textarea
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="比如：写一份项目报告，感觉内容太多了，不知道从何开始..."
              className="input-field resize-none"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                <Clock className="w-4 h-4 text-[var(--color-primary-start)]" />
                现在有多少时间？
              </label>
              <div className="flex flex-wrap gap-2">
                {timeOptions.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setAvailableTime(time)}
                    className={`option-pill ${availableTime === time ? 'selected' : ''}`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                <Zap className="w-4 h-4 text-[var(--color-primary-end)]" />
                你现在还有多少劲儿？
              </label>
              <div className="flex flex-wrap gap-2">
                {energyOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setEnergy(opt.value)}
                    className={`option-pill ${energy === opt.value ? 'selected' : ''}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                <Heart className="w-4 h-4 text-[#FF9EAA]" />
                你现在心里偏向哪一种？
              </label>
              <div className="flex flex-wrap gap-2">
                {emotionOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setEmotion(opt.value)}
                    className={`option-pill ${emotion === opt.value ? 'selected' : ''}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                <Target className="w-4 h-4 text-[var(--color-accent-green)]" />
                今天你想先做到哪一步？
              </label>
              <div className="flex flex-wrap gap-2">
                {goalLevelOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setGoalLevel(opt.value)}
                    className={`option-pill ${goalLevel === opt.value ? 'selected' : ''}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={allowBreak}
                onChange={(e) => setAllowBreak(e.target.checked)}
                className="w-[18px] h-[18px] rounded-md border-2 border-[var(--color-border-medium)] text-[var(--color-primary-end)] focus:ring-[var(--color-primary-start)] cursor-pointer"
              />
              <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                <Coffee className="w-4 h-4 inline-block mr-1.5 -mt-0.5" />
                允许休息提醒
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={!task.trim()}
            className="btn-primary w-full text-base py-4"
          >
            帮我拆轻一点
          </button>
        </form>
      </div>
    </section>
  );
}
