import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Mail, Lock, AlertCircle, ArrowRight, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/common/Button';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12 bg-[#FFF4DE]">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-3xl border border-[#E8D7B5] bg-white shadow-warm-lg overflow-hidden">
        {/* Left Side: Product Showcase */}
        <div className="hidden md:flex flex-col justify-between p-10 bg-[#FAF3E3] border-r border-[#E8D7B5]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8D7B5] text-[#92400E] text-xs font-bold mb-8 shadow-warm-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
              <span>InterviewCoach AI</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#1C1917] tracking-tight leading-snug">
              Welcome back to your practice room.
            </h2>
            <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
              Step into your personalized AI interview sessions. Get scored on depth, trade-offs, and communication clarity.
            </p>

            <div className="mt-8 space-y-3.5 text-xs text-[#44403C]">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Context-aware questions tailored to your resume</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Instant voice answers via AWS Transcribe & Polly</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Structured 7-day study curriculum</span>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 rounded-2xl bg-white border border-[#E8D7B5] font-mono text-[11px] text-[#78716C] shadow-warm-xs">
            <span className="text-[#B45309] font-bold">Tip:</span> Pick "Strict" interviewer personality in setup to simulate demanding FAANG bar-raisers.
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 sm:p-10 flex flex-col justify-center bg-white">
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-[#1C1917] tracking-tight">Sign In</h1>
            <p className="text-xs sm:text-sm text-[#78716C] mt-1">
              Enter your account credentials to continue
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-700">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#57534E] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#78716C]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="candidate@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FAF3E3] border border-[#E8D7B5] rounded-xl text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20 focus:border-[#B45309] text-sm transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-[#57534E] uppercase tracking-wider">
                  Password
                </label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#78716C]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-[#FAF3E3] border border-[#E8D7B5] rounded-xl text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20 focus:border-[#B45309] text-sm transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#78716C] hover:text-[#1C1917] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={loading}
              icon={ArrowRight}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#E8D7B5] text-center">
            <p className="text-xs sm:text-sm text-[#78716C]">
              Don't have an account yet?{' '}
              <Link to="/register" className="text-[#B45309] hover:underline font-bold transition-colors">
                Create one now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
