import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { interviewService } from '../services/interviewService';
import {
  MessageSquare,
  Mic,
  Send,
  AlertCircle,
  Flag,
  Clock,
  HelpCircle
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { QuestionCard } from '../components/interview/QuestionCard';
import { VoiceRecorder } from '../components/interview/VoiceRecorder';
import { LoadingIndicator } from '../components/interview/LoadingIndicator';

export const InterviewRoomPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [mode, setMode] = useState('text');
  const [textAnswer, setTextAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [processingStatus, setProcessingStatus] = useState(null); // 'transcribing' | 'evaluating' | 'generating' | 'finishing'
  const [error, setError] = useState('');
  const [lastVoiceTranscript, setLastVoiceTranscript] = useState('');
  const [timeLeft, setTimeLeft] = useState(null);
  const [isExpired, setIsExpired] = useState(false);

  // Fetch initial session
  useEffect(() => {
    const fetchSession = async () => {
      if (!id || id === 'undefined') {
        setError('Invalid interview session identifier. Please return to the dashboard.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await interviewService.getInterview(id);
        setInterview(data.interview);
        setCurrentQuestion(data.currentQuestion);
        setMode(data.interview.mode || 'text');

        if (data.interview.status === 'completed') {
          navigate(`/interview/report/${id}`);
        }
      } catch (err) {
        console.error('[Interview Room Error]', err);
        setError(err.response?.data?.message || 'Failed to load interview session.');
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [id, navigate]);

  // Handle server-authoritative timer expiration
  const handleTimeExpired = async () => {
    if (isExpired) return;
    setIsExpired(true);
    setProcessingStatus('finishing');
    setError('Interview duration limit has expired. Finalizing interview and compiling diagnostic report...');

    try {
      await interviewService.completeInterview(id, 'time_expired');
      navigate(`/interview/report/${id}`);
    } catch (err) {
      console.error('[Time Expired Auto-Complete Error]', err);
      navigate(`/interview/report/${id}`);
    }
  };

  // Server-authoritative timer countdown (resilient to refresh, navigation, and reconnect)
  useEffect(() => {
    if (!interview?.expiresAt || interview?.status === 'completed' || isExpired) return;

    const calculateRemaining = () => {
      const remainingMs = new Date(interview.expiresAt).getTime() - Date.now();
      return Math.max(0, Math.floor(remainingMs / 1000));
    };

    const initial = calculateRemaining();
    setTimeLeft(initial);

    if (initial <= 0) {
      handleTimeExpired();
      return;
    }

    const timerInterval = setInterval(() => {
      const remaining = calculateRemaining();
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timerInterval);
        handleTimeExpired();
      }
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [interview?.expiresAt, interview?.status, isExpired]);

  const formatTimer = (seconds) => {
    if (seconds === null || seconds === undefined) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Mode switcher (Text <-> Voice mid-interview)
  const handleModeSwitch = async (newMode) => {
    if (newMode === mode) return;
    setMode(newMode);
    try {
      await interviewService.switchMode(id, newMode);
    } catch (err) {
      console.warn('[Mode Switch Warning]', err);
    }
  };

  // Submit Text Answer
  const handleTextSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (processingStatus || isExpired) return;
    if (timeLeft !== null && timeLeft <= 0) {
      handleTimeExpired();
      return;
    }
    if (!textAnswer.trim()) {
      setError('Please type your answer before submitting.');
      return;
    }

    setError('');
    setProcessingStatus('evaluating');

    try {
      const response = await interviewService.submitTextAnswer(id, textAnswer.trim());
      setTextAnswer('');
      setLastVoiceTranscript('');

      if (response.completed) {
        setProcessingStatus('finishing');
        navigate(`/interview/report/${id}`);
      } else {
        setInterview(response.interview);
        setCurrentQuestion(response.nextQuestion);
        setProcessingStatus(null);
      }
    } catch (err) {
      console.error('[Text Submit Error]', err);
      setError(err.response?.data?.message || 'Failed to submit answer.');
      setProcessingStatus(null);
    }
  };

  // Submit Voice Answer
  const handleVoiceSubmit = async (audioBlob) => {
    if (processingStatus || isExpired) return;
    if (timeLeft !== null && timeLeft <= 0) {
      handleTimeExpired();
      return;
    }
    setError('');
    setProcessingStatus('transcribing');

    try {
      const response = await interviewService.submitVoiceAnswer(id, audioBlob);

      if (response.transcript) {
        setLastVoiceTranscript(response.transcript);
      }

      if (response.completed) {
        setProcessingStatus('finishing');
        navigate(`/interview/report/${id}`);
      } else {
        setInterview(response.interview);
        setCurrentQuestion(response.nextQuestion);
        setProcessingStatus(null);
      }
    } catch (err) {
      console.error('[Voice Submit Error]', err);
      setError(
        err.response?.data?.message ||
          'Failed to process voice answer. Please try speaking again.'
      );
      setProcessingStatus(null);
    }
  };

  // Conclude interview early
  const handleFinishEarly = async () => {
    if (isExpired) return;
    if (!window.confirm('Are you sure you want to conclude the interview and generate your report now?')) {
      return;
    }
    setProcessingStatus('finishing');
    try {
      await interviewService.completeInterview(id, 'user_ended');
      navigate(`/interview/report/${id}`);
    } catch (err) {
      console.error('[Finish Early Error]', err);
      setError('Failed to conclude interview.');
      setProcessingStatus(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center bg-[#FFF4DE]">
        <LoadingIndicator status="evaluating" message="Preparing interview environment..." />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 bg-[#FFF4DE]">
      {/* Top Session Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E8D7B5] rounded-2xl p-4 shadow-warm-xs">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-stone-900 text-[#FFF4DE] flex items-center justify-center font-bold text-xs font-mono shadow-warm-xs">
            {interview?.currentQuestionIndex || 1}
          </div>
          <div>
            <span className="text-[11px] text-stone-500 block font-medium">Session in Progress</span>
            <span className="text-sm font-bold text-stone-900 font-display">{interview?.role}</span>
          </div>
        </div>

        {/* Session Limit Indicator: Timed Mode vs Question Count Mode */}
        {interview?.interviewType === 'timed' ? (
          <div
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl border font-mono font-bold text-xs sm:text-sm transition-all ${
              timeLeft !== null && timeLeft <= 60
                ? 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse'
                : 'bg-[#FAF3E3] border-[#E8D7B5] text-stone-900'
            }`}
            title={`${interview?.durationMinutes || 20}-minute timed session`}
          >
            <Clock className={`w-4 h-4 ${timeLeft !== null && timeLeft <= 60 ? 'text-rose-600' : 'text-amber-700'}`} />
            <span className="text-[11px] text-stone-500 font-sans font-medium uppercase tracking-wider hidden sm:inline">
              Time Remaining:
            </span>
            <span>{formatTimer(timeLeft)}</span>
            {timeLeft !== null && timeLeft <= 60 && (
              <span className="text-[10px] text-rose-600 font-sans font-semibold tracking-wide hidden sm:inline uppercase">
                Ending Soon
              </span>
            )}
          </div>
        ) : (
          <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl border border-[#E8D7B5] bg-[#FAF3E3] font-mono text-xs sm:text-sm text-stone-900">
            <HelpCircle className="w-4 h-4 text-amber-700" />
            <span className="text-[11px] text-stone-500 font-sans font-medium uppercase tracking-wider hidden sm:inline">
              Target:
            </span>
            <span>{interview?.totalQuestionsTarget || 5} Questions</span>
          </div>
        )}

        {/* Right Controls: Mode Switcher & Conclude */}
        <div className="flex items-center space-x-3">
          {/* Mode Switcher Toggle */}
          <div className="flex items-center space-x-1.5 bg-[#FAF3E3] p-1 rounded-xl border border-[#E8D7B5]">
            <button
              type="button"
              onClick={() => handleModeSwitch('text')}
              disabled={isExpired || !!processingStatus}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                mode === 'text'
                  ? 'bg-stone-900 text-[#FFF4DE] shadow-warm-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Text
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('voice')}
              disabled={isExpired || !!processingStatus}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                mode === 'voice'
                  ? 'bg-stone-900 text-[#FFF4DE] shadow-warm-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              Voice
            </button>
          </div>

          {/* Conclude early button */}
          <button
            type="button"
            onClick={handleFinishEarly}
            disabled={!!processingStatus || isExpired}
            className="text-xs text-stone-500 hover:text-rose-600 flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-[#FAF3E3] transition-colors cursor-pointer"
          >
            <Flag className="w-3.5 h-3.5" />
            Conclude
          </button>
        </div>
      </div>

      {/* Error Message if any */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 shadow-warm-xs">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-sm font-semibold text-rose-800">Notice</h5>
            <p className="text-xs text-rose-700 mt-0.5 leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {/* Main AI Question Card */}
      {currentQuestion && (
        <QuestionCard
          questionNumber={interview?.currentQuestionIndex || 1}
          totalQuestions={interview?.interviewType === 'timed' ? null : (interview?.totalQuestionsTarget || 5)}
          question={currentQuestion.question}
          category={currentQuestion.category}
          personality={interview?.personality}
          isFollowUp={currentQuestion.isFollowUp}
          aiSpeechAudioUrl={currentQuestion.aiSpeechAudioUrl}
        />
      )}

      {/* Display last voice transcript if available */}
      {lastVoiceTranscript && (
        <div className="p-4 rounded-2xl bg-white border border-[#E8D7B5] shadow-warm-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 mb-1">
            <Mic className="w-3.5 h-3.5 text-amber-700" />
            Transcribed Voice Answer:
          </div>
          <p className="text-xs text-stone-700 italic font-mono leading-relaxed">
            "{lastVoiceTranscript}"
          </p>
        </div>
      )}

      {/* Loading processing state overlay */}
      {processingStatus ? (
        <LoadingIndicator status={processingStatus} />
      ) : (
        /* Candidate Input Area */
        <div className="pt-1">
          {mode === 'text' ? (
            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-700" />
                  Your Answer
                </label>
                <span className="text-[11px] text-stone-500">
                  Be specific, mention trade-offs, and reference real examples
                </span>
              </div>

              <textarea
                rows={6}
                value={textAnswer}
                onChange={(e) => setTextAnswer(e.target.value)}
                placeholder="Type your detailed answer here... (e.g., how you solved the problem, technical reasons, architectural trade-offs, metrics, or lessons learned)"
                className="w-full p-4 bg-[#FAF3E3]/60 border border-[#E8D7B5] rounded-2xl text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-stone-900/10 focus:border-stone-900 text-xs sm:text-sm leading-relaxed shadow-inner-sm transition-all"
              />

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-stone-500 font-mono">
                  {textAnswer.trim().split(/\s+/).filter(Boolean).length} words
                </span>
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleTextSubmit}
                  icon={Send}
                  disabled={!textAnswer.trim()}
                >
                  Submit Answer
                </Button>
              </div>
            </Card>
          ) : (
            <VoiceRecorder
              onSendAnswer={handleVoiceSubmit}
              isProcessing={!!processingStatus}
            />
          )}
        </div>
      )}
    </div>
  );
};
