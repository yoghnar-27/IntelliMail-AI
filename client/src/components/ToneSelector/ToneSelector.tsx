import React from 'react';
import { Tone } from '../../types';
import { Sparkles, MessageSquare, Briefcase, Smile, ScrollText, Zap } from 'lucide-react';

interface ToneSelectorProps {
  selectedTone: Tone;
  onSelectTone: (tone: Tone) => void;
  disabled?: boolean;
}

const tones: { label: Tone; icon: any; description: string }[] = [
  { label: 'Professional', icon: Briefcase, description: 'Balanced, clear, & courteous' },
  { label: 'Friendly', icon: Smile, description: 'Warm, conversational tone' },
  { label: 'Formal', icon: ScrollText, description: 'Strict executive etiquette' },
  { label: 'Concise', icon: Zap, description: 'Direct & to the point' },
];

export const ToneSelector: React.FC<ToneSelectorProps> = ({ selectedTone, onSelectTone, disabled = false }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tones.map((t) => {
        const Icon = t.icon;
        const isSelected = selectedTone === t.label;
        return (
          <button
            key={t.label}
            type="button"
            disabled={disabled}
            onClick={() => onSelectTone(t.label)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              isSelected
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-glow'
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            title={t.description}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};
