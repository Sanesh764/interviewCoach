import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { interviewService } from '../services/interviewService';
import {
  Sparkles,
  PlusCircle,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Mic,
  MessageSquare,
  ChevronRight,
  Target,
  ArrowRight,
  Zap
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ScoreCard } from '../components/common/ScoreCard';
import { Badge } from '../components/common/Badge';
import { ProgressChart } from '../components/dashboard/ProgressChart';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentInterviews, setRecentInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const data = await interviewService.getDashboardStats();
        setStats(data.stats);
        setRecentInterviews(data.recentInterviews || []);
      } catch (error) {
        console.error('[Dashboard] Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading && !stats) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FFF4DE]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-stone-900 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-stone-600 font-medium">Loading interview statistics...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-[#FFF4DE]">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-white border border-[#E8D7B5] rounded-3xl p-6 sm:p-8 shadow-warm-md">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold mb-2.5">
              <Badge variant="amber" size="sm" dot>Candidate Workspace</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-display">
              Welcome back, {user?.name?.split(' ')[0] || 'Candidate'}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-1.5 max-w-xl leading-relaxed">
              Track your real-time interview performance, polish weak technical areas, and run realistic AI mock sessions.
            </p>
          </div>
          <div className="shrink-0">
            <Link to="/interview/setup">
              <Button size="lg" variant="primary" icon={PlusCircle}>
                Start New Interview
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <ScoreCard
          title="Average Score"
          score={stats?.averageScore || 0}
          subtitle="Across all completed interviews"
          icon={Award}
        />
        
        <div className="p-5 rounded-2xl bg-white border border-[#E8D7B5] hover:border-stone-400 transition-all flex flex-col justify-between shadow-warm-xs hover:shadow-warm-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider font-mono">Interviews</span>
            <div className="p-1.5 rounded-lg bg-[#FAF3E3] border border-[#E8D7B5] text-amber-700">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="my-1">
            <span className="text-3xl font-extrabold text-stone-900 tracking-tight">{stats?.totalInterviews || 0}</span>
            <span className="text-xs text-stone-500 ml-1.5 font-medium">completed</span>
          </div>
          <p className="text-[11px] text-stone-500 mt-2.5">Finished practice sessions</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E8D7B5] hover:border-stone-400 transition-all flex flex-col justify-between shadow-warm-xs hover:shadow-warm-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider font-mono">Strongest Area</span>
            <div className="p-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="my-1 truncate">
            <span className="text-lg font-bold text-stone-900">
              {stats?.strongestSkill || 'Needs more sessions'}
            </span>
          </div>
          <p className="text-[11px] text-stone-500 mt-2.5">Consistent high scores</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E8D7B5] hover:border-stone-400 transition-all flex flex-col justify-between shadow-warm-xs hover:shadow-warm-md">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider font-mono">Needs Practice</span>
            <div className="p-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="my-1 truncate">
            <span className="text-lg font-bold text-stone-900">
              {stats?.weakestSkill || 'Complete an interview'}
            </span>
          </div>
          <p className="text-[11px] text-stone-500 mt-2.5">Recommended focus area</p>
        </div>
      </div>

      {/* Main Grid: Score Progress + Recent Interviews */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Progress Trend Chart (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E8D7B5]">
              <div>
                <h3 className="text-base font-bold text-stone-900 flex items-center gap-2 font-display">
                  <TrendingUp className="w-4 h-4 text-amber-700" />
                  Score Improvement Trajectory
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Chronological overall score performance across completed sessions
                </p>
              </div>
            </div>
            <ProgressChart data={stats?.scoreHistory || []} />
          </Card>

          {/* Recommended Practice Card */}
          <div className="p-6 rounded-2xl bg-[#FAF3E3] border border-[#E8D7B5] shadow-warm-xs">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E8D7B5] flex items-center justify-center text-amber-700 shadow-warm-xs shrink-0 mt-0.5">
                <Zap className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-stone-900 font-display">Recommended Next Practice</h4>
                  <Badge variant="amber" size="sm">AI Advice</Badge>
                </div>
                <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                  {stats?.recommendedPractice ||
                    'Start your first mock interview to receive customized weakness detection and a tailored 7-day study curriculum.'}
                </p>
                <div className="mt-4">
                  <Link to="/interview/setup">
                    <Button size="sm" variant="primary" icon={ArrowRight}>
                      Start Focused Interview
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Interviews (1 Col) */}
        <div>
          <Card className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E8D7B5]">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2 font-display">
                <Clock className="w-4 h-4 text-amber-700" />
                Recent Interviews
              </h3>
              <Link to="/history" className="text-xs text-amber-800 hover:text-stone-900 font-bold hover:underline">
                View all
              </Link>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto max-h-[420px] pr-1">
              {recentInterviews.length === 0 ? (
                <div className="py-10 text-center text-xs text-stone-500 space-y-3">
                  <p>No interviews completed yet.</p>
                  <p className="text-[11px] text-stone-400">
                    Get started with a 5-question mock session tailored to your target engineering role.
                  </p>
                  <div className="pt-2">
                    <Link to="/interview/setup">
                      <Button size="sm" variant="secondary" icon={PlusCircle}>
                        Create One Now
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                recentInterviews.map((interview) => (
                  <Link
                    key={interview._id}
                    to={
                      interview.status === 'completed'
                        ? `/interview/report/${interview._id}`
                        : `/interview/room/${interview._id}`
                    }
                    className="block p-3.5 rounded-xl bg-[#FAF3E3]/60 hover:bg-[#FAF3E3] border border-[#E8D7B5] hover:border-stone-400 transition-all group shadow-warm-xs"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h5 className="text-sm font-semibold text-stone-900 group-hover:text-amber-800 transition-colors">
                          {interview.role}
                        </h5>
                        <div className="flex items-center gap-2 text-[11px] text-stone-500">
                          <span className="flex items-center gap-1">
                            {interview.mode === 'voice' ? (
                              <Mic className="w-3 h-3 text-amber-700" />
                            ) : (
                              <MessageSquare className="w-3 h-3 text-amber-700" />
                            )}
                            {interview.mode === 'voice' ? 'Voice' : 'Text'}
                          </span>
                          <span>•</span>
                          <span>{new Date(interview.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        {interview.status === 'completed' ? (
                          <div className="text-sm font-bold text-stone-900">
                            {interview.overallScore}
                            <span className="text-[10px] text-stone-500 font-normal">/100</span>
                          </div>
                        ) : (
                          <Badge variant="neutral" size="sm">In Progress</Badge>
                        )}
                        <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-900 transition-colors inline-block mt-1" />
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
