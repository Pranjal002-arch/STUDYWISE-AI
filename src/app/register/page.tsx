'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BrainCircuit, Loader2, Eye, EyeOff, CheckCircle2, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName]                     = useState('');
  const [email, setEmail]                   = useState('');
  const [password, setPassword]             = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw]                 = useState(false);
  const [error, setError]                   = useState('');
  const [loading, setLoading]               = useState(false);
  const [success, setSuccess]               = useState(false);

  const pwStrength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const pwColors   = ['', 'bg-red-500', 'bg-amber-500', 'bg-emerald-500'];
  const pwLabels   = ['', 'Weak', 'Medium', 'Strong'];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim())                                     { setError('Full name is required.'); return; }
    if (!email.trim())                                    { setError('Email is required.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))       { setError('Enter a valid email address.'); return; }
    if (password.length < 6)                              { setError('Password must be at least 6 characters.'); return; }
    if (password !== confirmPassword)                     { setError('Passwords do not match.'); return; }

    setLoading(true);
    try {
      const res  = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) { setError(data.error || 'Registration failed.'); return; }

      setSuccess(true);
      setTimeout(() => router.push('/login'), 1500);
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
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-900/80 backdrop-blur-xl shadow-2xl p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-emerald-500/5 pointer-events-none" />

          {/* Logo */}
          <div className="relative flex flex-col items-center mb-8">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-emerald-500 shadow-xl shadow-violet-500/30 mb-4">
              <BrainCircuit className="h-8 w-8 text-white" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Create account</h1>
            <p className="text-slate-400 text-sm mt-1">Join StudyWise and start learning smarter</p>
          </div>

          {/* Success state */}
          {success ? (
            <div className="flex flex-col items-center gap-3 py-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30">
                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
              </div>
              <p className="text-white font-bold text-lg">Account created!</p>
              <p className="text-slate-400 text-sm">Redirecting to login...</p>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="relative space-y-4">
              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm font-semibold">Full Name</Label>
                <Input placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)}
                  disabled={loading}
                  className="bg-slate-800/60 border-slate-700/60 text-white placeholder:text-slate-500 focus:border-violet-500/60 rounded-xl h-11" />
              </div>

              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm font-semibold">Email</Label>
                <Input type="email" placeholder="student@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="bg-slate-800/60 border-slate-700/60 text-white placeholder:text-slate-500 focus:border-violet-500/60 rounded-xl h-11" />
              </div>

              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm font-semibold">Password</Label>
                <div className="relative">
                  <Input type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters" value={password}
                    onChange={(e) => setPassword(e.target.value)} disabled={loading}
                    className="bg-slate-800/60 border-slate-700/60 text-white placeholder:text-slate-500 focus:border-violet-500/60 rounded-xl h-11 pr-11" />
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {/* Password strength */}
                {password.length > 0 && (
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex gap-1 flex-1">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= pwStrength ? pwColors[pwStrength] : 'bg-slate-700'}`} />
                      ))}
                    </div>
                    <span className={`text-xs font-semibold ${pwStrength === 1 ? 'text-red-400' : pwStrength === 2 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {pwLabels[pwStrength]}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm font-semibold">Confirm Password</Label>
                <Input type="password" placeholder="Re-enter your password" value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)} disabled={loading}
                  className="bg-slate-800/60 border-slate-700/60 text-white placeholder:text-slate-500 focus:border-violet-500/60 rounded-xl h-11" />
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" />
                  <p className="text-sm text-red-400 font-medium">{error}</p>
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-emerald-600 hover:from-violet-500 hover:to-emerald-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl shadow-lg shadow-violet-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl mt-2">
                {loading
                  ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating account...</>
                  : <><UserPlus className="h-4 w-4" /> Create Account</>}
              </button>
            </form>
          )}

          <p className="relative text-center text-sm text-slate-500 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-violet-400 font-semibold hover:text-violet-300 transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
