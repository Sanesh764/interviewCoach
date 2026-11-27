import React from 'react';
import { Loader2, Sparkles, Mic, FileText, Bot } from 'lucide-react';

export const LoadingIndicator = ({ status = 'analyzing', message }) => {
  const getDetails = () => {
    switch (status) {
      case 'transcribing':
        return {
          icon: Mic,
          title: 'Transcribing Voice Response',
          desc: message || 'Amazon Transcribe is converting your speech recording into text...',
        };
      case 'evaluating':
        return {
          icon: Bot,
          title: 'Evaluating Response',
          desc: message || 'Amazon Bedrock is evaluating your answer across accuracy, depth, and clarity...',
        };
      case 'generating':
        return {
          icon: Sparkles,
          title: 'Synthesizing Next Question',
          desc: message || 'Deciding follow-up logic and preparing the next topic...',
        };
      case 'finishing':
        return {
          icon: FileText,
          title: 'Compiling Final Report',
          desc: message || 'Calculating category scores and building your 7-Day Improvement Plan...',
        };
      default:
        return {
          icon: Bot,
          title: 'AI Processing',
          desc: message || 'Analyzing interview data with Amazon Bedrock...',
        };
    }
  };

  const info = getDetails();
  const Icon = info.icon;

  return (
    <div className="bg-white border border-[#E8D7B5] rounded-3xl p-8 text-center max-w-md mx-auto my-8 shadow-warm-md">
      <div className="relative inline-flex items-center justify-center mb-4">
        <div className="w-16 h-16 rounded-2xl bg-[#FAF3E3] border border-[#E8D7B5] flex items-center justify-center shadow-warm-xs">
          <Icon className="w-8 h-8 text-[#B45309] animate-pulse" />
        </div>
        <div className="absolute -top-1.5 -right-1.5 p-1 rounded-full bg-white border border-[#E8D7B5] shadow-warm-xs">
          <Loader2 className="w-4 h-4 text-[#1C1917] animate-spin" />
        </div>
      </div>
      <h3 className="text-base font-bold text-[#1C1917] mb-1.5 tracking-tight">{info.title}</h3>
      <p className="text-xs text-[#78716C] leading-relaxed max-w-xs mx-auto">{info.desc}</p>
    </div>
  );
};
