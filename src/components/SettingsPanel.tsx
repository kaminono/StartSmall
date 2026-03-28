import { useState, useEffect, useCallback } from 'react';
import type { Settings } from '../types';
import { loadSettings, saveSettings } from '../lib/storage';
import { X, Check, Key, Cpu, Globe, Zap } from 'lucide-react';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const loaded = loadSettings();
      setSettings(loaded);
      setSaved(false);
    }
  }, [isOpen]);

  const handleSave = useCallback(() => {
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [settings]);

  if (!isOpen) return null;

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'var(--color-border-light)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary-start)] to-[var(--color-primary-end)] flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
              设置
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-[var(--color-surface-muted)] transition-all text-[var(--color-text-muted)] active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-3" style={{ color: 'var(--color-text-primary)' }}>
              <Key className="w-4 h-4 text-[var(--color-primary-start)]" />
              API Key
            </label>
            <input
              type="password"
              value={settings.apiKey}
              onChange={(e) => setSettings({ ...settings, apiKey: e.target.value })}
              placeholder="输入你的 MiniMax API Key"
              className="input-field"
            />
            <p className="mt-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              在 MiniMax 控制台获取 API Key
            </p>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-3" style={{ color: 'var(--color-text-primary)' }}>
              <Cpu className="w-4 h-4 text-[var(--color-primary-end)]" />
              模型
            </label>
            <input
              type="text"
              value={settings.model}
              onChange={(e) => setSettings({ ...settings, model: e.target.value })}
              placeholder="MiniMax-M2.7-highspeed"
              className="input-field"
            />
            <p className="mt-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              默认使用 MiniMax-M2.7-highspeed
            </p>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-3" style={{ color: 'var(--color-text-primary)' }}>
              <Globe className="w-4 h-4 text-[var(--color-accent-green)]" />
              Base URL
            </label>
            <input
              type="text"
              value={settings.baseUrl}
              onChange={(e) => setSettings({ ...settings, baseUrl: e.target.value })}
              placeholder="https://api.minimaxi.com/anthropic"
              className="input-field"
            />
            <p className="mt-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              MiniMax Anthropic 兼容接口地址
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={settings.enableStream}
                onChange={(e) => setSettings({ ...settings, enableStream: e.target.checked })}
                className="w-[18px] h-[18px] rounded-md border-2 border-[var(--color-border-medium)] text-[var(--color-primary-end)] focus:ring-[var(--color-primary-start)] cursor-pointer"
              />
              <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                <Zap className="w-4 h-4 inline-block mr-1.5 -mt-0.5" />
                启用流式输出
              </span>
            </label>
          </div>
        </div>

        <div className="p-6 border-t" style={{ background: 'var(--color-surface-muted)', borderColor: 'var(--color-border-light)' }}>
          <button
            onClick={handleSave}
            className={`btn-primary w-full flex items-center justify-center gap-2 ${saved ? 'bg-[var(--color-accent-green)]' : ''}`}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                已保存
              </>
            ) : (
              '保存设置'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

const defaultSettings: Settings = {
  apiKey: '',
  model: 'MiniMax-M2.7-highspeed',
  baseUrl: 'https://api.minimaxi.com/anthropic',
  enableStream: false,
};
