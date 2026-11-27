import React from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { AudioPlayer } from './AudioPlayer';
import { Badge } from '../common/Badge';

export const QuestionCard = ({
  questionNumber,
  totalQuestions,
  question,
  category,
  personality,
  isFollowUp = false,
  aiSpeechAudioUrl,
}) => {
  const getPersonalityLabel = (p) => {
    switch (p?.toLowerCase()) {
      case 'friendly':
        return 'Friendly Interviewer';
      case 'strict':
        return 'Strict Interviewer';
      default:
        return 'Professional Interviewer';
    }
  };

  return (
    <div className="bg-white border border-[#E8D7B5] rounded-3xl p-6 sm:p-8 shadow-warm-md relative overflow-hidden transition-all">
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E8D7B5]">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#1C1917] flex items-center justify-center text-[#FFF4DE] shadow-warm-xs">
            <Bot className="w-5 h-5 text-[#FDE68A]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#1C1917] tracking-tight">AI Interviewer</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#FAF3E3] text-[#57534E] border border-[#E8D7B5]">
                {getPersonalityLabel(personality)}
              </span>
            </div>
            <p className="text-xs text-[#78716C] font-mono mt-0.5">
              {totalQuestions ? `Question ${questionNumber} of ${totalQuestions}` : `Question ${questionNumber} (Timed Mode)`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isFollowUp && (
            <Badge variant="amber" size="sm" icon={Sparkles}>
              Follow-Up Probe
            </Badge>
          )}
          <Badge variant="default" size="sm">
            {category || 'Technical'}
          </Badge>
        </div>
      </div>

      {/* Question Text */}
      <div className="my-5">
        <blockquote className="text-lg sm:text-2xl font-bold text-[#1C1917] leading-relaxed tracking-tight">
          "{question}"
        </blockquote>
      </div>

      {/* Audio Playback if available */}
      {aiSpeechAudioUrl && (
        <div className="mt-6 pt-4 border-t border-[#E8D7B5] flex items-center justify-between">
          <AudioPlayer audioUrl={aiSpeechAudioUrl} autoPlay={true} />
        </div>
      )}
    </div>
  );
};
