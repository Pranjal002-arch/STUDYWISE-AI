'use client';

import { useState } from 'react';
import { BrainCircuit, Loader2, Mail, KeyRound, Lock, Eye, EyeOff, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Step = 'email' | 'otp' | 'password' | 'done';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) { setError('Email is required.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Enter a valid email address.'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }
      setStep('otp');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!otp.trim()) { setError('Please enter the OTP.'); return; }
    setStep('password');
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!newPassword) { setError('Password is required.'); return; }
    if (newPassword.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }
      setStep('done');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060b14] flex items-center justify-center p-4">
      {/* Ambient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-900/80 backdrop-blur-xl shadow-2xl p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-violet-500/5 pointer-events-none" />

          {/* Logo */}
          <div className="relative flex flex-col items-center mb-8">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-xl shadow-blue-500/30 mb-4">
              <BrainCircuit className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              {step === 'email' && 'Forgot Password'}
              {step === 'otp' && 'Enter OTP'}
              {step === 'password' && 'New Password'}
              {step === 'done' && 'Password Reset!'}
            </h1>
            <p className="text-slate-400 text-sm mt-1 text-center">
              {step === 'email' && "Enter your registered email to receive an OTP"}
              {step === 'otp' && `OTP sent to ${email}`}
              {step === 'password' && 'Set your new password'}
              {step === 'done' && 'Your password has been reset successfully'}
            </p>
          </div>

          {/* Step indicators */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {(['email', 'otp', 'password'] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
                  step === s ? 'bg-blue-600 text-white' :
                  (['email', 'otp', 'password', 'done'].indexOf(step) > i) ? 'bg-emerald-500 text-white' :
                  'bg-slate-700 text-slate-400'
                }`}>
                  {(['email', 'otp', 'password', 'done'].indexOf(step) > i) ? '✓' : i + 1}
                </div>
                {i < 2 && <div className={`h-px w-8 ${(['email', 'otp', 'password', 'done'].indexOf(step) > i) ? 'bg-emerald-500' : 'bg-slate-700'}`} />}
              </div>
            ))}
          </div>

          {/* ── Step 1: Email ── */}
          {step === 'email' && (
            <form onSubmit={handleSendOTP} className="relative space-y-5">
              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm font-semibold">Registered Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <Input
                    type="email"
                    placeholder="student@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    className="bg-slate-800/60 border-slate-700/60 text-white placeholder:text-slate-500 focus:border-blue-500/60 rounded-xl h-11 pl-10"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" />
                  <p className="text-sm text-red-400 font-medium">{error}</p>
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending OTP...</> : <><Mail className="h-4 w-4" /> Send OTP</>}
              </button>
            </form>
          )}

          {/* ── Step 2: OTP ── */}
          {step === 'otp' && (
            <form onSubmit={handleVerifyOTP} className="relative space-y-5">
              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm font-semibold">6-Digit OTP</Label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <Input
                    type="text"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                    className="bg-slate-800/60 border-slate-700/60 text-white placeholder:text-slate-500 focus:border-blue-500/60 rounded-xl h-11 pl-10 text-center text-xl tracking-[0.5em] font-bold"
                  />
                </div>
                <p className="text-xs text-slate-500">Check your email inbox (and spam folder)</p>
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" />
                  <p className="text-sm text-red-400 font-medium">{error}</p>
                </div>
              )}

              <button type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                <KeyRound className="h-4 w-4" /> Verify OTP
              </button>

              <button type="button" onClick={() => { setStep('email'); setOtp(''); setError(''); }}
                className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-white text-sm transition-colors">
                <ArrowLeft className="h-3.5 w-3.5" /> Resend OTP
              </button>
            </form>
          )}

          {/* ── Step 3: New Password ── */}
          {step === 'password' && (
            <form onSubmit={handleResetPassword} className="relative space-y-5">
              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm font-semibold">New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <Input
                    type={showPw ? 'text' : 'password'}
                    placeholder="Min. 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={loading}
                    className="bg-slate-800/60 border-slate-700/60 text-white placeholder:text-slate-500 focus:border-blue-500/60 rounded-xl h-11 pl-10 pr-11"
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" />
                  <p className="text-sm text-red-400 font-medium">{error}</p>
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Resetting...</> : <><Lock className="h-4 w-4" /> Reset Password</>}
              </button>
            </form>
          )}

          {/* ── Step 4: Done ── */}
          {step === 'done' && (
            <div className="relative text-center space-y-5">
              <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30">
                  <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                </div>
              </div>
              <p className="text-slate-400 text-sm">You can now log in with your new password.</p>
              <button onClick={() => router.push('/login')}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                Go to Login
              </button>
            </div>
          )}

          {step === 'email' && (
            <p className="relative text-center text-sm text-slate-500 mt-6">
              Remember your password?{' '}
              <Link href="/login" className="text-blue-400 font-semibold hover:text-blue-300 transition-colors">
                Log in
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
